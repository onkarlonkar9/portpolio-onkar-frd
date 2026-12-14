import { cn } from "@/lib/utils";
type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-brand-blue">
          {eyebrow}
        </p>
      )}
      <Heading className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl">
        {title}
      </Heading>
      {description && <p className="mt-4 text-base leading-7 text-brand-muted">{description}</p>}
    </div>
  );
}
