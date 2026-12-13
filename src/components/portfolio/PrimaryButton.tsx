import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
type Props = { children: React.ReactNode; href?: string; onClick?: () => void; type?: "button"|"submit"; disabled?: boolean; showArrow?: boolean; className?: string };
const style = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203e60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:pointer-events-none disabled:opacity-50";
export function PrimaryButton({ children, href, onClick, type="button", disabled, showArrow=false, className }: Props) {
  const content = <>{children}{showArrow && <ArrowRight aria-hidden="true" size={16}/>}</>;
  if (href) return <Link href={href} className={cn(style,className)}>{content}</Link>;
  return <button className={cn(style,className)} disabled={disabled} onClick={onClick} type={type}>{content}</button>;
}
