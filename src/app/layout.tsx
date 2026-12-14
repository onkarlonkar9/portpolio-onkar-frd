import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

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
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
