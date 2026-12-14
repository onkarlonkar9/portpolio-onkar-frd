import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { BookingForm } from "@/components/portfolio/BookingForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Request an Online Listening Session | Onkar Lonkar",
  description:
    "Send Onkar Lonkar a request for a one-to-one voice or text conversation. Your preferred date and time are confirmed separately; a request is not a booking.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[900px] px-5 py-14">
        <SectionHeading
          as="h1"
          eyebrow="One-to-one friendly listening"
          title="Request a friendly conversation"
          description="Use the form to suggest a preferred date, time, and voice or text format for a non-clinical online conversation. Onkar will confirm availability separately; submitting a request does not book a session."
        />
        <div className="mt-9 rounded-2xl border border-brand-line bg-white p-5 shadow-soft sm:p-8">
          <BookingForm />
        </div>
        <p className="mt-4 text-sm text-brand-muted">
          If the form reports an email-delivery problem, you can{" "}
          <a className="font-semibold text-brand-blue underline" href="mailto:onkarlonkar099@gmail.com">
            email Onkar directly
          </a>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
