import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { CTASection } from "@/components/portfolio/CTASection";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Onkar Lonkar | Friendly Listener",
  description:
    "Get to know Onkar Lonkar, a Friendly Listener focused on patient active listening, meaningful conversation, and clear non-clinical boundaries.",
  path: "/about",
  image: "/images/onkar-botanical-portrait.webp",
});

export default function AboutPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[1080px] px-5 py-14">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_.8fr]">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="About me"
              title="About Onkar Lonkar, Friendly Listener"
              description="I value thoughtful conversations, patient listening, and treating each person with respect. My one-to-one conversations are non-clinical, not therapy, counselling, or medical care."
            />
          </div>
          <IllustrationPanel variant="welcome" className="mx-auto max-w-sm" />
        </div>
        <section className="mt-12 max-w-3xl space-y-5 text-base leading-8 text-brand-muted">
          <h2 className="font-display text-2xl font-extrabold text-brand-navy">
            Why listening matters to me
          </h2>
          <p>
            I value meaningful conversation because it gives people room to put
            everyday thoughts into their own words. My aim is to listen without
            rushing to judge, interrupt, or offer a solution before it is wanted.
            A conversation does not guarantee a particular outcome.
          </p>
          <h2 className="font-display text-2xl font-extrabold text-brand-navy">
            My listening approach
          </h2>
          <p>
            I try to follow the other person&apos;s pace, ask respectful questions,
            and check that I have understood rather than make assumptions. You
            choose what to share, can change the subject, and can pause or end a
            conversation.
          </p>
          <h2 className="font-display text-2xl font-extrabold text-brand-navy">
            What to expect and what I do not provide
          </h2>
          <p>
            Expect a friendly, one-to-one conversation about everyday thoughts
            and experiences. I do not provide therapy, counselling, diagnosis,
            medical treatment, or crisis support. If you need clinical or urgent
            help, please contact a qualified professional or the relevant local
            support service.
          </p>
          <p>
            Read about the{" "}
            <a className="font-semibold text-brand-blue underline" href="/services">
              friendly listening services
            </a>{" "}
            or{" "}
            <a className="font-semibold text-brand-blue underline" href="/contact">
              contact Onkar with a question
            </a>{" "}
            before making a request.
          </p>
        </section>
        <div className="mt-12">
          <CTASection
            title="A respectful conversation, at your pace."
            description="Review the service details and boundaries before sending a request."
            secondaryHref="/contact"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
