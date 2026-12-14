import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Onkar Lonkar | Friendly Listener",
  description:
    "Contact Onkar Lonkar with questions about friendly conversations, online listening requests, privacy, or scheduling. This channel is not for urgent support.",
  path: "/contact",
  image: "/images/onkar-botanical-portrait.webp",
});

export default function ContactPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[1160px] px-5 py-14">
        <SectionHeading
          as="h1"
          eyebrow="Contact Onkar Lonkar"
          title="Contact Onkar Lonkar"
          description="Use the form to ask Onkar about the non-clinical listening service, a conversation request, scheduling, or privacy. Please do not include sensitive details."
        />
        <div className="mt-9 grid gap-10 md:grid-cols-[1fr_.8fr]">
          <div className="rounded-2xl border border-brand-line bg-white p-5 shadow-soft sm:p-8">
            <ContactForm />
          </div>
          <div className="flex flex-col justify-center">
            <IllustrationPanel variant="welcome" className="mx-auto max-w-sm" />
            <p className="mt-5 text-center text-sm leading-6 text-brand-muted">
              This contact form is not monitored for emergencies or urgent
              mental-health support. Read the{" "}
              <a className="font-semibold underline" href="/safety">
                safety information
              </a>{" "}
              for appropriate urgent-support options.
            </p>
            <p className="mt-5 text-center text-sm leading-6 text-brand-muted">
              For direct contact, email{" "}
              <a className="font-semibold text-brand-blue underline" href="mailto:onkarlonkar099@gmail.com">
                onkarlonkar099@gmail.com
              </a>
              .
            </p>
            <p className="mt-3 text-center text-sm leading-6 text-brand-muted">
              Read the{" "}
              <a className="font-semibold text-brand-blue underline" href="/services">
                service details
              </a>{" "}
              or{" "}
              <a className="font-semibold text-brand-blue underline" href="/booking">
                conversation request steps
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
