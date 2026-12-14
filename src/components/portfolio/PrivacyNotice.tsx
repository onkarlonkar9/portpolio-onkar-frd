import Link from "next/link";
import { LockKeyhole } from "lucide-react";
export function PrivacyNotice({children="The privacy policy is being finalized. Please share only the contact and scheduling details needed for a response, and do not include sensitive or emergency information."}:{children?:React.ReactNode}) {
 return <aside className="flex gap-3 rounded-xl border border-brand-line bg-brand-pale p-4 text-sm leading-6 text-[#40566C]" aria-label="Privacy information"><LockKeyhole aria-hidden="true" className="mt-0.5 shrink-0 text-brand-blue" size={19}/><div>{children} <Link href="/privacy" className="font-bold text-brand-navy underline">Privacy Policy</Link>.</div></aside>;
}
