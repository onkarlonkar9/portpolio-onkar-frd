import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Headphones,
  Heart,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Smile,
  Users,
} from "lucide-react";
import { Footer } from "@/components/portfolio/Footer";
import {
  DesignCTA,
  PrimaryLink,
  SecondaryLink,
} from "@/components/portfolio/DesignComponents";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Friendly Listener Online in India | Non-Clinical Conversations",
  description:
    "Looking for a friendly listener online in India? Request a one-to-one voice or text conversation in English, Hindi, Marathi or Hinglish. Enjoy thoughtful, non-clinical listening without judgment.",
  path: "/",
});

type IconComponent = React.ComponentType<{ size?: number; className?: string }>;

function HomeServiceCard({
  title,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  description: string;
  icon: IconComponent;
  iconClass: string;
}) {
  return (
    <article className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl transition-colors duration-state-change ease-state-change hover:border-primary">
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-md">
          <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
          <Icon aria-hidden="true" size={24} className={iconClass} />
        </header>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">
          {description}
        </p>
      </div>
      <footer className="border-t border-outline-variant pt-gutter-md">
        <Link
          href="/booking"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
        >
          Learn more
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </footer>
    </article>
  );
}

function ProcessCard({
  number,
  title,
  description,
  icon: Icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: IconComponent;
}) {
  return (
    <div className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg">
      <div className="flex items-center justify-between">
        <span className="inline-flex size-8 items-center justify-center rounded-full border border-outline-variant bg-surface-variant font-label text-label-sm tabular-nums text-primary">
          {number}
        </span>
        <Icon aria-hidden="true" size={22} className="text-on-surface-variant" />
      </div>
      <h3 className="font-title text-title-md text-on-surface">{title}</h3>
      <p className="font-body text-body-sm text-pretty text-on-surface-variant">
        {description}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <ResponsiveHeader />
      <main id="top" className="flex-1">
        <section className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg pt-section-sm md:px-page-margin md:pt-section-lg">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-lg text-center">
            <div className="inline-flex items-center gap-gutter-sm rounded-full border border-outline-variant bg-surface-container-low px-gutter-md py-1.5">
              <span
                role="status"
                aria-label="Available for conversations"
                className="inline-block size-2.5 rounded-full bg-primary"
              />
              <span className="font-body text-body-sm text-on-surface-variant">
                1-on-1 active listening &amp; everyday support
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
              A friendly listener for thoughtful online conversations.
            </h1>
            <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
              Non-clinical, one-to-one voice and text conversations across India,
              with thoughtful listening for life&apos;s everyday moments.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
              <PrimaryLink href="/booking">Book a Conversation</PrimaryLink>
              <SecondaryLink href="/about">About Me</SecondaryLink>
            </div>
          </div>
          <figure className="mt-section-sm overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
            <Image
              src="/images/hero-listening-scene.webp"
              alt="A calm sunlit conversation nook with two wooden armchairs, ceramic mugs, and indoor plants"
              width={1376}
              height={768}
              preload
              loading="eager"
              fetchPriority="high"
              className="h-[320px] w-full object-cover md:h-[480px]"
            />
          </figure>
        </section>

        <section
          id="about"
          className="border-y border-outline-variant bg-surface-container-low py-section-lg"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-gutter-xl px-gutter-lg md:grid-cols-12 md:px-page-margin">
            <div className="flex flex-col gap-gutter-lg md:col-span-6">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                About Me
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
                A little about me.
              </h2>
              <p className="font-title text-title-lg text-on-surface">
                I&apos;m Onkar Lonkar — a Friendly Listener.
              </p>
              <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
                I believe that everyone deserves a space to talk, be heard, and
                feel supported. Whether it&apos;s a big worry or a small thought,
                I&apos;m here to listen, without judgment.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-gutter-sm self-start rounded-sm font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Learn more about me
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
            <div className="md:col-span-6">
              <figure className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest">
                <Image
                  src="/images/onkar-botanical-portrait.webp"
                  alt="Editorial portrait illustration of Onkar Lonkar smiling warmly"
                  width={768}
                  height={768}
                  loading="eager"
                  className="h-[360px] w-full object-cover md:h-[420px]"
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="mx-auto max-w-[1200px] px-gutter-lg py-section-lg md:px-page-margin"
        >
          <div className="flex flex-col justify-between gap-gutter-lg border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                Our Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
                A space for honest conversations.
              </h2>
            </div>
            <p className="max-w-md font-body text-body-md text-pretty text-on-surface-variant">
              Unhurried 1-on-1 sessions tailored to what you need to talk through
              today.
            </p>
          </div>
          <div className="mt-section-sm grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
            <HomeServiceCard
              title="Friendly Conversations"
              description="Relaxed conversations and everyday company when you simply want someone thoughtful to talk with."
              icon={MessageCircle}
              iconClass="text-primary"
            />
            <HomeServiceCard
              title="Active Listening"
              description="A patient, attentive conversation where you can speak freely without interruption or unsolicited advice."
              icon={Headphones}
              iconClass="text-secondary"
            />
            <HomeServiceCard
              title="Emotional Support"
              description="Warm, steady support for everyday challenges, life transitions, and moments that feel heavy to carry alone."
              icon={Heart}
              iconClass="text-primary"
            />
            <HomeServiceCard
              title="Meaningful Connection"
              description="Positive conversations and genuine social connection built on mutual respect and quiet presence."
              icon={Users}
              iconClass="text-secondary"
            />
          </div>
        </section>

        <section
          id="approach"
          className="border-y border-outline-variant bg-surface-container-low py-section-lg"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-gutter-xl px-gutter-lg md:grid-cols-12 md:px-page-margin">
            <div className="order-2 md:order-1 md:col-span-6">
              <figure className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest">
                <Image
                  src="/images/approach-conversation.webp"
                  alt="Two people seated at a wooden table sharing a calm conversation over tea"
                  width={1200}
                  height={896}
                  className="h-[360px] w-full object-cover md:h-[420px]"
                />
              </figure>
            </div>
            <div className="order-1 flex flex-col gap-gutter-lg md:order-2 md:col-span-6">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                My Approach
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
                Listen. Understand. Respect.
              </h2>
              <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
                Every conversation is guided by empathy, patience, and respect
                for your unique perspective. There is no rush to fix—only space
                to be heard.
              </p>
              <SecondaryLink href="/approach" className="self-start">
                Discover My Approach
              </SecondaryLink>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto max-w-[1200px] px-gutter-lg py-section-lg md:px-page-margin"
        >
          <div className="mb-section-sm flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              How It Works
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
              A simple, respectful process.
            </h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <ProcessCard
              number="01"
              title="Book a Conversation"
              description="Pick a quiet time slot that fits comfortably into your day."
              icon={CalendarDays}
            />
            <ProcessCard
              number="02"
              title="Have a Conversation"
              description="Talk openly about whatever is on your mind, at your own pace."
              icon={MessageSquare}
            />
            <ProcessCard
              number="03"
              title="Feel Supported"
              description="Experience calm, attentive listening with zero judgment."
              icon={Heart}
            />
            <ProcessCard
              number="04"
              title="Move Forward"
              description="Step back into your day feeling lighter, clearer, and heard."
              icon={Smile}
            />
          </div>
        </section>

        <section
          id="safety"
          className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin"
        >
          <div className="flex flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container p-gutter-lg md:flex-row md:items-center md:p-gutter-xl">
            <div className="flex items-start gap-gutter-md">
              <ShieldCheck
                aria-hidden="true"
                size={24}
                className="mt-0.5 shrink-0 text-secondary"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface">
                  Your safety and well-being matter.
                </h3>
                <p className="font-body text-body-md text-pretty text-on-surface-variant">
                  This is a non-clinical service, not a substitute for professional
                  mental-health support. For urgent help in India, contact
                  Tele-MANAS (<span className="tabular-nums">14416</span>) or dial{" "}
                  <span className="tabular-nums">112</span>.
                </p>
              </div>
            </div>
            <SecondaryLink href="/safety" className="shrink-0">
              Learn More
            </SecondaryLink>
          </div>
        </section>

        <DesignCTA
          title="Ready to talk?"
          description="Send a conversation request to ask about availability. The service is non-clinical."
          href="/booking"
          label="Request a Conversation"
        />
      </main>
      <Footer />
    </>
  );
}
