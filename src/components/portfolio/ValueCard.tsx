import type { LucideIcon } from "lucide-react";
export function ValueCard({title,description,icon:Icon}:{title:string;description:string;icon:LucideIcon}) {
 return <article className="rounded-xl border border-brand-line bg-white p-5"><Icon aria-hidden="true" className="mb-4 text-brand-blue" size={22}/><h3 className="font-display font-bold text-brand-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p></article>;
}
