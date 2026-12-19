"use client";

import { useState } from "react";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";
import { submitForm, type ContactSubmission } from "@/lib/forms";
import { PrivacyNotice } from "./PrivacyNotice";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  subject: z.enum(["general", "scheduling", "privacy", "feedback"]),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail.")
    .max(2000, "Keep your message under 2,000 characters."),
});

type Values = z.infer<typeof schema>;
type Props = {
  onSubmit?: (values: ContactSubmission) => Promise<void>;
};

const field =
  "mt-1 w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary";

export function ContactForm({ onSubmit }: Props = {}) {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setErrorMessage("");
    setState("loading");

    try {
      const payload: ContactSubmission = {
        type: "contact",
        ...parsed.data,
      };
      if (onSubmit) {
        await onSubmit(payload);
      } else {
        await submitForm(payload);
      }
      setState("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit. Please try again.",
      );
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div role="status" className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
        <h3 className="font-headline text-headline-md text-on-surface">
          Message submitted
        </h3>
        <p className="mt-2 font-body text-body-sm text-on-surface-variant">
          Your message has been sent to Onkar.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <label className="block font-label text-label-lg text-on-surface">
        Your name
        <input
          className={field}
          autoComplete="name"
          value={values.name}
          onChange={(event) =>
            setValues((current) => ({ ...current, name: event.target.value }))
          }
          placeholder="Your name"
        />
        {errors.name && (
          <span role="alert" className="mt-1 block text-xs text-red-700">
            {errors.name}
          </span>
        )}
      </label>

      <label className="block font-label text-label-lg text-on-surface">
        Email address
        <input
          className={field}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) =>
            setValues((current) => ({ ...current, email: event.target.value }))
          }
          placeholder="you@example.com"
        />
        {errors.email && (
          <span role="alert" className="mt-1 block text-xs text-red-700">
            {errors.email}
          </span>
        )}
      </label>

      <label className="block font-label text-label-lg text-on-surface">
        Topic
        <select
          className={field}
          value={values.subject}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              subject: event.target.value as Values["subject"],
            }))
          }
        >
          <option value="general">General question</option>
          <option value="scheduling">Scheduling and availability</option>
          <option value="privacy">Privacy and data request</option>
          <option value="feedback">Feedback or concern</option>
        </select>
        {errors.subject && (
          <span role="alert" className="mt-1 block text-xs text-red-700">
            {errors.subject}
          </span>
        )}
      </label>

      <label className="block font-label text-label-lg text-on-surface">
        Message
        <textarea
          className={field}
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          placeholder="Ask a question; please do not include sensitive information."
        />
        {errors.message && (
          <span role="alert" className="mt-1 block text-xs text-red-700">
            {errors.message}
          </span>
        )}
      </label>

      <PrivacyNotice />
      {state === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary hover:bg-primary-container disabled:opacity-60"
      >
        {state === "loading" && <LoaderCircle className="animate-spin" size={17} />}
        {state === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
