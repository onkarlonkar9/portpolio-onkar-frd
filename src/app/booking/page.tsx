import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { BookingForm } from "@/components/portfolio/BookingForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Book an Online Friendly Conversation | Onkar Lonkar",
  description:
    "Request a one-to-one friendly listening conversation with Onkar Lonkar. Availability is confirmed separately; a request is not a booking.",
  path: "/booking",
});

export default function BookingPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[900px] px-5 py-14"><SectionHeading eyebrow="Start a conversation" title="Book a Conversation" description="Share your preferred details. A request is not a confirmed booking; availability must be checked and confirmed separately."/><div className="mt-9 rounded-2xl border border-brand-line bg-white p-5 shadow-soft sm:p-8"><BookingForm/></div></main><Footer/></>}
