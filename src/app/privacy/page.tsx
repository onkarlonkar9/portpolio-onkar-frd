import Link from "next/link";
import {
  Info,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Privacy Policy Draft for Legal Review | Onkar Lonkar",
    description:
      "Draft privacy information based on the current website, form delivery, analytics, and consent behavior.",
    path: "/privacy",
    image: "/images/safety-trust-shield.webp",
  }),
  robots: { index: false, follow: true },
};

const privacySections = [
  {
    heading: "Information collected",
    body:
      "The contact form asks for a name, email address, topic, and message. The booking form asks for a preferred name, email address, conversation type, preferred date and time, voice or text preference, an optional scheduling note, and consent. The forms also contain a hidden honeypot field used to reduce automated abuse. Please do not include emergency or highly sensitive personal information.",
  },
  {
    heading: "Purpose of collection",
    body:
      "Form information is used to respond to a message, discuss a conversation request, and coordinate a preferred date and time. A booking submission is a request only and does not confirm availability or a session.",
  },
  {
    heading: "Hosting and email delivery",
    body:
      "The website is hosted on Vercel. When the server-side email settings are configured, the application sends form submissions through Resend to the configured recipient. The application does not write submissions to its own database. Vercel and Resend may process technical or message data under their own policies. The exact deployed account settings and provider terms must be confirmed before final publication.",
  },
  {
    heading: "Communication and sharing",
    body:
      "Form details are sent by email to the configured recipient so Onkar can respond. The site does not add form submissions to a database or intentionally sell them. Avoid sending details that are not needed to respond to a request.",
  },
  {
    heading: "Retention",
    body:
      "The application does not define a separate form-submission retention period. Submitted details may remain in the recipient's email account and in provider-controlled operational records. The exact mailbox, Resend, and Vercel retention periods have not been verified.",
  },
  {
    heading: "Requests about submitted information",
    body:
      "For questions or requests concerning information submitted through a form, contact Onkar at onkarlonkar099@gmail.com. Requests are handled according to the information available in the mailbox and provider systems.",
  },
  {
    heading: "Consent",
    body:
      "The booking form requires consent before contact and scheduling details are sent by email and explains that the service is non-clinical. The contact form provides information that allows Onkar to reply.",
  },
  {
    heading: "External resources and analytics",
    body:
      "The site uses Google Tag Manager container GTM-MW453GDF. The container may load analytics or advertising tags configured by the owner. Analytics and advertising storage are denied by default. A consent banner allows a visitor to allow or reject those tags, and the choice is stored in browser local storage.",
  },
  {
    heading: "Security and abuse prevention",
    body:
      "The form API validates payloads, checks request origin when an Origin header is present, rejects a hidden honeypot value, and applies a basic per-client rate limit. These controls reduce misuse but do not guarantee that submissions are free from abuse.",
  },
  {
    heading: "Changes to this policy",
    body:
      "This policy may be updated when the website, form handling, providers, analytics tags, or legal requirements change. The latest version will be published on this page.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Transparency • Trust • Your Privacy"
          title="Privacy Policy"
          description="Your privacy matters. This draft explains how the current website collects, uses, and handles form information."
          imageSrc="/images/safety-trust-shield.webp"
          imageAlt="Editorial illustration representing privacy and trust"
          imageWidth={1200}
          imageHeight={896}
          imageClass="h-[280px]"
          textSpan="md:col-span-7"
          imageSpan="md:col-span-5"
          preload
        />

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-gutter-xl px-gutter-lg lg:grid-cols-12 md:px-page-margin">
            <aside className="flex flex-col gap-gutter-lg lg:col-span-4">
              <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                <h2 className="font-title text-title-lg text-on-surface">
                  Table of Contents
                </h2>
                <nav aria-label="Privacy Policy Sections" className="flex flex-col gap-gutter-sm">
                  {privacySections.map((section, index) => (
                    <a
                      key={section.heading}
                      href={`#privacy-${index + 1}`}
                      className="flex items-center gap-gutter-sm font-body text-body-sm text-on-surface-variant hover:text-primary"
                    >
                      <span className="font-label tabular-nums text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container p-gutter-xl text-center">
                <ShieldCheck
                  aria-hidden="true"
                  size={28}
                  className="text-primary"
                />
                <h3 className="font-title text-title-md text-on-surface">
                  Draft Policy
                </h3>
                <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                  This page requires owner and legal review before publication.
                </p>
              </div>
            </aside>

            <div className="flex flex-col gap-gutter-md lg:col-span-8">
              {privacySections.map((section, index) => (
                <article
                  key={section.heading}
                  id={`privacy-${index + 1}`}
                  className="flex flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-sm tabular-nums text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-title text-title-lg text-on-surface">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-pretty text-on-surface-variant">
                    {section.body}
                  </p>
                </article>
              ))}

              <article className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm tabular-nums text-primary">
                    11
                  </span>
                  <h2 className="font-title text-title-lg text-on-surface">
                    Contact for Privacy Questions
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  If you have questions or concerns about this privacy policy,
                  use one of the following channels:
                </p>
                <div className="flex flex-wrap items-center gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
                  <a
                    href="mailto:onkarlonkar099@gmail.com"
                    className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-primary hover:underline"
                  >
                    <Mail aria-hidden="true" size={18} />
                    onkarlonkar099@gmail.com
                  </a>
                  <a
                    href="https://wa.me/919175983713"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-primary hover:underline"
                  >
                    <MessageCircle aria-hidden="true" size={18} />
                    WhatsApp: +91 91759 83713
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-primary hover:underline"
                  >
                    <MessageCircle aria-hidden="true" size={18} />
                    Contact form
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-gutter-lg py-section-sm md:px-page-margin">
          <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container p-gutter-lg">
            <Info
              aria-hidden="true"
              size={20}
              className="mt-0.5 shrink-0 text-primary"
            />
            <p className="font-body text-body-sm text-on-surface-variant">
              This policy remains a draft until provider settings, retention,
              deletion, analytics, and legal details are confirmed and reviewed.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
