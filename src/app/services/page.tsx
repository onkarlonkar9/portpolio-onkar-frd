import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Heart,
  MessageCircle,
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
  title: "Non-Clinical Friendly Listening Services | Onkar Lonkar",
  description:
    "Explore one-to-one friendly conversations, active listening, and everyday conversation support from Onkar Lonkar. Details are confirmed before a session.",
  path: "/services",
  image: "/images/services-active-listening.webp",
});

const services = [
  {
    title: "Friendly Conversations",
    description: "For people who want someone to talk to.",
    maySuit: "Anyone who feels like chatting.",
    expectation: "Warm, relaxed conversations.",
    notIncluded: "Advice or solutions.",
    icon: MessageCircle,
    iconClass: "text-primary",
  },
  {
    title: "Active Listening",
    description: "A patient, attentive conversation without judgment.",
    maySuit: "Anyone who wants to be heard.",
    expectation: "Your thoughts held with care.",
    notIncluded: "Therapy or clinical support.",
    icon: Headphones,
    iconClass: "text-secondary",
  },
  {
    title: "Everyday Emotional Support",
    description:
      "A supportive, non-clinical conversation about everyday challenges.",
    maySuit: "Anyone facing stress, worry, or change.",
    expectation: "A kind and empathetic space.",
    notIncluded: "Professional mental-health care.",
    icon: Heart,
    iconClass: "text-primary",
  },
  {
    title: "Meaningful Human Connection",
    description: "Encouraging positive conversations and social connection.",
    maySuit: "Anyone looking to connect and belong.",
    expectation: "Positive and uplifting talks.",
    notIncluded: "Dating or romantic services.",
    icon: Users,
    iconClass: "text-secondary",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Our Services"
          title="A space for honest conversations."
          description="Thoughtful, non-judgmental conversations for everyday life. Your first conversation is free; subsequent conversations are paid, with details agreed before confirmation. Available in India only."
          imageSrc="/images/services-active-listening.webp"
          imageAlt="Calm editorial illustration of someone listening peacefully by a sunlit window"
          imageWidth={1200}
          imageHeight={896}
          imageClass="h-[320px] md:h-[380px]"
          preload
        />

        <section className="mx-auto max-w-[1200px] px-gutter-lg py-section-sm md:px-page-margin">
          <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
            <h2 className="font-title text-title-lg text-on-surface">Simple, transparent session details</h2>
            <p className="mt-2 font-body text-body-md text-on-surface-variant">
              Your first conversation is free. Subsequent conversations are paid, and the fee is shared and agreed before confirmation. There is no fixed session duration: you and Onkar agree on a suitable duration before each conversation. Requests are manually reviewed, and the service is currently available in India only.
            </p>
          </div>
        </section>
        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-gutter-lg px-gutter-lg md:grid-cols-2 md:px-page-margin">
            {services.map(
              ({
                title,
                description,
                maySuit,
                expectation,
                notIncluded,
                icon: Icon,
                iconClass,
              }) => (
                <article
                  key={title}
                  className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl transition-colors duration-state-change ease-state-change hover:border-primary"
                >
                  <div className="flex flex-col gap-gutter-lg">
                    <header className="flex items-start justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className="font-headline text-headline-md text-on-surface">
                          {title}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {description}
                        </p>
                      </div>
                      <Icon
                        aria-hidden="true"
                        size={26}
                        className={`shrink-0 ${iconClass}`}
                      />
                    </header>
                    <div className="grid grid-cols-1 gap-gutter-md border-t border-outline-variant pt-gutter-md sm:grid-cols-3">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                          May suit
                        </span>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {maySuit}
                        </p>
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                          What to expect
                        </span>
                        <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                          {expectation}
                        </p>
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                          Not included
                        </span>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {notIncluded}
                        </p>
                      </div>
                    </div>
                  </div>
                  <footer>
                    <Link
                      href="/booking"
                      className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container"
                    >
                      Request a Conversation
                      <ArrowRight aria-hidden="true" size={18} />
                    </Link>
                  </footer>
                </article>
              ),
            )}
          </div>
        </section>

        <DesignCTA
          title="Let's find what feels right for you."
          description="Choose a service and send a conversation request. Availability and details are confirmed separately."
          href="/booking"
          label="Request a Conversation"
        />
      </main>
      <Footer />
    </>
  );
}
