"use client";
import { useState } from "react";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";
import { PrivacyNotice } from "./PrivacyNotice";
import { SafetyNotice } from "./SafetyNotice";
const schema=z.object({name:z.string().trim().min(2,"Please enter at least 2 characters."),email:z.string().trim().email("Enter a valid email address."),kind:z.string().min(1,"Choose a conversation type."),date:z.string().min(1,"Choose a preferred date."),time:z.string().min(1,"Choose a preferred time."),format:z.enum(["Text","Voice"]),message:z.string().max(1000,"Keep your message under 1,000 characters."),consent:z.boolean().refine(value=>value,"Please confirm the consent statement.")});
type Values=z.infer<typeof schema>;
type Props={onSubmit?:(values:Values)=>Promise<void>;};
export function BookingForm({onSubmit}:Props) {
 const [values,setValues]=useState<Values>({name:"",email:"",kind:"",date:"",time:"",format:"Text",message:"",consent:false});
 const [errors,setErrors]=useState<Record<string,string>>({}); const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle");
 const change=(key:keyof Values,value:string|boolean)=>setValues(v=>({...v,[key]:value} as Values));
 async function submit(e:React.FormEvent){e.preventDefault();const parsed=schema.safeParse(values);if(!parsed.success){const next:Record<string,string>={};parsed.error.issues.forEach(i=>{const k=String(i.path[0]);if(!next[k])next[k]=i.message;});setErrors(next);return;}setErrors({});if(!onSubmit){setStatus("error");return;}setStatus("loading");try{await onSubmit(parsed.data);setStatus("success");}catch{setStatus("error");}}
 const field="mt-1 w-full rounded-[10px] border border-brand-line bg-white px-3 py-3 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20";
 const error=(k:string)=><p className="mt-1 text-xs font-medium text-red-700" role="alert">{errors[k]}</p>;
 if(status==="success")return <div role="status" className="rounded-2xl border border-brand-line bg-white p-7 text-center"><div className="mx-auto grid size-12 place-items-center rounded-full bg-[#EDF6F1] text-[#2F7657]">✓</div><h3 className="mt-4 font-display text-xl font-extrabold text-brand-navy">Request received</h3><p className="mt-2 text-sm text-brand-muted">Your connected booking handler reported success. A booking is confirmed only if your backend explicitly confirms it.</p></div>;
 return <form onSubmit={submit} noValidate className="space-y-5">
  <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-brand-navy">Preferred name<input className={field} autoComplete="name" value={values.name} onChange={e=>change("name",e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?"name-error":undefined} placeholder="Your name"/>{errors.name&&error("name")}</label>
  <label className="text-sm font-semibold text-brand-navy">Email address<input className={field} type="email" autoComplete="email" value={values.email} onChange={e=>change("email",e.target.value)} placeholder="you@example.com" aria-invalid={!!errors.email}/>{error("email")}</label></div>
  <label className="block text-sm font-semibold text-brand-navy">Conversation type<select className={field} value={values.kind} onChange={e=>change("kind",e.target.value)}><option value="">Select an option</option><option>Friendly conversation</option><option>Active listening</option><option>Everyday support</option><option>Meaningful connection</option></select>{error("kind")}</label>
  <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-brand-navy">Preferred date<input className={field} type="date" min={new Date().toISOString().slice(0,10)} value={values.date} onChange={e=>change("date",e.target.value)}/>{error("date")}</label><label className="text-sm font-semibold text-brand-navy">Preferred time<input className={field} type="time" value={values.time} onChange={e=>change("time",e.target.value)}/>{error("time")}</label></div>
  <fieldset><legend className="text-sm font-semibold text-brand-navy">Conversation format</legend><div className="mt-2 flex gap-5 text-sm"><label className="flex items-center gap-2"><input type="radio" name="format" checked={values.format==="Text"} onChange={()=>change("format","Text")}/>Text</label><label className="flex items-center gap-2"><input type="radio" name="format" checked={values.format==="Voice"} onChange={()=>change("format","Voice")}/>Voice</label></div></fieldset>
  <label className="block text-sm font-semibold text-brand-navy">Optional scheduling note<textarea className={field} rows={4} maxLength={1000} value={values.message} onChange={e=>change("message",e.target.value)} placeholder="Add only details needed to coordinate your request. Do not include sensitive information."/></label>
  <label className="flex items-start gap-3 text-sm leading-6 text-brand-muted"><input className="mt-1 size-4 shrink-0 accent-[#142B45]" type="checkbox" checked={!!values.consent} onChange={e=>change("consent",e.target.checked)}/><span>I consent to these contact and scheduling details being sent by email when delivery is configured. I understand this service is non-clinical, not therapy or emergency support.</span></label>{error("consent")}
  <PrivacyNotice/><SafetyNotice compact/>
  {status==="error"&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{onSubmit?"Something went wrong. Please try again.":"Booking is not connected yet. Please connect a secure backend before accepting requests."}</p>}
  <button type="submit" disabled={status==="loading"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-navy px-5 font-semibold text-white hover:bg-[#203e60] disabled:opacity-60">{status==="loading"&&<LoaderCircle className="animate-spin" size={17}/>}{status==="loading"?"Submitting…":"Request a Conversation"}</button>
  <p className="text-xs leading-5 text-brand-muted">Submitting a request does not guarantee availability or confirm a booking. Availability must be confirmed separately.</p>
 </form>;
}
