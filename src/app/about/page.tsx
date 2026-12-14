import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { CTASection } from "@/components/portfolio/CTASection";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Onkar Lonkar | Friendly Listener",
  description:
    "Learn about Onkar Lonkar's approach to active listening, respectful conversation, and non-clinical everyday support.",
  path: "/about",
  image: "/images/onkar-botanical-portrait.webp",
});

export default function AboutPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[1080px] px-5 py-14"><div className="grid items-center gap-8 md:grid-cols-[1fr_.8fr]"><div><SectionHeading eyebrow="About me" title="A little about me." description="I'm Onkar, and I value thoughtful conversations, patient listening and treating every person with respect. This space is for everyday conversations—not clinical care."/></div><IllustrationPanel variant="welcome" className="mx-auto max-w-sm"/></div><section className="mt-12 max-w-3xl space-y-5 text-base leading-8 text-brand-muted"><h2 className="font-display text-2xl font-extrabold text-brand-navy">Why listening matters</h2><p>Sometimes it helps to put thoughts into words and have another person listen without rushing to judge or fix everything. My intention is to offer a respectful, human conversation where you choose what you want to share.</p><h2 className="font-display text-2xl font-extrabold text-brand-navy">What you can expect</h2><p>Patience, empathy, respect and clear boundaries. I do not present myself as a therapist, psychologist, psychiatrist or licensed counsellor. This is a non-clinical friendly-listening service.</p></section><div className="mt-12"><CTASection/></div></main><Footer/></>}
