import Link from "next/link";
import { Link2, MessageCircle } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["My Approach", "/approach"],
  ["Booking", "/booking"],
  ["Contact", "/contact"],
  ["Insights", "/insights"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Safety", "/safety"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface py-gutter-xl">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-gutter-lg px-gutter-lg md:flex-row md:items-center md:px-page-margin">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-headline text-headline-md text-on-surface">
            Onkar Lonkar
          </span>
          <span className="text-outline-variant" aria-hidden="true">
            |
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Friendly Listener
          </span>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-gutter-lg"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="font-body text-body-sm text-on-surface-variant transition-colors duration-state-change hover:text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="https://wa.me/919175983713"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Onkar on WhatsApp"
            title="Chat with Onkar on WhatsApp"
            className="inline-flex size-9 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-state-change hover:border-primary hover:text-primary"
          >
            <MessageCircle aria-hidden="true" size={18} />
          </a>
          <Link
            href="/"
            aria-label="Visit the homepage"
            className="inline-flex size-9 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-state-change hover:border-primary hover:text-primary"
          >
            <Link2 aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
