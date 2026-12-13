"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PrimaryButton } from "./PrimaryButton";
type NavLink={href:string;label:string};
export function MobileNavigation({links}:{links:NavLink[]}) {
  const [open,setOpen]=useState(false);
  return <div className="md:hidden">
    <button type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} className="grid size-11 place-items-center rounded-lg border border-brand-line bg-white text-brand-navy">
      {open?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}
    </button>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-[72px] border-b border-brand-line bg-white px-5 py-5 shadow-soft">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-1">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 font-semibold text-brand-navy hover:bg-brand-pale">{l.label}</Link>)}<PrimaryButton href="/booking" className="mt-2" >Book a Conversation</PrimaryButton></div>
    </nav>}
  </div>;
}
