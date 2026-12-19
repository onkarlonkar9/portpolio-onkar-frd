import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  Heart,
  Hourglass,
  Lock,
  MessageCircle,
  Scale,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  DesignCTA,
  PageHero,
} from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Onkar Lonkar | Friendly Listener",
  description:
    "Get to know Onkar Lonkar, a Friendly Listener focused on patient active listening, meaningful conversation, and clear non-clinical boundaries.",
  path: "/about",
  image: "/images/onkar-botanical-portrait.webp",
});

const values = [
  {
    title: "Empathy",
    description: "Understand with kindness",
    icon: Heart,
  },
  {
    title: "Respect",
    description: "Value every perspective",
    icon: Scale,
  },
  {
    title: "Patience",
    description: "Give time without rush",
    icon: Hourglass,
  },
  {
    title: "Trust",
    description: "Build a safe and supportive space",
    icon: ShieldCheck,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="About Me"
          title="A little about me."
          description={
            <>
              <span className="font-title text-title-lg text-on-surface">
                Hi! I&apos;m Onkar Lonkar — a Friendly Listener.
              </span>
              <span className="mt-gutter-lg block">
                I believe that everyone deserves a space to talk, be heard, and
                feel supported. Whether it&apos;s a big worry or a small thought,
                I&apos;m here to listen, without judgment.
              </span>
            </>
          }
          imageSrc="/images/onkar-botanical-portrait.webp"
          imageAlt="Editorial portrait illustration of Onkar Lonkar smiling warmly"
          imageWidth={768}
          imageHeight={768}
          imageClass="h-[360px] md:h-[440px]"
          preload
        />

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-gutter-xl px-gutter-lg lg:grid-cols-12 md:px-page-margin">
            <div className="flex flex-col gap-gutter-xl lg:col-span-6">
              <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
                <div className="flex items-center gap-gutter-sm">
                  <Heart aria-hidden="true" size={22} className="text-primary" />
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Why Listening Matters to Me
                  </h2>
                </div>
                <p className="font-body text-body-md text-pretty text-on-surface-variant">
                  In today&apos;s fast-paced world, it&apos;s easy to feel alone —
                  even when we&apos;re surrounded by people. Listening, for me, is
                  a way to create a positive difference, to offer support, and to
                  remind someone that they are not alone.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
                <div className="flex items-center gap-gutter-sm">
                  <Star aria-hidden="true" size={22} className="text-secondary" />
                  <h2 className="font-headline text-headline-md text-on-surface">
                    My Values
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
                  {values.map(({ title, description, icon: Icon }) => (
                    <div
                      key={title}
                      className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface p-gutter-md"
                    >
                      <div className="flex items-center gap-gutter-sm">
                        <Icon aria-hidden="true" size={20} className="text-primary" />
                        <h3 className="font-title text-title-md text-on-surface">
                          {title}
                        </h3>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xl lg:col-span-6">
              <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest">
                <div className="flex flex-col gap-gutter-md p-gutter-xl">
                  <div className="flex items-center gap-gutter-sm">
                    <MessageCircle
                      aria-hidden="true"
                      size={22}
                      className="text-primary"
                    />
                    <h2 className="font-headline text-headline-md text-on-surface">
                      What You Can Expect
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    From our conversations, you can expect:
                  </p>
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
                <figure className="border-t border-outline-variant">
                  <Image
                    src="/images/approach-conversation.webp"
                    alt="Two people sharing a calm conversation over tea"
                    width={1200}
                    height={896}
                    className="h-56 w-full object-cover"
                  />
                </figure>
              </div>

              <div className="flex items-start justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container p-gutter-xl">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <Lock aria-hidden="true" size={22} className="text-secondary" />
                    <h2 className="font-headline text-headline-md text-on-surface">
                      My Commitment to Privacy
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-pretty text-on-surface-variant">
                    Your comfort and privacy matter. I respect your personal space
                    and will always follow clear privacy practices. Learn more in
                    my{" "}
                    <Link href="/privacy" className="text-primary underline hover:text-primary-container">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DesignCTA
          title="Let's talk when you're ready."
          description="If you feel like talking, I'd be happy to listen."
          href="/booking"
          label="Request a Conversation"
        />
      </main>
      <Footer />
    </>
  );
}
