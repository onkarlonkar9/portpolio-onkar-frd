import Link from "next/link";
import { LockKeyhole } from "lucide-react";

export function PrivacyNotice({
  children = "The privacy policy is being finalized. Please share only the contact and scheduling details needed for a response, and do not include sensitive or emergency information.",
}: {
  children?: React.ReactNode;
}) {
  return (
    <aside
      className="flex gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface-variant"
      aria-label="Privacy information"
    >
      <LockKeyhole
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-primary"
        size={19}
      />
      <div>
        {children}{" "}
        <Link href="/privacy" className="font-label text-primary underline">
          Privacy Policy
        </Link>
        .
      </div>
    </aside>
  );
}
