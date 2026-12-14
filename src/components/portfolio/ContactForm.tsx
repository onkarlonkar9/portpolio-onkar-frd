"use client";
import { useState } from "react";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";
import { PrivacyNotice } from "./PrivacyNotice";
const schema=z.object({name:z.string().trim().min(2,"Enter your name."),email:z.string().trim().email("Enter a valid email address."),subject:z.string().trim().min(2,"Add a subject."),message:z.string().trim().min(10,"Please add a little more detail.").max(2000,"Keep your message under 2,000 characters.")});
type Values=z.infer<typeof schema>;
export function ContactForm({onSubmit}:{onSubmit?:(values:Values)=>Promise<void>}={}) {
 const [values,setValues]=useState<Values>({name:"",email:"",subject:"",message:""});const [errors,setErrors]=useState<Record<string,string>>({});const [state,setState]=useState<"idle"|"loading"|"success"|"error">("idle");
 const field="mt-1 w-full rounded-[10px] border border-brand-line bg-white px-3 py-3 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20";
 async function submit(e:React.FormEvent){e.preventDefault();const p=schema.safeParse(values);if(!p.success){const es:Record<string,string>={};p.error.issues.forEach(i=>es[String(i.path[0])]=i.message);setErrors(es);return;}setErrors({});if(!onSubmit){setState("error");return;}setState("loading");try{await onSubmit(p.data);setState("success");}catch{setState("error");}}
 if(state==="success")return <div role="status" className="rounded-2xl border border-brand-line bg-white p-7"><h3 className="font-display text-xl font-extrabold text-brand-navy">Message submitted</h3><p className="mt-2 text-sm text-brand-muted">The connected form handler reported success. This page does not independently verify delivery.</p></div>;
 return <form onSubmit={submit} noValidate className="space-y-4">{(["name","email","subject"] as const).map(k=><label key={k} className="block text-sm font-semibold capitalize text-brand-navy">{k==="name"?"Your name":k==="email"?"Email address":"Subject"}<input className={field} type={k==="email"?"email":"text"} autoComplete={k==="name"?"name":k==="email"?"email":"off"} value={values[k]} onChange={e=>setValues(v=>({...v,[k]:e.target.value}))} placeholder={k==="name"?"Your name":k==="email"?"you@example.com":"What would you like to discuss?"}/>{errors[k]&&<span role="alert" className="mt-1 block text-xs text-red-700">{errors[k]}</span>}</label>)}
 <label className="block text-sm font-semibold text-brand-navy">Message<textarea className={field} rows={5} maxLength={2000} value={values.message} onChange={e=>setValues(v=>({...v,message:e.target.value}))} placeholder="Ask a question; please do not include sensitive information." />{errors.message&&<span role="alert" className="mt-1 block text-xs text-red-700">{errors.message}</span>}</label>
 <PrivacyNotice/>{state==="error"&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{onSubmit?"Unable to submit. Please try again.":"Contact form is not connected yet. Connect a secure backend before publishing."}</p>}
 <button type="submit" disabled={state==="loading"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-navy px-5 font-semibold text-white hover:bg-[#203e60] disabled:opacity-60">{state==="loading"&&<LoaderCircle className="animate-spin" size={17}/>}{state==="loading"?"Sending…":"Send Message"}</button>
 </form>;
}
