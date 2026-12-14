import { Footer } from "@/components/portfolio/Footer";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Privacy Policy Draft | Onkar Lonkar",
    description:
      "Draft information about the contact and booking form fields and email delivery. Retention and provider settings still require owner verification.",
    path: "/privacy",
    image: "/images/safety-trust-shield.webp",
  }),
  robots: { index: false, follow: true },
};

const privacySections = [
  {
    heading: "Information collected",
    body: "The contact form asks for a name, email address, topic, and message. The booking form asks for a preferred name, email address, conversation type, preferred date and time, voice or text preference, an optional message, and consent. Please do not include emergency or highly sensitive personal information.",
  },
  {
    heading: "Purpose of collection",
    body: "The form information is used to respond to a contact message or conversation request and to discuss scheduling. A form submission is not a confirmed booking.",
  },
  {
    heading: "Hosting and email delivery",
    body: "The website is hosted on Vercel. When email delivery is configured, the application sends form submissions to Resend for delivery to the configured recipient. If delivery is not configured or fails, the form returns an error instead of reporting success. The application code does not write submissions to a database. Vercel and Resend may process technical or message data under their own current terms and policies; verify the deployed account settings before relying on this draft.",
  },
  {
    heading: "Communication and sharing",
    body: "When email delivery is configured, form details are sent by email so Onkar can respond. The exact recipient and provider account settings must be confirmed by the site owner. Avoid sending details that are not needed to respond to a request.",
  },
  {
    heading: "Retention",
    body: "The mailbox retention and deletion process has not been verified. Vercel and Resend may retain operational records under provider-controlled policies. The owner must confirm the actual retention and deletion practices before this policy is published as final.",
  },
  {
    heading: "Requests about submitted information",
    body: "For questions or requests about information submitted through a form, contact Onkar at onkarlonkar099@gmail.com. The process for access, correction, and deletion, including any copies held by service providers, must be confirmed before final publication.",
  },
  {
    heading: "Consent",
    body: "The booking form includes a required checkbox explaining that contact and scheduling details may be sent to Onkar by email when delivery is configured, and that the service is non-clinical. The contact form provides information to allow Onkar to reply.",
  },
  {
    heading: "External resources and analytics",
    body: "The site loads fonts and icons from Google Fonts. No analytics integration was found in the repository source reviewed, but Vercel dashboard and deployment settings were not audited. The owner must confirm any active analytics, cookies, or additional providers before this policy is finalized.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[900px] px-5 py-14">
        <div className="grid items-center gap-6 sm:grid-cols-[1fr_220px]">
          <SectionHeading
            as="h1"
            eyebrow="Privacy and transparency"
            title="Privacy Policy Draft"
            description="This is a draft based on the current form code. Retention, provider settings, analytics, and legal details still require owner verification."
          />
          <IllustrationPanel variant="privacy" className="mx-auto max-w-[210px]" />
        </div>
        <div className="mt-8 rounded-xl border border-[#E9C77A] bg-[#FFF5DF] p-4 text-sm text-[#685B40]">
          Draft only: this page remains noindex until Onkar confirms the deployed
          providers, retention and deletion practices, and final policy wording.
          Do not include sensitive information in a form.
        </div>
        <article className="mt-8 space-y-7 text-sm leading-7 text-brand-muted">
          {privacySections.map((section, index) => (
            <section id={`privacy-${index}`} key={section.heading}>
              <h2 className="font-display text-xl font-extrabold text-brand-navy">
                {index + 1}. {section.heading}
              </h2>
              <p className="mt-2">{section.body}</p>
            </section>
          ))}
        </article>
        <p className="mt-8 text-sm text-brand-muted">
          For a privacy question, use the{" "}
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
