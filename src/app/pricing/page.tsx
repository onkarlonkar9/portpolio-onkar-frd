import Link from "next/link";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Clear conversation fees, agreed in advance | Friendly Listener",
  description: "Your first Friendly Listener conversation is free. Subsequent conversations are paid, with the exact fee and flexible duration agreed before confirmation.",
  path: "/pricing",
});

const sections = [
  {
    "title": "First conversation",
    "body": "Your first conversation is free. The duration and format will be discussed and mutually agreed before the appointment is confirmed."
  },
  {
    "title": "Subsequent conversations",
    "body": "Later conversations are paid. Pricing is currently being finalised, so no numerical rate or package is published. You will be told the applicable fee before deciding whether to confirm."
  },
  {
    "title": "Flexible duration",
    "body": "There is no fixed duration published at this stage. You and Onkar will agree on a suitable duration before confirming each conversation."
  },
  {
    "title": "In-person requests",
    "body": "In-person conversations are by appointment in Baramati or Pune, subject to availability and a suitable agreed venue. Any venue-related costs, if applicable, must be explained before confirmation."
  },
  {
    "title": "No online payment collection yet",
    "body": "The website does not collect payment at the time of submitting a request. Payment method and timing must be agreed directly before any paid conversation is confirmed."
  },
  {
    "title": "Cancellation and changes",
    "body": "Please discuss cancellation, rescheduling, late-arrival and refund terms before confirming a paid appointment. A complete written policy will be published after it is finalised."
  }
] as const;

export default function Page() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero eyebrow="Pricing" title="Clear conversation fees, agreed in advance" description="Your first Friendly Listener conversation is free. Subsequent conversations are paid, with the exact fee and flexible duration agreed before confirmation." />
        <section className="mx-auto max-w-[1000px] px-gutter-lg py-section-lg md:px-page-margin">
          <div className="grid gap-gutter-lg md:grid-cols-2">
            {sections.map((section) => (
              <article key={section.title} className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
                <h2 className="font-headline text-headline-md text-on-surface">{section.title}</h2>
                <p className="mt-3 font-body text-body-md text-on-surface-variant">{section.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-section-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-xl text-center">
            <h2 className="font-headline text-headline-md text-on-surface">Ready to request a conversation?</h2>
            <p className="mt-2 font-body text-body-md text-on-surface-variant">Choose your preferred language and format. Your request will be reviewed manually.</p>
            <Link href="/booking" className="mt-5 inline-flex rounded-md bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary">Request a Conversation</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
