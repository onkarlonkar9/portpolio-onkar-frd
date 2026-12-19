"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { MobileNavigation } from "./MobileNavigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "My Approach" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
] as const;

export function ResponsiveHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-gutter-lg px-gutter-lg md:px-page-margin">
        <Link
          href="/"
          className="flex flex-col rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="font-headline text-headline-md leading-none text-on-surface">
            Onkar Lonkar
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Friendly Listener
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-gutter-xl lg:flex"
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`pb-1 font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  active
                    ? "border-b-2 border-primary text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/booking"
          className="hidden items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:inline-flex"
        >
          Book a Conversation
          <ArrowRight aria-hidden="true" size={18} />
        </Link>

        <MobileNavigation links={links} />
      </div>
    </header>
  );
}
