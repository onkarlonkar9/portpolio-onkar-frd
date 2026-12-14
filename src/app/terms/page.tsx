import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Terms and Conditions Draft | Onkar Lonkar",
    description:
      "Draft service terms covering non-clinical scope and booking requests. Fees, cancellations, eligibility, and jurisdiction need owner confirmation.",
    path: "/terms",
  }),
  robots: { index: false, follow: true },
};

const draftSections = [
  {
    heading: "Service scope",
    body: "Onkar Lonkar offers friendly, non-clinical conversation and active listening for everyday thoughts and experiences. The service is not therapy, counselling, diagnosis, medical treatment, or crisis intervention.",
  },
  {
    heading: "Conversation requests",
    body: "The booking form collects a preferred date, time, conversation type, and voice or text preference. Sending the form is a request only; a session is not confirmed until Onkar confirms availability and the details directly.",
  },
  {
    heading: "Format and participation",
    body: "The visitor chooses what to share and may ask to pause, change the subject, or end a conversation. The exact format and any session details must be agreed before confirmation.",
  },
  {
    heading: "Fees, duration, and payment",
    body: "[OWNER TO CONFIRM] The site does not state a fee, session duration, or payment method. Add the actual terms, or clearly state that no fee applies, before publishing final terms.",
  },
  {
    heading: "Cancellation and rescheduling",
    body: "The current booking page asks visitors to contact Onkar as early as possible if a confirmed time needs to change. Any cutoff, refund, or other cancellation terms must be confirmed by the owner before publication.",
  },
  {
    heading: "Privacy and information",
    body: "When email delivery is configured, form details are sent by email so Onkar can respond. If delivery is unavailable, the form returns an error. The Privacy Policy is still a draft; review it and avoid including sensitive or emergency information. Confirm final data-handling practices before accepting form submissions under a final policy.",
  },
  {
    heading: "Urgent or clinical needs",
    body: "This service is not monitored for emergencies and cannot provide clinical care. For immediate danger in India, call 112 or go to the nearest hospital. Tele-MANAS provides mental-health support at 14416.",
  },
  {
    heading: "Eligibility, location, and legal review",
    body: "[OWNER TO CONFIRM] Age requirements, service locations, applicable legal terms, and any additional conditions have not been supplied. Complete these details and obtain appropriate review before treating this page as a binding agreement.",
  },
];

export default function TermsPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[900px] px-5 py-14">
        <SectionHeading
          as="h1"
          eyebrow="Service terms"
          title="Terms and Conditions"
          description="Draft for owner review. This page is not final legal advice or a complete agreement."
        />
        <div className="mt-8 rounded-xl border border-[#E9C77A] bg-[#FFF5DF] p-4 text-sm text-[#685B40]">
          Do not publish these draft terms as final until the owner completes
          each marked section and verifies the service and legal details.
        </div>
        <article className="mt-8 space-y-7 text-sm leading-7 text-brand-muted">
          {draftSections.map((section, index) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-extrabold text-brand-navy">
                {index + 1}. {section.heading}
              </h2>
              <p className="mt-2">{section.body}</p>
            </section>
          ))}
        </article>
        <p className="mt-8 text-sm text-brand-muted">
          For questions before requesting a conversation, use the{" "}
          <a className="font-semibold text-brand-blue underline" href="/contact">
            contact page
          </a>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
