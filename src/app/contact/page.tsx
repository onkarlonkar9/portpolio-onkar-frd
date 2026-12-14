import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Onkar Lonkar | Friendly Listener",
  description:
    "Contact Onkar Lonkar with questions about friendly conversations, listening sessions, scheduling, or privacy.",
  path: "/contact",
  image: "/images/onkar-botanical-portrait.webp",
});

export default function ContactPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[1160px] px-5 py-14"><SectionHeading eyebrow="Get in touch" title="Let's start a conversation." description="Have a question before booking? Send a message using the form below."/><div className="mt-9 grid gap-10 md:grid-cols-[1fr_.8fr]"><div className="rounded-2xl border border-brand-line bg-white p-5 shadow-soft sm:p-8"><ContactForm/></div><div className="flex flex-col justify-center"><IllustrationPanel variant="welcome" className="mx-auto max-w-sm"/><p className="mt-5 text-center text-sm leading-6 text-brand-muted">Please do not use this contact form for emergencies or urgent mental-health support.</p></div></div></main><Footer/></>}
