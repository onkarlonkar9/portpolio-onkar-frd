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
  title: "Onkar Lonkar | Friendly Listener for Online Conversations",
  description:
    "Meet Onkar Lonkar, a Friendly Listener offering one-to-one online conversations and non-clinical active listening for everyday thoughts and experiences.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <ResponsiveHeader />
      <main>
        <section className="mx-auto grid max-w-[1160px] items-center gap-8 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">
              One-to-one friendly conversations
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-navy sm:text-6xl">
              Friendly conversations and active listening with Onkar Lonkar
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-brand-muted">
              I&apos;m Onkar Lonkar, a Friendly Listener. I offer non-clinical online
              conversations for everyday thoughts and experiences, not therapy,
              counselling, or medical care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/booking" className="rounded-[10px] bg-brand-navy px-5 py-3 text-sm font-semibold text-white">
                Request a Conversation
              </a>
              <a href="/about" className="rounded-[10px] border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-navy">
                About Onkar
              </a>
            </div>
          </div>
          <IllustrationPanel variant="conversation" className="mx-auto max-w-md" />
        </section>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1160px] px-5">
            <SectionHeading
              eyebrow="How I can listen"
              title="A conversation, at your pace."
              description="One-to-one friendly conversations and active listening for people who want space to talk about everyday life."
            />
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ServiceCard title="Friendly Conversations" description="A space to talk about everyday thoughts and experiences." icon={MessageCircle} />
              <ServiceCard title="Active Listening" description="Patient attention without judgement or pressure." icon={Headphones} />
              <ServiceCard title="Everyday Conversation Support" description="Talk through ordinary challenges and perspectives; this is not clinical care." icon={HeartHandshake} />
              <ServiceCard title="Meaningful Conversations" description="Make room for thoughtful conversation and human connection." icon={Users} />
            </div>
            <a href="/services" className="mt-7 inline-block font-semibold text-brand-blue underline">
              Explore the friendly listening services
            </a>
          </div>
        </section>
        <section className="mx-auto max-w-[1160px] px-5 py-16">
          <SectionHeading
            eyebrow="How it works"
            title="A clear request, confirmed separately"
            description="The booking form collects a preferred date, time, conversation type, and voice or text format. Onkar follows up to confirm availability before a session."
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            <li className="rounded-2xl border border-brand-line bg-white p-5">
              <h3 className="font-display text-lg font-bold text-brand-navy">1. Send a request</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">Choose a conversation type and suggest a time that may work for you.</p>
            </li>
            <li className="rounded-2xl border border-brand-line bg-white p-5">
              <h3 className="font-display text-lg font-bold text-brand-navy">2. Wait for confirmation</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">A form submission is not a confirmed booking; availability is checked separately.</p>
            </li>
            <li className="rounded-2xl border border-brand-line bg-white p-5">
              <h3 className="font-display text-lg font-bold text-brand-navy">3. Talk at your pace</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">If confirmed, choose what to discuss in a non-clinical conversation.</p>
            </li>
          </ol>
        </section>
        <section className="mx-auto max-w-[1160px] px-5 py-16">
          <SectionHeading eyebrow="What matters" title="Listen. Understand. Respect." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ValueCard title="Empathy" description="Make space for your perspective." icon={HeartHandshake} />
            <ValueCard title="Respect" description="Your experiences and choices matter." icon={Users} />
            <ValueCard title="Patience" description="No need to rush your words." icon={Headphones} />
            <ValueCard title="Trust" description="Clear expectations and honest boundaries." icon={MessageCircle} />
          </div>
          <div className="mt-10"><SafetyNotice /></div>
          <div className="mt-10">
            <CTASection
              title="A conversation can start with a simple hello."
              description="Read how a request works and what a non-clinical listening conversation can and cannot provide."
              primaryHref="/booking"
              secondaryHref="/services"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
