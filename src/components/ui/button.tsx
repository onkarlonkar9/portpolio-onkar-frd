import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50", {
  variants: { variant: { primary: "bg-brand-navy text-white hover:bg-[#203e60] focus-visible:outline-brand-blue", secondary: "border border-brand-line bg-white text-brand-navy hover:bg-brand-pale focus-visible:outline-brand-blue", quiet: "text-brand-navy hover:bg-brand-pale" }, size: { default: "", sm: "min-h-9 px-3 text-xs", lg: "min-h-12 px-6 text-base" } },
  defaultVariants: { variant: "primary", size: "default" }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />);
Button.displayName = "Button";
