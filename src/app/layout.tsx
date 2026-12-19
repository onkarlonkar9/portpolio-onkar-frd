import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { SITE_URL } from "@/lib/seo";
import { CookieConsent } from "@/components/portfolio/CookieConsent";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Onkar Lonkar | Friendly Listener",
  description:
    "Meet Onkar Lonkar, a Friendly Listener offering thoughtful conversations and non-clinical active listening.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Onkar Lonkar | Friendly Listener",
    title: "Onkar Lonkar | Friendly Listener",
    description:
      "Thoughtful online conversations and non-clinical active listening for everyday moments.",
    images: ["/images/hero-listening-scene.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Onkar Lonkar | Friendly Listener",
    description:
      "Thoughtful online conversations and non-clinical active listening for everyday moments.",
    images: ["/images/hero-listening-scene.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} antialiased`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MW453GDF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script
          id="gtm-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });
            `,
          }}
        />
        <Script
          id="gtm"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MW453GDF"
          strategy="afterInteractive"
        />
        <CookieConsent />
        {children}
      </body>
    </html>
  );
}
