import { HeartHandshake, Headphones, MessageCircle, Users } from "lucide-react";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ServiceCard } from "@/components/portfolio/ServiceCard";
import { ValueCard } from "@/components/portfolio/ValueCard";
import { CTASection } from "@/components/portfolio/CTASection";
import { SafetyNotice } from "@/components/portfolio/SafetyNotice";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Onkar Lonkar | Friendly Listener & Active Listening",
  description:
    "Meet Onkar Lonkar, a Friendly Listener offering thoughtful conversations and non-clinical active listening for everyday moments.",
  path: "/",
});

export default function HomePage(){return <><ResponsiveHeader/><main><section className="mx-auto grid max-w-[1160px] items-center gap-8 px-5 py-16 md:grid-cols-2 md:py-24"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">A little space to talk</p><h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-navy sm:text-6xl">Sometimes, being heard makes all the difference.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-brand-muted">A welcoming space for honest conversations, thoughtful listening and meaningful human connection.</p><div className="mt-8 flex flex-wrap gap-3"><a href="/booking" className="rounded-[10px] bg-brand-navy px-5 py-3 text-sm font-semibold text-white">Book a Conversation</a><a href="/about" className="rounded-[10px] border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-navy">About Me</a></div></div><IllustrationPanel variant="conversation" className="mx-auto max-w-md"/></section>
<section className="bg-white py-16"><div className="mx-auto max-w-[1160px] px-5"><SectionHeading eyebrow="How I can listen" title="A conversation, at your pace." description="Friendly, non-clinical conversations built around attention, respect and human connection."/><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ServiceCard title="Friendly Conversations" description="A space to talk about everyday thoughts and experiences." icon={MessageCircle}/><ServiceCard title="Active Listening" description="Patient attention without judgement or pressure." icon={Headphones}/><ServiceCard title="Everyday Support" description="Talk through ordinary challenges and perspectives." icon={HeartHandshake}/><ServiceCard title="Human Connection" description="Make room for thoughtful and positive conversation." icon={Users}/></div></div></section>
<section className="mx-auto max-w-[1160px] px-5 py-16"><SectionHeading eyebrow="What matters" title="Listen. Understand. Respect."/><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ValueCard title="Empathy" description="Make space for your perspective." icon={HeartHandshake}/><ValueCard title="Respect" description="Your experiences and choices matter." icon={Users}/><ValueCard title="Patience" description="No need to rush your words." icon={Headphones}/><ValueCard title="Trust" description="Clear expectations and honest boundaries." icon={MessageCircle}/></div><div className="mt-10"><SafetyNotice/></div><div className="mt-10"><CTASection/></div></section></main><Footer/></>}
