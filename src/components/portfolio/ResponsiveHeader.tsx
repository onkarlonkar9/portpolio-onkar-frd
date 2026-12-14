import Link from "next/link";
import { MobileNavigation } from "./MobileNavigation";
import { PrimaryButton } from "./PrimaryButton";
const links = [{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/approach",label:"My Approach"},{href:"/insights",label:"Insights"},{href:"/contact",label:"Contact"}];
export function ResponsiveHeader() {
  return <header className="sticky top-0 z-40 border-b border-brand-line bg-brand-cream/95 backdrop-blur">
    <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between px-5">
      <Link href="/" className="font-display text-lg font-extrabold tracking-tight text-brand-navy">Onkar Lonkar<span className="mt-0.5 block font-sans text-[10px] font-semibold uppercase tracking-[.18em] text-brand-muted">Friendly Listener</span></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">{links.map(l=><Link key={l.href} href={l.href} className="text-sm font-semibold text-brand-ink hover:text-brand-blue">{l.label}</Link>)}<PrimaryButton href="/booking">Book a Conversation</PrimaryButton></nav>
      <MobileNavigation links={links}/>
    </div>
  </header>;
}
