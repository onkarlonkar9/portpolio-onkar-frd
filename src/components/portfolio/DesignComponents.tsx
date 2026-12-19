import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PrimaryLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function PrimaryLink({
  href,
  children,
  className = "",
}: PrimaryLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" size={18} />
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  className = "",
}: PrimaryLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" size={18} />
    </Link>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageClass?: string;
  textSpan?: string;
  imageSpan?: string;
  preload?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt = "",
  imageWidth = 1200,
  imageHeight = 896,
  imageClass = "h-[320px] md:h-[380px]",
  textSpan = "md:col-span-6",
  imageSpan = "md:col-span-6",
  preload = false,
}: PageHeroProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-gutter-lg py-section-lg md:px-page-margin">
      <div
        className={`grid grid-cols-1 items-center gap-gutter-xl ${imageSrc ? "md:grid-cols-12" : ""}`}
      >
        <div
          className={`flex flex-col gap-gutter-lg ${imageSrc ? textSpan : "max-w-2xl"}`}
        >
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {eyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
            {title}
          </h1>
          <div className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
            {description}
          </div>
        </div>

        {imageSrc && (
          <div className={imageSpan}>
            <figure className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                preload={preload}
                loading={preload ? "eager" : "lazy"}
                fetchPriority={preload ? "high" : "auto"}
                className={`w-full object-cover ${imageClass}`}
              />
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}

type DesignCTAProps = {
  title: string;
  description: React.ReactNode;
  href: string;
  label: string;
};

export function DesignCTA({
  title,
  description,
  href,
  label,
}: DesignCTAProps) {
  return (
    <section className="bg-primary py-section-lg text-on-primary">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-gutter-xl px-gutter-lg md:flex-row md:items-center md:px-page-margin">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile text-balance text-on-primary md:text-headline-lg">
            {title}
          </h2>
          <div className="font-body text-body-lg text-pretty text-on-primary-container">
            {description}
          </div>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center justify-center gap-gutter-sm rounded-md bg-surface px-gutter-xl py-3.5 font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
        >
          {label}
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  );
}
