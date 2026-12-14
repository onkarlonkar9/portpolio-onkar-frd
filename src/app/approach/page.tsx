import { Ear, Heart, ShieldCheck, Clock } from "lucide-react";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ValueCard } from "@/components/portfolio/ValueCard";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { SafetyNotice } from "@/components/portfolio/SafetyNotice";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Listening Approach | Onkar Lonkar",
  description:
    "Explore a friendly-listening approach centered on patience, empathy, consent, clear boundaries, and respectful conversation.",
  path: "/approach",
});

export default function ApproachPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[1080px] px-5 py-14"><div className="grid items-center gap-8 md:grid-cols-[1fr_.7fr]"><SectionHeading as="h1" eyebrow="My approach" title="Listen. Understand. Respect." description="A good conversation begins with attention, patience and the freedom to share only what feels right to you."/><IllustrationPanel variant="conversation" className="mx-auto max-w-sm"/></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ValueCard title="Active listening" description="Give the conversation time and attention." icon={Ear}/><ValueCard title="Empathy" description="Respond with care, not judgement." icon={Heart}/><ValueCard title="Clear boundaries" description="Be honest about privacy and the limits of this service." icon={ShieldCheck}/><ValueCard title="At your pace" description="No pressure to rush or disclose more than you choose." icon={Clock}/></div><div className="mt-10"><SafetyNotice/></div></main><Footer/></>}
