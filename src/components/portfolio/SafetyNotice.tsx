import Link from "next/link";
import { ShieldAlert } from "lucide-react";
export function SafetyNotice({compact=false}:{compact?:boolean}) {
 return <aside className="flex gap-3 rounded-xl border border-[#E9C77A] bg-[#FFF5DF] p-4 text-sm leading-6 text-[#685B40]" aria-label="Service safety boundaries"><ShieldAlert aria-hidden="true" className="mt-0.5 shrink-0 text-[#8A5A13]" size={20}/><div><strong className="text-[#684C13]">A clear boundary:</strong> This is a non-clinical friendly-listening service, not therapy, diagnosis, treatment or crisis support.{!compact&&<> If you need urgent help in India, call <a href="tel:112" className="font-bold underline">112</a>; Tele-MANAS is available at <a href="tel:14416" className="font-bold underline">14416</a>.</>} <Link href="/safety" className="font-bold text-[#684C13] underline">Safety &amp; Disclaimer</Link>.</div></aside>;
}
