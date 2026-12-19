import {
  Ban,
  CalendarDays,
  CheckCircle,
  Clock,
  Handshake,
  Headphones,
  Heart,
  Leaf,
  Lock,
  MessageCircle,
  Smile,
  Users,
} from "lucide-react";
import {
  DesignCTA,
  PageHero,
} from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Listening Approach | Onkar Lonkar",
  description:
    "Explore a friendly-listening approach centered on patience, empathy, consent, clear boundaries, and respectful conversation.",
  path: "/approach",
  image: "/images/approach-conversation.webp",
});

const principles = [
  {
    title: "Active Listening",
    description: "I truly listen, without interrupting.",
    icon: Headphones,
    iconClass: "text-primary",
  },
  {
    title: "Empathy Without Judgment",
    description: "You can share freely, without fear of judgment.",
    icon: Heart,
    iconClass: "text-secondary",
  },
  {
    title: "Respect for Personal Experiences",
    description: "Every story and perspective matters.",
    icon: Handshake,
    iconClass: "text-primary",
  },
  {
    title: "Patience and Attention",
    description: "You have my time, always.",
    icon: Clock,
    iconClass: "text-secondary",
  },
  {
    title: "Privacy with Clear Exceptions",
    description: "Your privacy is valued, with transparency.",
    icon: Lock,
    iconClass: "text-primary",
  },
  {
    title: "Consent and Healthy Boundaries",
    description: "You're always in control.",
    icon: Users,
    iconClass: "text-secondary",
  },
] as const;

const processSteps = [
  {
    number: "01",
    title: "Book a Conversation",
    description: "Choose a time that works for you.",
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Have a Conversation",
    description: "Share your thoughts, feelings, or questions.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Feel Supported",
    description: "Leave with clarity, calm, and perspective.",
    icon: Smile,
  },
  {
    number: "04",
    title: "Move Forward",
    description: "With renewed confidence and a positive mindset.",
    icon: Leaf,
  },
] as const;

export default function ApproachPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="My Approach"
          title="Listen. Understand. Respect."
          description="My approach is simple — to listen with care, understand with empathy, and always respect your perspective."
          imageSrc="/images/approach-conversation.webp"
          imageAlt="Editorial illustration of two people having a warm, attentive conversation over tea"
          imageWidth={1200}
          imageHeight={896}
          imageClass="h-[320px] md:h-[380px]"
          preload
        />

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto max-w-[1200px] px-gutter-lg md:px-page-margin">
            <div className="mb-section-sm flex flex-col justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                  Foundation
                </span>
                <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                  Our Guiding Principles
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                These principles guide every conversation.
              </p>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
              {principles.map(({ title, description, icon: Icon, iconClass }) => (
                <div
                  key={title}
                  className="flex h-full flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg"
                >
                  <Icon aria-hidden="true" size={24} className={iconClass} />
                  <h3 className="font-title text-title-md text-on-surface">
                    {title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-gutter-lg py-section-lg md:px-page-margin">
          <div className="mb-section-sm flex flex-col justify-between gap-gutter-lg border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                Process
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                How Conversations Work
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              A simple, respectful process for meaningful conversations.
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(({ number, title, description, icon: Icon }) => (
              <div
                key={number}
                className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-full border border-outline-variant bg-surface-variant font-label text-label-sm tabular-nums text-primary">
                    {number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    size={22}
                    className="text-on-surface-variant"
                  />
                </div>
                <h3 className="font-title text-title-md text-on-surface">
                  {title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin">
          <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
            <div className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-xl">
              <h2 className="font-headline text-headline-md text-on-surface">
                What You Can Expect
              </h2>
              <ul className="flex flex-col gap-gutter-sm">
                {[
                  "A safe and non-judgmental space",
                  "Genuine attention and understanding",
                  "Support for everyday thoughts and feelings",
                  "A friendly and respectful conversation",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-sm">
                    <CheckCircle
                      aria-hidden="true"
                      size={18}
                      className="text-primary"
                    />
                    <span className="font-body text-body-md text-on-surface">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container p-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <Ban aria-hidden="true" size={22} className="text-secondary" />
                  <h2 className="font-headline text-headline-md text-on-surface">
                    What This Service Cannot Provide
                  </h2>
                </div>
                <ul className="flex flex-col gap-gutter-sm">
                  {[
                    "This is not a substitute for professional mental-health care.",
                    "I cannot provide medical advice or clinical treatment.",
                    "I cannot solve all problems or guarantee specific outcomes.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-gutter-sm">
                      <Ban
                        aria-hidden="true"
                        size={18}
                        className="mt-0.5 text-secondary"
                      />
                      <span className="font-body text-body-md text-on-surface-variant">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="border-t border-outline-variant pt-gutter-md font-body text-body-sm text-on-surface-variant">
                For professional help, please reach out to qualified
                mental-health professionals or trusted support resources.
              </p>
            </div>
          </div>
        </section>

        <DesignCTA
          title="My Commitment"
          description="To listen with care, maintain your privacy, and always respect your boundaries."
          href="/booking"
          label="Request a Conversation"
        />
      </main>
      <Footer />
    </>
  );
}
