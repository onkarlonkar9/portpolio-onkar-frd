import { MessageCircle, Headphones, HeartHandshake, Users } from "lucide-react";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ServiceCard } from "@/components/portfolio/ServiceCard";
import { SafetyNotice } from "@/components/portfolio/SafetyNotice";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Non-Clinical Friendly Listening Services | Onkar Lonkar",
  description:
    "Explore one-to-one friendly conversations, active listening, and everyday conversation support from Onkar Lonkar. Details are confirmed before a session.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[1160px] px-5 py-14">
        <SectionHeading
          as="h1"
          eyebrow="Ways to connect"
          title="Friendly listening and one-to-one conversations"
          description="These are non-clinical conversation formats for everyday thoughts and experiences. The booking form lets you suggest voice or text and a preferred time; Onkar confirms the details before any session."
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard title="Friendly Conversations" description="A relaxed, one-to-one online conversation for someone who would value company and a thoughtful listener. You choose the topic and what you want to share. It is not therapy or crisis support." icon={MessageCircle} href="/booking" />
          <ServiceCard title="Active Listening" description="A patient conversation focused on understanding what you mean, with room for pauses and clarifying questions. It does not include diagnosis, treatment, or guaranteed advice." icon={Headphones} href="/booking" />
          <ServiceCard title="Everyday Conversation Support" description="A non-clinical space to talk through ordinary thoughts, changes, or challenges. It may suit someone who wants a respectful conversation, not professional mental-health care." icon={HeartHandshake} href="/booking" />
          <ServiceCard title="Meaningful Conversations" description="A chance to explore an everyday topic through a positive, considerate conversation. It is not dating, counselling, or a promise to resolve a concern." icon={Users} href="/booking" />
        </div>
        <section className="mt-10 rounded-2xl border border-brand-line bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold text-brand-navy">
            What happens when you request a conversation?
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-brand-muted">
            Send your preferred date, time, conversation type, and voice or text
            preference. A request is not a confirmed booking; Onkar will follow
            up to confirm availability and any session details. No fixed duration
            or fee is stated here, so confirm those details before agreeing to a
            session.
          </p>
          <a href="/booking" className="mt-4 inline-block font-semibold text-brand-blue underline">
            Request a one-to-one friendly conversation
          </a>
        </section>
        <div className="mt-10"><SafetyNotice /></div>
      </main>
      <Footer />
    </>
  );
}
