export type ContactSubmission = {
  type: "contact";
  name: string;
  email: string;
  subject: "general" | "scheduling" | "privacy" | "feedback";
  message: string;
};

export type BookingSubmission = {
  type: "booking";
  preferredName: string;
  email: string;
  conversationType: "friendly" | "active" | "support" | "connection";
  preferredDate: string;
  preferredTime: "10:00" | "14:00" | "18:00" | "20:30";
  modePreference: "voice" | "text" | "in-person";
  languagePreference: "English" | "Hindi" | "Marathi" | "Hinglish";
  inPersonArea?: "Baramati" | "Pune";
  message: string;
  ageConfirmed: true;
  consent: true;
};

type FormSubmission = ContactSubmission | BookingSubmission;

export async function submitForm(payload: FormSubmission): Promise<void> {
  const response = await fetch("/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response. Please try again.");
  }

  if (typeof result !== "object" || result === null || Array.isArray(result)) {
    throw new Error("The server returned an invalid response. Please try again.");
  }
  if (!response.ok) {
    const error = "error" in result && typeof result.error === "string"
      ? result.error
      : "Your submission could not be sent. Please try again.";
    throw new Error(error);
  }
  if (!("message" in result) || typeof result.message !== "string") {
    throw new Error("The server returned an invalid response. Please try again.");
  }
}
