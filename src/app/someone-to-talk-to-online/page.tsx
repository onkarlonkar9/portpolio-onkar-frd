import Link from "next/link";
import { ArrowRight, Headphones, MessageSquare, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Someone to Talk to Online in India | Friendly Listener",
  description:
    "Want someone to talk to online in India? Request a one-to-one, non-clinical voice or text conversation in English, Hindi, Marathi or Hinglish. Adults 18+.",
  path: "/someone-to-talk-to-online",
});

const faqs = [
  {
    question: "Can I talk to someone online for free?",
    answer:
      "Your first Friendly Listener conversation is free. Later conversations are paid. Any fee and the conversation duration are discussed and agreed with you before a booking is confirmed.",
  },
  {
    question: "How can I talk to someone online?",
    answer:
      "Send a request through the booking page, choose voice or text and select your preferred language. Your request is reviewed manually, and the conversation is arranged only after availability and details are confirmed.",
  },
  {
    question: "Which languages can I use?",
    answer:
      "You can request a conversation in English, Hindi, Marathi or Hinglish. Mention your preference in the booking form.",
  },
  {
    question: "Is Friendly Listener a therapy or counselling service?",
    answer:
      "No. Friendly Listener is a non-clinical listening and conversation service. It does not provide therapy, counselling, diagnosis, medical care or emergency support.",
  },
  {
    question: "Who can request a conversation?",
    answer:
      "The service is for adults aged 18 and above. Online voice and text requests are available across India, subject to availability and manual confirmation.",
  },
  {
    question: "Is my booking confirmed when I submit the form?",
    answer:
      "No. Submitting the form sends a request only. Your conversation is confirmed after availability, format, duration and any applicable fee have been discussed and agreed.",
  },
];

export default function SomeoneToTalkOnlinePage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-[1100px] px-gutter-lg pb-section-lg pt-section-lg md:px-page-margin">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-lg text-center">
            <span className="rounded-full border border-outline-variant bg-surface-container-low px-gutter-md py-2 font-label text-label-sm text-on-surface-variant">
              Online listening across India · Adults 18+
            </span>
            <h1 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
              Looking for someone to talk to online?
            </h1>
            <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
              Sometimes you may simply want a patient person to listen. Friendly
              Listener offers one-to-one, non-clinical conversations by voice or
              text, with space to share what is on your mind without judgment.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <Link
                href="/booking"
                className="inline-flex items-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-opacity hover:opacity-90"
              >
                Request a Conversation <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center rounded-md border border-outline px-gutter-lg py-3 font-label text-label-lg text-on-surface hover:bg-surface-container-low"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1100px] gap-gutter-lg px-gutter-lg md:grid-cols-2 md:px-page-margin">
            <article className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
              <div className="mb-gutter-md flex size-11 items-center justify-center rounded-full bg-surface-container text-primary">
                <Headphones aria-hidden="true" size={22} />
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">Voice conversations</h2>
              <p className="mt-3 font-body text-body-md text-on-surface-variant">
                Prefer speaking? Request a one-to-one voice conversation and
                choose a language that feels comfortable: English, Hindi,
                Marathi or Hinglish.
              </p>
            </article>
            <article className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
              <div className="mb-gutter-md flex size-11 items-center justify-center rounded-full bg-surface-container text-primary">
                <MessageSquare aria-hidden="true" size={22} />
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">Text conversations</h2>
              <p className="mt-3 font-body text-body-md text-on-surface-variant">
                More comfortable writing? Request a text-based conversation
                and share your thoughts at a pace that works for you.
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-gutter-lg py-section-lg md:px-page-margin">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">A simple, respectful space</span>
            <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
              You do not need to have the perfect words.
            </h2>
            <p className="font-body text-body-lg text-pretty text-on-surface-variant">
              You might want to talk about your day, a change in your life, a
              decision you are thinking through, or something that has been
              sitting on your mind. You can decide what to share. The aim is to
              listen with patience and respect, not to judge or pressure you.
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              Friendly Listener is a non-clinical conversation service. It is
              not therapy, counselling, medical care or crisis support.
            </p>
          </div>
        </section>

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto max-w-[900px] px-gutter-lg md:px-page-margin">
            <div className="mb-gutter-lg flex items-start gap-gutter-md">
              <ShieldCheck aria-hidden="true" size={25} className="mt-1 shrink-0 text-secondary" />
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">Clear expectations before you connect</h2>
                <p className="mt-2 font-body text-body-md text-on-surface-variant">
                  The first conversation is free. Later conversations are paid,
                  with the exact fee and flexible duration agreed before
                  confirmation. Every request is reviewed manually; submitting
                  the form does not itself confirm a booking.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-gutter-md">
              <Link href="/pricing" className="font-label text-label-lg text-primary hover:underline">Read pricing details</Link>
              <Link href="/safety" className="font-label text-label-lg text-primary hover:underline">Read safety information</Link>
              <Link href="/in-person" className="font-label text-label-lg text-primary hover:underline">In-person requests in Baramati and Pune</Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-gutter-lg py-section-lg md:px-page-margin">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-outline-variant border-y border-outline-variant">
            {faqs.map((faq) => (
              <article key={faq.question} className="py-gutter-lg">
                <h3 className="font-title text-title-lg text-on-surface">{faq.question}</h3>
                <p className="mt-2 font-body text-body-md text-on-surface-variant">{faq.answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-section-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-xl text-center">
            <h2 className="font-headline text-headline-md text-on-surface">Would you like to request a conversation?</h2>
            <p className="mt-2 font-body text-body-md text-on-surface-variant">
              Choose voice or text and your preferred language. We will review your request and get back to you.
            </p>
            <Link href="/booking" className="mt-5 inline-flex items-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary">
              Request a Conversation <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
