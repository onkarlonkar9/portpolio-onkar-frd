import { MessageCircle, Headphones, HeartHandshake, Users } from "lucide-react";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { ServiceCard } from "@/components/portfolio/ServiceCard";
import { SafetyNotice } from "@/components/portfolio/SafetyNotice";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Friendly Listening & Conversation Services | Onkar Lonkar",
  description:
    "Explore one-to-one friendly conversations, active listening, everyday non-clinical support, and meaningful human connection.",
  path: "/services",
});

export default function ServicesPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[1160px] px-5 py-14"><SectionHeading eyebrow="Ways to connect" title="Simple, thoughtful conversations." description="These are non-clinical friendly-listening formats. The exact format, duration, availability and any fee must be agreed before a session is confirmed."/><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ServiceCard title="Friendly Conversations" description="For people who would like someone to talk with about everyday life." icon={MessageCircle}/><ServiceCard title="Active Listening" description="Patient, attentive conversation without judgement or pressure." icon={Headphones}/><ServiceCard title="Everyday Emotional Support" description="A supportive space to talk through ordinary challenges and feelings." icon={HeartHandshake}/><ServiceCard title="Meaningful Human Connection" description="Positive conversation and a little more human connection." icon={Users}/></div><div className="mt-10"><SafetyNotice/></div></main><Footer/></>}
