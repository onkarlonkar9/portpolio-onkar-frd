import Link from "next/link";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "In-person listening by appointment | Friendly Listener",
  description: "Request an in-person Friendly Listener conversation in Baramati or Pune. All meetings are subject to availability and a suitable mutually agreed venue.",
  path: "/in-person",
});

const sections = [
  {
    "title": "Initial service areas",
    "body": "In-person requests are currently limited to Baramati and Pune. This is an appointment-based service, not a walk-in office or a guarantee of immediate availability."
  },
  {
    "title": "Venue and privacy",
    "body": "A suitable, mutually agreed venue must be confirmed privately before the appointment. No private residential address is published. Venue permission, privacy and safety arrangements must be checked before a meeting."
  },
  {
    "title": "How to request",
    "body": "Choose “In person” on the booking form and select Baramati or Pune. Onkar will contact you to discuss availability, venue, duration and any applicable fee."
  },
  {
    "title": "Age and service boundaries",
    "body": "In-person conversations are available to adults aged 18 and above. This is a non-clinical listening service, not therapy, counselling, medical care or emergency support."
  }
] as const;

export default function Page() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero eyebrow="In-Person Conversations" title="In-person listening by appointment" description="Request an in-person Friendly Listener conversation in Baramati or Pune. All meetings are subject to availability and a suitable mutually agreed venue." />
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
