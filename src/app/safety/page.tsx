import {
  Ban,
  Phone,
  CheckCircle,
  Info,
  Lock,
  Stethoscope,
  TriangleAlert,
  User,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Safety & Service Boundaries | Onkar Lonkar",
  description:
    "Understand the non-clinical scope of Onkar Lonkar's friendly-listening service and where to find urgent support in India.",
  path: "/safety",
  image: "/images/safety-trust-shield.webp",
});

const safetyCards = [
  {
    number: "01",
    title: "What Friendly Listening Means",
    body:
      "Friendly listening means offering a safe, non-judgmental space to talk, share your thoughts and feelings, and feel heard — with empathy and respect.",
    points: undefined,
    icon: Users,
    iconClass: "text-primary",
  },
  {
    number: "02",
    title: "What This Service Can Provide",
    points: [
      "A supportive and empathetic listening space.",
      "A safe space to share your thoughts.",
      "Helpful general perspective.",
    ],
    body: undefined,
    icon: CheckCircle,
    iconClass: "text-primary",
  },
  {
    number: "03",
    title: "What This Service Cannot Provide",
    points: [
      "This is not therapy, medical advice, or clinical care.",
      "We cannot diagnose, treat, or prescribe anything.",
      "We cannot solve all problems or give professional mental-health treatment.",
    ],
    body: undefined,
    icon: Ban,
    iconClass: "text-secondary",
  },
  {
    number: "04",
    title: "Confidentiality and Its Limitations",
    body:
      "We respect your privacy. However, confidentiality may be limited if there is a risk of harm to yourself or others, or as required by law.",
    points: undefined,
    icon: Lock,
    iconClass: "text-primary",
  },
  {
    number: "05",
    title: "Personal Boundaries",
    body:
      "You are always in control. You can choose what to share, end a conversation anytime, and set your boundaries.",
    points: undefined,
    icon: User,
    iconClass: "text-primary",
  },
  {
    number: "06",
    title: "Reporting Uncomfortable Interactions",
    body:
      "If you feel uncomfortable, unsafe, or experience inappropriate behaviour, please let us know immediately. We take such concerns seriously.",
    points: undefined,
    icon: TriangleAlert,
    iconClass: "text-secondary",
  },
  {
    number: "07",
    title: "When Professional Support May Be Appropriate",
    body:
      "If you are experiencing persistent sadness, anxiety, or thoughts of self-harm, or need clinical help, please seek support from a qualified mental-health professional.",
    points: undefined,
    icon: Stethoscope,
    iconClass: "text-primary",
  },
] as const;

export default function SafetyPage() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Transparency • Trust • Responsible Care"
          title="Safety & Disclaimer"
          description="Your safety, well-being, and trust matter. Please read this important information about what to expect and the boundaries of this service."
          imageSrc="/images/safety-trust-shield.webp"
          imageAlt="Minimal editorial illustration of a protective emblem with an olive branch"
          imageWidth={1200}
          imageHeight={896}
          imageClass="h-[280px]"
          textSpan="md:col-span-7"
          imageSpan="md:col-span-5"
          preload
        />

        <section className="border-y border-outline-variant bg-surface-container-low py-section-lg">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-gutter-lg px-gutter-lg md:grid-cols-2 md:px-page-margin">
            {safetyCards.map(
              ({ number, title, body, points, icon: Icon, iconClass }) => (
                <article
                  key={number}
                  className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm tabular-nums text-primary">
                      {number}
                    </span>
                    <Icon aria-hidden="true" size={22} className={iconClass} />
                  </div>
                  <h2 className="font-title text-title-lg text-on-surface">
                    {number}. {title}
                  </h2>
                  {body && (
                    <p className="font-body text-body-md text-pretty text-on-surface-variant">
                      {body}
                    </p>
                  )}
                  {points && (
                    <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant">
                      {points.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ),
            )}

            <article className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm tabular-nums text-secondary">
                  08
                </span>
                <Phone aria-hidden="true" size={22} className="text-secondary" />
              </div>
              <h2 className="font-title text-title-lg text-on-surface">
                8. Emergency Support Information
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                In India, you can reach out to:
              </p>
              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md text-center">
                  <span className="block font-body text-body-sm text-on-surface-variant">
                    Tele-MANAS
                  </span>
                  <span className="block font-headline text-headline-md tabular-nums text-secondary">
                    14416
                  </span>
                  <span className="block font-body text-body-sm text-on-surface-variant">
                    Mental Health Support
                  </span>
                </div>
                <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md text-center">
                  <span className="block font-body text-body-sm text-on-surface-variant">
                    Emergency Services
                  </span>
                  <span className="block font-headline text-headline-md tabular-nums text-secondary">
                    112
                  </span>
                  <span className="block font-body text-body-sm text-on-surface-variant">
                    Police / Emergency
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                If you are in immediate danger or feel unsafe, please contact
                local emergency services or a trusted person right away.
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto flex max-w-[1200px] flex-col gap-gutter-md px-gutter-lg py-section-lg md:px-page-margin">
          <div className="flex items-start gap-gutter-md rounded-md border border-outline-variant bg-surface-container p-gutter-lg">
            <Info
              aria-hidden="true"
              size={22}
              className="mt-0.5 shrink-0 text-primary"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">
                Important Note
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                This is a non-clinical friendly-listening service, not a
                substitute for mental-health professionals. If you are in crisis
                or need professional help, please reach out to qualified resources.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-gutter-md rounded-md bg-primary p-gutter-lg text-on-primary md:flex-row md:items-center">
            <div className="flex items-start gap-gutter-md">
              <ShieldCheck
                aria-hidden="true"
                size={22}
                className="mt-0.5 shrink-0 text-on-primary-container"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-primary">
                  Our Commitment
                </h3>
                <p className="font-body text-body-md text-on-primary-container">
                  We are committed to providing a respectful, supportive, and
                  safe space. Thank you for trusting us.
                </p>
              </div>
            </div>
            <span className="shrink-0 font-label text-label-lg text-on-primary">
              — You are not alone.
            </span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
