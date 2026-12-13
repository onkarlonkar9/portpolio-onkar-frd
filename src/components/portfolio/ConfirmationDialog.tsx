"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { CheckCircle2, X } from "lucide-react";
import { PrimaryButton } from "./PrimaryButton";
export function ConfirmationDialog({open,onOpenChange,title="Are you sure?",description,confirmLabel="Confirm",cancelLabel="Go back",onConfirm}:{open:boolean;onOpenChange:(open:boolean)=>void;title?:string;description:string;confirmLabel?:string;cancelLabel?:string;onConfirm:()=>void}) {
 return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Portal>
  <Dialog.Overlay className="fixed inset-0 z-50 bg-[#10243A]/55 backdrop-blur-[2px]"/>
  <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-brand-line bg-white p-6 shadow-2xl focus:outline-none" aria-describedby="confirmation-description">
   <div className="mb-4 flex items-start justify-between"><div className="grid size-11 place-items-center rounded-full bg-brand-pale text-brand-blue"><CheckCircle2 aria-hidden="true"/></div><Dialog.Close aria-label="Close dialog" className="rounded-lg p-2 text-brand-muted hover:bg-brand-pale"><X size={18}/></Dialog.Close></div>
   <Dialog.Title className="font-display text-xl font-extrabold text-brand-navy">{title}</Dialog.Title><Dialog.Description id="confirmation-description" className="mt-2 text-sm leading-6 text-brand-muted">{description}</Dialog.Description>
   <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row"><button type="button" onClick={()=>onOpenChange(false)} className="min-h-11 rounded-[10px] border border-brand-line px-4 text-sm font-semibold text-brand-navy hover:bg-brand-pale">{cancelLabel}</button><PrimaryButton onClick={()=>{onConfirm();onOpenChange(false);}}>{confirmLabel}</PrimaryButton></div>
  </Dialog.Content>
 </Dialog.Portal></Dialog.Root>;
}
