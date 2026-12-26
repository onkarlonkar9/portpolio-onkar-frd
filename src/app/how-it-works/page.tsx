import Link from "next/link";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "A simple, thoughtful way to connect | Friendly Listener",
  description: "Learn how to request a non-clinical listening conversation with Friendly Listener. Choose voice, text or an in-person request in Baramati or Pune.",
  path: "/how-it-works",
});

const sections = [
  {
    "title": "1. Choose your format and language",
    "body": "Request an online voice or text conversation, or ask about an in-person appointment in Baramati or Pune. Choose English, Hindi, Marathi or Hinglish."
  },
  {
    "title": "2. Send a request",
    "body": "Share your preferred name, email, date and time. The form is for adults aged 18 and above. Please do not include sensitive personal details."
  },
  {
    "title": "3. Wait for manual confirmation",
    "body": "Onkar reviews each request and checks availability. For in-person requests, a suitable venue and appointment must also be agreed."
  },
  {
    "title": "4. Agree on duration and fee",
    "body": "The first conversation is free. Later conversations are paid. Any applicable fee and the flexible duration are shared and agreed before confirmation."
  },
  {
    "title": "5. Have your conversation",
    "body": "You can choose what you feel comfortable sharing. Friendly Listener provides non-clinical listening, not therapy, counselling, medical care or emergency support."
  },
  {
    "title": "6. Optional feedback",
    "body": "After a completed conversation, you may choose to share feedback. Your words, identity or story will never be published as a testimonial without separate permission."
  }
] as const;

export default function Page() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero eyebrow="How It Works" title="A simple, thoughtful way to connect" description="Learn how to request a non-clinical listening conversation with Friendly Listener. Choose voice, text or an in-person request in Baramati or Pune." />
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
