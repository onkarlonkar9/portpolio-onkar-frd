import Link from "next/link";
import { Info, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Terms and Conditions Draft for Legal Review | Onkar Lonkar",
    description:
      "Draft service terms based on the current non-clinical listening service and request workflow.",
    path: "/terms",
  }),
  robots: { index: false, follow: true },
};

const termsSections = [
  {
    heading: "Service scope",
    body:
      "Onkar Lonkar offers friendly, non-clinical conversation and active listening for everyday thoughts and experiences. The service is not therapy, counselling, diagnosis, medical treatment, or crisis intervention.",
  },
  {
    heading: "Conversation requests",
    body:
      "The booking form collects a preferred date, time, conversation type, preferred language, format, and an optional scheduling note. It is available to adults aged 18 and above. Online requests are available in India; in-person requests are limited to Baramati and Pune, subject to availability and a suitable mutually agreed venue. Sending the form is a request only. A session is not confirmed until Onkar confirms availability and the details directly.",
  },
  {
    heading: "Format and participation",
    body:
      "The visitor chooses what to share and may ask to pause, change the subject, or end a conversation. The exact format and any session details must be agreed before confirmation.",
  },
  {
    heading: "Fees, duration, and payment",
    body:
      "The first conversation is free. Subsequent conversations are paid. The applicable fee will be shared with the visitor and must be agreed before a later conversation is confirmed. Session duration is flexible rather than fixed and will be mutually agreed before each conversation. The website does not collect payment. Any payment method and timing must be agreed directly before a paid session.",
  },
  {
    heading: "Cancellation and rescheduling",
    body:
      "No cancellation, refund, late-arrival, or rescheduling policy is published on the website. A visitor who needs to change a confirmed time should contact Onkar as early as possible.",
  },
  {
    heading: "Privacy and information",
    body:
      "When email delivery is configured, form details are sent by email so Onkar can respond. If delivery is unavailable, the form returns an error. Review the Privacy Policy and avoid including sensitive or emergency information.",
  },
  {
    heading: "Urgent or clinical needs",
    body:
      "This service is not monitored for emergencies and cannot provide clinical care. For immediate danger in India, call 112 or go to the nearest hospital. Tele-MANAS provides mental-health support at 14416.",
  },
  {
    heading: "Eligibility, location, and legal review",
    body:
      "The service is for adults aged 18 and above. Online requests are available in India. In-person requests are currently limited to Baramati and Pune and remain subject to manual availability and a suitable agreed venue. Governing law, dispute procedure, and additional legal conditions require owner confirmation and legal review before this page is relied upon as a complete agreement.",
  },
  {
    heading: "Availability and changes",
    body:
      "Availability is not guaranteed by a form submission. The website and these terms may be updated when the service, providers, or operating details change.",
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Service Terms"
          title="Terms and Conditions"
          description="Draft wording based on the current service. This page requires owner and legal review before it is treated as a complete agreement."
        />

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-gutter-xl px-gutter-lg lg:grid-cols-12 md:px-page-margin">
            <aside className="flex flex-col gap-gutter-lg lg:col-span-4">
              <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                <h2 className="font-title text-title-lg text-on-surface">
                  Table of Contents
                </h2>
                <nav aria-label="Terms sections" className="flex flex-col gap-gutter-sm">
                  {termsSections.map((section, index) => (
                    <a
                      key={section.heading}
                      href={`#terms-${index + 1}`}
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
                  Draft Terms
                </h3>
                <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                  Cancellation, age eligibility, governing law, and dispute procedures require confirmation and legal review.
                </p>
              </div>
            </aside>

            <div className="flex flex-col gap-gutter-md lg:col-span-8">
              {termsSections.map((section, index) => (
                <article
                  key={section.heading}
                  id={`terms-${index + 1}`}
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
                    10
                  </span>
                  <h2 className="font-title text-title-lg text-on-surface">
                    Questions Before a Request
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Use the contact page for questions about the service, the
                  booking process, or these draft terms.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
                  <a
                    href="mailto:onkarlonkar099@gmail.com"
                    className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-primary hover:underline"
                  >
                    <Mail aria-hidden="true" size={18} />
                    onkarlonkar099@gmail.com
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
              These terms remain a draft until the owner confirms cancellation rules, age eligibility, governing law, dispute procedures, and obtains appropriate legal review.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
