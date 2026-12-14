import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { Footer } from "@/components/portfolio/Footer";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { IllustrationPanel } from "@/components/portfolio/IllustrationPanel";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Privacy Policy | Onkar Lonkar Friendly Listening",
    description:
      "Review the current privacy policy draft for information submitted through Onkar Lonkar's contact and booking forms.",
    path: "/privacy",
    image: "/images/safety-trust-shield.webp",
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage(){return <><ResponsiveHeader/><main className="mx-auto max-w-[900px] px-5 py-14"><div className="grid items-center gap-6 sm:grid-cols-[1fr_220px]"><SectionHeading eyebrow="Privacy & transparency" title="Privacy Policy" description="Draft policy template. The highlighted decisions must be completed and legally reviewed before publication."/><IllustrationPanel variant="privacy" className="mx-auto max-w-[210px]"/></div><div className="mt-8 rounded-xl border border-[#E9C77A] bg-[#FFF5DF] p-4 text-sm text-[#685B40]">Draft placeholder: specify actual information collected, purposes, tools/providers, access, retention, deletion and contact details. Do not publish unverified practices.</div><nav className="mt-8 rounded-xl border border-brand-line bg-white p-5"><h2 className="font-display font-bold text-brand-navy">On this page</h2><ul className="mt-3 grid gap-2 text-sm text-brand-blue sm:grid-cols-2">{["Information collected","Purpose of collection","Storage and access","Communication privacy","Retention","Your rights and deletion","Consent","Privacy contact"].map((x,i)=><li key={x}><a className="underline" href={`#privacy-${i}`}>{x}</a></li>)}</ul></nav><article className="mt-8 space-y-7 text-sm leading-7 text-brand-muted">{["Information collected","Purpose of collection","Storage and access","Communication privacy","Retention","Your rights and deletion","Consent","Privacy contact"].map((x,i)=><section id={`privacy-${i}`} key={x}><h2 className="font-display text-xl font-extrabold text-brand-navy">{i+1}. {x}</h2><p><strong className="text-[#775415]">[OWNER TO COMPLETE]</strong> Add the verified policy for this section. Do not claim security controls, deletion timelines or confidentiality guarantees unless they are implemented and confirmed.</p></section>)}</article></main><Footer/></>}
