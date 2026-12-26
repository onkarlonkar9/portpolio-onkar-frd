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
  date: z.string().min(1, "Choose a preferred date."),
  time: z.enum(["10:00", "14:00", "18:00", "20:30"]),
  format: z.enum(["text", "voice"]),
  message: z
    .string()
    .max(2000, "Keep your message under 2,000 characters."),
  consent: z.boolean().refine((value) => value, "Please confirm consent."),
});

type Values = z.infer<typeof schema>;
type Props = {
  onSubmit?: (values: BookingSubmission) => Promise<void>;
};

const field =
  "mt-1 w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary";

export function BookingForm({ onSubmit }: Props = {}) {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    kind: "friendly",
    date: "",
    time: "10:00",
    format: "text",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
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
        message: parsed.data.message,
        consent: true,
      };
      if (onSubmit) {
        await onSubmit(payload);
      } else {
        await submitForm(payload);
      }
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit. Please try again.",
      );
      setStatus("error");
    }
  }

  const error = (key: string) =>
    errors[key] ? (
      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
        {errors[key]}
      </p>
    ) : null;

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center"
      >
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-surface-variant text-primary">
          ✓
        </div>
        <h3 className="mt-4 font-headline text-headline-md text-on-surface">
          Request received
        </h3>
        <p className="mt-2 font-body text-body-sm text-on-surface-variant">
          Your request has been sent. Onkar will follow up to confirm availability.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
        <p className="font-label text-label-lg text-on-surface">
          Service availability and session details
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 font-body text-body-sm text-on-surface-variant">
          <li>This service is currently available to people in India only.</li>
          <li>Your first conversation is free. Subsequent conversations are paid; the fee will be shared and agreed before confirmation.</li>
          <li>Session duration is flexible and will be mutually agreed before the conversation.</li>
          <li>All requests are reviewed manually. Submitting this form does not confirm a booking.</li>
        </ul>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-label text-label-lg text-on-surface">
          Preferred name
          <input
            className={field}
            autoComplete="name"
            value={values.name}
            onChange={(event) => change("name", event.target.value)}
            placeholder="Your name"
          />
          {error("name")}
        </label>
        <label className="font-label text-label-lg text-on-surface">
          Email address
          <input
            className={field}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => change("email", event.target.value)}
            placeholder="you@example.com"
          />
          {error("email")}
        </label>
      </div>

      <label className="block font-label text-label-lg text-on-surface">
        Conversation type
        <select
          className={field}
          value={values.kind}
          onChange={(event) =>
            change("kind", event.target.value as Values["kind"])
          }
        >
          <option value="friendly">Friendly conversation</option>
          <option value="active">Active listening</option>
          <option value="support">Everyday support</option>
          <option value="connection">Meaningful connection</option>
        </select>
        {error("kind")}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-label text-label-lg text-on-surface">
          Preferred date
          <input
            className={field}
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            value={values.date}
            onChange={(event) => change("date", event.target.value)}
          />
          {error("date")}
        </label>
        <label className="font-label text-label-lg text-on-surface">
          Preferred time
          <select
            className={field}
            value={values.time}
            onChange={(event) =>
              change("time", event.target.value as Values["time"])
            }
          >
            <option value="10:00">10:00 AM IST</option>
            <option value="14:00">2:00 PM IST</option>
            <option value="18:00">6:00 PM IST</option>
            <option value="20:30">8:30 PM IST</option>
          </select>
          {error("time")}
        </label>
      </div>

      <fieldset>
        <legend className="font-label text-label-lg text-on-surface">
          Conversation format
        </legend>
        <div className="mt-2 flex gap-5 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="format"
              checked={values.format === "text"}
              onChange={() => change("format", "text")}
            />
            Text
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="format"
              checked={values.format === "voice"}
              onChange={() => change("format", "voice")}
            />
            Voice
          </label>
        </div>
      </fieldset>

      <label className="block font-label text-label-lg text-on-surface">
        Optional scheduling note
        <textarea
          className={field}
          rows={4}
          maxLength={2000}
          value={values.message}
          onChange={(event) => change("message", event.target.value)}
          placeholder="Add only details needed to coordinate your request. Do not include sensitive information."
        />
        {error("message")}
      </label>

      <label className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant">
        <input
          className="mt-1 size-4 shrink-0 accent-primary"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => change("consent", event.target.checked)}
        />
        <span>
          I consent to these contact and scheduling details being sent by email
          when delivery is configured. I understand this service is non-clinical,
          not therapy or emergency support.
        </span>
      </label>
      {error("consent")}

      <PrivacyNotice />
      <SafetyNotice compact />
      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-container disabled:opacity-60"
      >
        {status === "loading" && (
          <LoaderCircle className="animate-spin" size={17} />
        )}
        {status === "loading" ? "Submitting…" : "Request a Conversation"}
      </button>
      <p className="font-body text-body-sm text-on-surface-variant">
        Submitting a request does not guarantee availability or confirm a booking.
        Availability must be confirmed separately.
      </p>
    </form>
  );
}
