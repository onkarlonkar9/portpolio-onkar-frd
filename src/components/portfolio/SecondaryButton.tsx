import Link from "next/link";
import { cn } from "@/lib/utils";
type Props = { children: React.ReactNode; href?: string; onClick?: () => void; type?: "button"|"submit"; className?: string };
const style = "inline-flex min-h-11 items-center justify-center rounded-[10px] border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";
export function SecondaryButton({ children, href, onClick, type="button", className }: Props) {
  return href ? <Link href={href} className={cn(style,className)}>{children}</Link> : <button type={type} onClick={onClick} className={cn(style,className)}>{children}</button>;
}
