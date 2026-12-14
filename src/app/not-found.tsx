import Link from "next/link";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";

export default function NotFound() {
  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto flex min-h-[55vh] max-w-[900px] flex-col items-start justify-center px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">
          404 · Page not found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
          This page isn’t here.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-brand-muted">
          The link may be outdated, or the address may have been entered
          incorrectly. You can return to the homepage or explore the services.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-[10px] bg-brand-navy px-5 py-3 text-sm font-semibold text-white"
          >
            Go to homepage
          </Link>
          <Link
            href="/services"
            className="rounded-[10px] border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-navy"
          >
            View services
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
