import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Onkar Lonkar | Friendly Listener",
  description:
    "Contact Onkar Lonkar with questions about friendly conversations, online listening requests, privacy, or scheduling. This channel is not for urgent support.",
  path: "/contact",
  image: "/images/onkar-botanical-portrait.webp",
});

export default function ContactPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Contact"
          title="Contact Onkar Lonkar"
          description={
            <>
              <p>
                Use this page to ask about the non-clinical listening service,
                a conversation request, scheduling, or privacy. Please do not
                include sensitive details or use the form for urgent support.
              </p>
              <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
                Read the{" "}
                <Link href="/services" className="text-primary underline">
                  service details
                </Link>{" "}
                or{" "}
                <Link href="/booking" className="text-primary underline">
                  how to request an online conversation
                </Link>{" "}
                before contacting Onkar.
              </p>
            </>
          }
        />

        <section className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md sm:p-gutter-xl lg:col-span-7">
              <div className="mb-gutter-lg flex items-center gap-gutter-md border-b border-outline-variant pb-gutter-lg">
                <Mail
                  aria-hidden="true"
                  size={26}
                  className="shrink-0 text-primary"
                />
                <div className="flex min-w-0 flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Send a Message
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Send a message directly to Onkar. You will see a confirmation
                    after it has been sent.
                  </p>
                </div>
              </div>
              <ContactForm />
            </div>

            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <figure className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
                <Image
                  src="/images/onkar-botanical-portrait.webp"
                  alt="Watercolor portrait of Onkar Lonkar in a botanical interior"
                  width={768}
                  height={768}
                  loading="eager"
                  className="aspect-square w-full object-cover object-center"
                />
              </figure>

              <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                <h3 className="font-title text-title-lg text-on-surface">
                  Direct Details
                </h3>
                <div className="flex items-start gap-gutter-md">
                  <Mail
                    aria-hidden="true"
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      Email
                    </span>
                    <a
                      href="mailto:onkarlonkar099@gmail.com"
                      className="font-body text-body-md text-primary hover:underline"
                    >
                      onkarlonkar099@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <MessageCircle
                    aria-hidden="true"
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      WhatsApp
                    </span>
                    <a
                      href="https://wa.me/919175983713"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-md text-primary hover:underline"
                    >
                      +91 91759 83713
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <Clock
                    aria-hidden="true"
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      Availability &amp; Response
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      Session availability and response timing are confirmed
                      individually.
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container p-gutter-lg">
                <ShieldCheck
                  aria-hidden="true"
                  size={22}
                  className="mt-0.5 shrink-0 text-secondary"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-surface">
                    Need urgent support?
                  </h3>
                  <p className="font-body text-body-sm text-pretty text-on-surface-variant">
                    This is a non-clinical listening service. For immediate help
                    in India, contact Tele-MANAS (14416) or dial 112. Read the{" "}
                    <Link href="/safety" className="text-primary underline">
                      Safety &amp; Disclaimer
                    </Link>
                    .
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
