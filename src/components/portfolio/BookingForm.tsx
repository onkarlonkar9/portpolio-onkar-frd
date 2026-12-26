"use client";

import { useState } from "react";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";
import { submitForm, type BookingSubmission } from "@/lib/forms";
import { PrivacyNotice } from "./PrivacyNotice";
import { SafetyNotice } from "./SafetyNotice";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  kind: z.enum(["friendly", "active", "support", "connection"]),
  language: z.enum(["English", "Hindi", "Marathi", "Hinglish"]),
  date: z.string().min(1, "Choose a preferred date."),
  time: z.enum(["10:00", "14:00", "18:00", "20:30"]),
  format: z.enum(["text", "voice", "in-person"]),
  area: z.enum(["Baramati", "Pune"]).optional(),
  message: z.string().max(500, "Keep your note under 500 characters."),
  ageConfirmed: z.boolean().refine((value) => value, "You must confirm that you are 18 or older."),
  consent: z.boolean().refine((value) => value, "Please confirm consent."),
}).superRefine((value, context) => {
  if (value.format === "in-person" && !value.area) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["area"], message: "Choose Baramati or Pune for an in-person request." });
  }
});

type Values = z.infer<typeof schema>;
type Props = { onSubmit?: (values: BookingSubmission) => Promise<void> };

const field = "mt-1 w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary";

