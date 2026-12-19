"use client";

import { useEffect, useState } from "react";

type ConsentChoice = "accepted" | "rejected";

const storageKey = "onkar-cookie-consent";

function updateConsent(choice: ConsentChoice) {
  const granted = choice === "accepted";
  const dataLayerWindow = window as Window & { dataLayer?: unknown[] };
  dataLayerWindow.dataLayer ??= [];
  dataLayerWindow.dataLayer.push([
    "consent",
    "update",
    {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
    },
  ]);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored === "accepted" || stored === "rejected") {
        updateConsent(stored);
        return;
      }
    } catch {
      // Storage may be unavailable in privacy-focused browsers.
    }

    const timer = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(choice: ConsentChoice) {
    window.localStorage.setItem(storageKey, choice);
    updateConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-soft"
    >
      <p className="font-body text-body-sm text-on-surface-variant">
        This site uses Google Tag Manager to measure site use and may load
        analytics or advertising tags. Choose whether to allow those tags.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-md bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary hover:bg-primary-container"
        >
          Allow analytics
        </button>
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-sm font-label text-label-lg text-on-surface hover:border-primary hover:text-primary"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}
