import Image from "next/image";
import {
  CalendarDays,
  CalendarOff,
  Info,
  ShieldCheck,
} from "lucide-react";
import { BookingForm } from "@/components/portfolio/BookingForm";
import {
  PageHero,
} from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Request an Online Listening Session | Onkar Lonkar",
  description:
    "Send Onkar Lonkar a request for a one-to-one voice or text conversation. Your preferred date and time are confirmed separately; a request is not a booking.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Book a Conversation"
          title="Let's have a conversation."
          description="Request a thoughtful, non-judgmental conversation. This service is currently available in India; every request is reviewed and confirmed manually."
        />

        <section
          id="booking-form"
          className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin"
        >
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md sm:p-gutter-xl lg:col-span-7">
              <div className="mb-gutter-lg flex items-center gap-gutter-md border-b border-outline-variant pb-gutter-lg">
                <CalendarDays
                  aria-hidden="true"
                  size={26}
                  className="shrink-0 text-primary"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Request Your Conversation
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Your first conversation is free. Later conversations are paid, with the fee agreed before confirmation. Duration is flexible and agreed with you in advance.
                  </p>
                </div>
              </div>
              <BookingForm />
            </div>

            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <figure className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
                <Image
                  src="/images/hero-listening-scene.webp"
                  alt="Calm sunlit conversation nook with two chairs and tea"
                  width={1376}
                  height={768}
                  loading="eager"
                  className="h-56 w-full object-cover"
                />
              </figure>

              <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                <Info
                  aria-hidden="true"
                  size={22}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-surface">
                    Availability Information
                  </h3>
                  <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                    The service is currently available in India only. The form collects your preferred date and time but does not show live availability. Onkar will manually confirm the time, flexible duration, and any applicable fee.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                <ShieldCheck
                  aria-hidden="true"
                  size={22}
                  className="mt-0.5 shrink-0 text-secondary"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-surface">
                    Your Privacy Matters
                  </h3>
                  <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                    Share only the contact and scheduling details needed for a
                    response. Read the{" "}
                    <a href="/privacy" className="text-primary underline">
                      Privacy Policy
                    </a>
                    {" "}before submitting.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                <CalendarOff
                  aria-hidden="true"
                  size={22}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-surface">
                    Cancellation Information
                  </h3>
                  <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                    If a conversation is confirmed and you need to reschedule,
                    contact Onkar as early as possible. Confirm any specific
                    cancellation or payment terms before agreeing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
