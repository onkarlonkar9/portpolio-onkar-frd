import {
  PageHero,
  PrimaryLink,
  SecondaryLink,
} from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";

export default function NotFound() {
  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="404 · Page not found"
          title="This page isn't here."
          description="The link may be outdated, or the address may have been entered incorrectly. You can return to the homepage or explore the services."
        />
        <section className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin">
          <div className="flex flex-wrap gap-gutter-md">
            <PrimaryLink href="/">Go to homepage</PrimaryLink>
            <SecondaryLink href="/services">View services</SecondaryLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
