import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
export function ServiceCard({title,description,icon:Icon,href="/services"}:{title:string;description:string;icon:LucideIcon;href?:string}) {
 return <article className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-[0_4px_20px_rgba(20,43,69,.03)] transition hover:-translate-y-1 hover:shadow-soft">
  <div className="mb-5 grid size-11 place-items-center rounded-xl bg-brand-pale text-brand-blue"><Icon aria-hidden="true" size={21}/></div>
  <h3 className="font-display text-lg font-bold text-brand-navy">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{description}</p>
  <Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-navy">Learn more <ArrowUpRight aria-hidden="true" size={15}/></Link>
 </article>;
}
