import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { SafetyNotice } from "@/components/portfolio/SafetyNotice";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Safety & Service Boundaries | Onkar Lonkar",
  description:
    "Understand the non-clinical scope of Onkar Lonkar's friendly-listening service and where to find urgent support in India.",
  path: "/safety",
  image: "/images/safety-trust-shield.webp",
});

export default function SafetyPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[900px] px-5 py-14"><div className="grid items-center gap-6 sm:grid-cols-[1fr_240px]"><SectionHeading as="h1" eyebrow="Transparency & boundaries" title="Your wellbeing deserves clear boundaries." description="Friendly listening is a non-clinical service, not a substitute for mental-health professionals."/><IllustrationPanel variant="safety" className="mx-auto max-w-[220px]"/></div><div className="mt-8"><SafetyNotice/></div><div className="mt-8 space-y-7 text-sm leading-7 text-brand-muted"><section><h2 className="font-display text-xl font-extrabold text-brand-navy">What this service can provide</h2><p>Attentive conversation, empathetic listening and space to reflect on everyday experiences.</p></section><section><h2 className="font-display text-xl font-extrabold text-brand-navy">What this service cannot provide</h2><p>Diagnosis, therapy, treatment, medical advice, crisis intervention or emergency response.</p></section><section><h2 className="font-display text-xl font-extrabold text-brand-navy">Urgent support in India</h2><p>For immediate danger, call <a className="font-bold underline" href="tel:112">112</a> or go to the nearest hospital. Tele-MANAS offers mental-health support at <a className="font-bold underline" href="tel:14416">14416</a>. This service is not monitored as an emergency channel.</p></section></div></main><Footer/></>}
