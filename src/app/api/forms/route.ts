import { z } from "zod";

const emailAddress = z.string().trim().email().max(254);
const honeypot = z.string().max(200).optional();

const contactSubmission = z.object({
  type: z.literal("contact"),
  name: z.string().trim().min(2).max(100),
  email: emailAddress,
  subject: z.enum(["general", "scheduling", "privacy", "feedback"]),
  message: z.string().trim().min(10).max(2000),
  website: honeypot,
});

const bookingSubmission = z.object({
  type: z.literal("booking"),
  preferredName: z.string().trim().min(2).max(100),
  email: emailAddress,
  conversationType: z.enum(["friendly", "active", "support", "connection"]),
  preferredDate: z.string().refine((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }),
  preferredTime: z.enum(["10:00", "14:00", "18:00", "20:30"]),
  modePreference: z.enum(["voice", "text", "in-person"]),
  languagePreference: z.enum(["English", "Hindi", "Marathi", "Hinglish"]),
  inPersonArea: z.enum(["Baramati", "Pune"]).optional(),
  ageConfirmed: z.literal(true),
  message: z.string().trim().max(2000),
  consent: z.literal(true),
  website: honeypot,
}).superRefine((value, context) => {
  if (value.modePreference === "in-person" && !value.inPersonArea) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["inPersonArea"], message: "Choose an in-person area." });
  }
  if (value.modePreference !== "in-person" && value.inPersonArea) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["inPersonArea"], message: "An in-person area is only valid for in-person requests." });
  }
});

const submissionSchema = z.discriminatedUnion("type", [
  contactSubmission,
  bookingSubmission,
]);

const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaxRequests = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientId(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return (
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

function isRateLimited(request: Request) {
  const now = Date.now();
  const clientId = getClientId(request);
  const entry = rateLimitStore.get(clientId);

  for (const [key, value] of rateLimitStore) {
    if (value.resetAt <= now) rateLimitStore.delete(key);
  }

  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(clientId, {
      count: 1,
      resetAt: now + rateLimitWindowMs,
    });
    return false;
  }

  if (entry.count >= rateLimitMaxRequests) return true;

  entry.count += 1;
  return false;
}

const contactTopics = {
  general: "General question",
  scheduling: "Scheduling and availability",
  privacy: "Privacy and data request",
  feedback: "Feedback or concern",
} as const;

const conversationTypes = {
  friendly: "Friendly conversations",
  active: "Active listening",
  support: "Everyday emotional support",
  connection: "Meaningful human connection",
} as const;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Send the form as JSON." }, { status: 415 });
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return Response.json({ error: "Request origin was not accepted." }, { status: 403 });
      }
    } catch {
      return Response.json({ error: "Request origin was not accepted." }, { status: 403 });
    }
  }

  if (isRateLimited(request)) {
    return Response.json(
      { error: "Too many submissions. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(rateLimitWindowMs / 1000)),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The form data could not be read." }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  const submission = parsed.data;
  if (submission.website) {
    return Response.json({ error: "Submission was not accepted." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.FORMS_TO_EMAIL;
  if (
    !apiKey ||
    !from ||
    !recipient ||
    !emailAddress.safeParse(recipient).success
  ) {
    console.error("[forms] Email delivery is missing required configuration.");
    return Response.json(
      {
        error:
          "Email delivery is not configured yet. Please email Onkar directly at onkarlonkar099@gmail.com.",
      },
      { status: 503 },
    );
  }

  const subject =
    submission.type === "contact"
      ? `Website contact: ${contactTopics[submission.subject]}`
      : "Website booking request (not confirmed)";
  const text =
    submission.type === "contact"
      ? [
          "New message from the website contact form.",
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Topic: ${contactTopics[submission.subject]}`,
          "",
          "Message:",
          submission.message,
        ].join("\n")
      : [
          "New conversation request from the website. This is not a confirmed booking.",
          `Name: ${submission.preferredName}`,
          `Email: ${submission.email}`,
          `Conversation type: ${conversationTypes[submission.conversationType]}`,
          `Preferred date: ${submission.preferredDate}`,
          `Preferred time: ${submission.preferredTime} IST`,
          `Format: ${submission.modePreference === "voice" ? "Voice" : submission.modePreference === "text" ? "Text" : "In person"}`,
          `Preferred language: ${submission.languagePreference}`,
          `In-person area: ${submission.inPersonArea ?? "Not applicable"}`,
          `Age 18+ confirmed: ${submission.ageConfirmed ? "Yes" : "No"}`,
          "Online service availability: India only. In-person requests: Baramati and Pune, subject to manual availability and a suitable agreed venue.",
          "Pricing: First conversation free; subsequent conversations are paid, with the fee to be agreed before confirmation.",
          "Duration: Flexible; to be mutually agreed before confirmation.",
          `Privacy and service-boundaries consent: ${submission.consent ? "Yes" : "No"}`,
          "",
          "Reminder: This is a request only, not a confirmed booking. Please manually confirm availability, fee (if applicable), and duration with the requester.",
          "",
          "Optional message",
          submission.message || "(none)",
        ].join("\n");

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: [submission.email],
        subject,
        text,
      }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("[forms] Resend request failed.", error);
    return Response.json(
      {
        error:
          "The email service could not be reached. Please try again later or email Onkar directly at onkarlonkar099@gmail.com.",
      },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    let providerError: unknown;
    try {
      providerError = await providerResponse.json();
    } catch {
      providerError = undefined;
    }

    const errorDetails =
      typeof providerError === "object" && providerError !== null
        ? providerError
        : undefined;
    const errorNameValue =
      errorDetails && "name" in errorDetails ? errorDetails.name : undefined;
    const errorMessageValue =
      errorDetails && "message" in errorDetails ? errorDetails.message : undefined;
    const errorName =
      typeof errorNameValue === "string"
        ? errorNameValue.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80)
        : "";
    const errorMessage =
      typeof errorMessageValue === "string"
        ? errorMessageValue
            .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[email]")
            .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
            .replace(/\bre_[A-Za-z0-9_-]+\b/g, "[redacted]")
            .replace(/[\r\n\t]+/g, " ")
            .slice(0, 240)
        : "";
    console.error(
      `[forms] Resend returned HTTP ${providerResponse.status}` +
        `${errorName ? ` (${errorName})` : ""}` +
        `${errorMessage ? `: ${errorMessage}` : ""}.`,
    );
    return Response.json(
      {
        error:
          "Your submission could not be sent. Please try again later or email Onkar directly at onkarlonkar099@gmail.com.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    message:
      submission.type === "contact"
        ? "Your message has been sent to Onkar."
        : "Your conversation request has been sent. This is not a confirmed booking; Onkar will follow up to confirm availability, duration, and any applicable fee.",
  });
}