export function BookingForm({ onSubmit }: Props = {}) {
  const [values, setValues] = useState<Values>({
    name: "", email: "", kind: "friendly", language: "English",
    date: "", time: "10:00", format: "text", area: undefined,
    message: "", ageConfirmed: false, consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function change<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setErrorMessage("");
    setStatus("loading");
    try {
      const payload: BookingSubmission = {
        type: "booking",
        preferredName: parsed.data.name,
        email: parsed.data.email,
        conversationType: parsed.data.kind,
        preferredDate: parsed.data.date,
        preferredTime: parsed.data.time,
        modePreference: parsed.data.format,
        languagePreference: parsed.data.language,
        inPersonArea: parsed.data.format === "in-person" ? parsed.data.area : undefined,
        message: parsed.data.message,
        ageConfirmed: true,
        consent: true,
      };
      if (onSubmit) await onSubmit(payload);
      else await submitForm(payload);
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to submit. Please try again.");
      setStatus("error");
    }
  }

  const error = (key: string) => errors[key] ? (
    <p className="mt-1 text-xs font-medium text-red-700" role="alert">{errors[key]}</p>
  ) : null;

  if (status === "success") {
    return (
      <div role="status" className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-surface-variant text-primary">✓</div>
        <h3 className="mt-4 font-headline text-headline-md text-on-surface">Request received</h3>
        <p className="mt-2 font-body text-body-sm text-on-surface-variant">Your request has been sent. Onkar will follow up to confirm availability, language, duration and any applicable fee. This is not a confirmed booking.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
        <p className="font-label text-label-lg text-on-surface">Service availability and session details</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 font-body text-body-sm text-on-surface-variant">
          <li>Online requests are available in India. In-person requests are currently limited to Baramati and Pune and depend on venue and appointment availability.</li>
          <li>This service is for adults aged 18 and above.</li>
          <li>Your first conversation is free. Later conversations are paid; the fee is shared and agreed before confirmation. Pricing is not published yet.</li>
          <li>Duration is flexible and agreed before confirmation. Every request is reviewed manually.</li>
        </ul>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-label text-label-lg text-on-surface">Preferred name
          <input className={field} autoComplete="name" value={values.name} onChange={(event) => change("name", event.target.value)} placeholder="Your name" />
          {error("name")}
        </label>
        <label className="font-label text-label-lg text-on-surface">Email address
          <input className={field} type="email" autoComplete="email" value={values.email} onChange={(event) => change("email", event.target.value)} placeholder="you@example.com" />
          {error("email")}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-label text-label-lg text-on-surface">Preferred language
          <select className={field} value={values.language} onChange={(event) => change("language", event.target.value as Values["language"])}>
            <option>English</option><option>Hindi</option><option>Marathi</option><option>Hinglish</option>
          </select>
          {error("language")}
        </label>
        <label className="font-label text-label-lg text-on-surface">Conversation topic
          <select className={field} value={values.kind} onChange={(event) => change("kind", event.target.value as Values["kind"])}>
            <option value="friendly">Friendly conversation</option>
            <option value="active">Active listening</option>
            <option value="support">Everyday life conversation</option>
            <option value="connection">Companionship and connection</option>
          </select>
          {error("kind")}
        </label>
      </div>

      <fieldset>
        <legend className="font-label text-label-lg text-on-surface">How would you like to connect?</legend>
        <div className="mt-2 flex flex-wrap gap-5 text-sm">
          {(["text", "voice", "in-person"] as const).map((format) => (
            <label key={format} className="flex items-center gap-2">
              <input type="radio" name="format" checked={values.format === format} onChange={() => change("format", format)} />
              {format === "in-person" ? "In person" : format === "voice" ? "Voice" : "Text"}
            </label>
          ))}
        </div>
        {error("format")}
      </fieldset>

      {values.format === "in-person" && (
        <label className="block font-label text-label-lg text-on-surface">Preferred in-person area
          <select className={field} value={values.area ?? ""} onChange={(event) => change("area", event.target.value ? event.target.value as "Baramati" | "Pune" : undefined)}>
            <option value="">Choose an area</option><option value="Baramati">Baramati</option><option value="Pune">Pune</option>
          </select>
          <span className="mt-1 block text-xs text-on-surface-variant">A suitable venue and appointment must be agreed privately. Submitting a request does not guarantee availability.</span>
          {error("area")}
        </label>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-label text-label-lg text-on-surface">Preferred date
          <input className={field} type="date" min={new Date().toISOString().slice(0, 10)} value={values.date} onChange={(event) => change("date", event.target.value)} />
          {error("date")}
        </label>
        <label className="font-label text-label-lg text-on-surface">Preferred time
          <select className={field} value={values.time} onChange={(event) => change("time", event.target.value as Values["time"])}>
            <option value="10:00">10:00 AM IST</option><option value="14:00">2:00 PM IST</option><option value="18:00">6:00 PM IST</option><option value="20:30">8:30 PM IST</option>
          </select>
          {error("time")}
        </label>
      </div>

      <label className="block font-label text-label-lg text-on-surface">Optional scheduling note
        <textarea className={field} rows={3} maxLength={500} value={values.message} onChange={(event) => change("message", event.target.value)} placeholder="Share only details needed to coordinate your request. Please do not include private or sensitive personal information." />
        {error("message")}
      </label>

      <label className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant">
        <input className="mt-1 size-4 shrink-0 accent-primary" type="checkbox" checked={values.ageConfirmed} onChange={(event) => change("ageConfirmed", event.target.checked)} />
        <span>I confirm that I am 18 years of age or older.</span>
      </label>
      {error("ageConfirmed")}

      <label className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant">
        <input className="mt-1 size-4 shrink-0 accent-primary" type="checkbox" checked={values.consent} onChange={(event) => change("consent", event.target.checked)} />
        <span>I consent to my contact and scheduling details being used to respond to this request. I understand this is a non-clinical listening service, not therapy, counselling, medical care or emergency support, and I have read the <a href="/privacy" className="text-primary underline">Privacy Policy</a>.</span>
      </label>
      {error("consent")}

      <PrivacyNotice />
      <SafetyNotice compact />
      {status === "error" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}
      <button type="submit" disabled={status === "loading"} className="inline-flex min-h-12 w-full items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-container disabled:opacity-60">
        {status === "loading" && <LoaderCircle className="animate-spin" size={17} />}
        {status === "loading" ? "Submitting…" : "Request a Conversation"}
      </button>
      <p className="font-body text-body-sm text-on-surface-variant">Submitting a request does not guarantee availability or confirm a booking. Onkar will manually review your request and agree the details before confirming.</p>
    </form>
  );
}
