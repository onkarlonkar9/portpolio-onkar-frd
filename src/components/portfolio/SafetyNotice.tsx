import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function SafetyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className="flex gap-gutter-sm rounded-md border border-outline-variant bg-secondary-container p-gutter-md font-body text-body-sm text-on-secondary-container"
      aria-label="Service safety boundaries"
    >
      <ShieldAlert
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-secondary"
        size={20}
      />
      <div>
        <strong className="text-secondary">A clear boundary:</strong> This is a
        non-clinical friendly-listening service, not therapy, diagnosis,
        treatment or crisis support.
        {!compact && (
          <>
            {" "}If you need urgent help in India, call{" "}
            <a href="tel:112" className="font-bold underline">
              112
            </a>
            ; Tele-MANAS is available at{" "}
            <a href="tel:14416" className="font-bold underline">
              14416
            </a>
            .
          </>
        )}{" "}
        <Link href="/safety" className="font-bold text-secondary underline">
          Safety &amp; Disclaimer
        </Link>
        .
      </div>
    </aside>
  );
}
