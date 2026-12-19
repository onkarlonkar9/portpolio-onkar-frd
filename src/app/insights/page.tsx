import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { insightArticles } from "@/lib/insights";
import { createPageMetadata, SITE_URL, WEBSITE_ID } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Listening & Conversation Insights | Onkar Lonkar",
  description:
    "Practical, non-clinical articles about active listening, friendly conversations, and choosing the right kind of support.",
  path: "/insights",
});

export default function InsightsPage() {
  const pageUrl = `${SITE_URL}/insights`;

  return (
    <>
      <ResponsiveHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Notes on listening"
          title="Listening & conversation insights"
          description="Clear, practical reading about active listening and everyday conversations. These articles are educational and do not replace mental-health care."
        />

        <section
          aria-label="Articles"
          className="mx-auto max-w-[1200px] px-gutter-lg pb-section-lg md:px-page-margin"
        >
          <div className="grid gap-gutter-lg md:grid-cols-2">
            {insightArticles.map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl"
              >
                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-primary hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-gutter-md font-body text-body-md text-on-surface-variant">
                    {article.description}
                  </p>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-gutter-xs self-start font-label text-label-lg text-primary hover:underline"
                >
                  Read article
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "Listening & Conversation Insights | Onkar Lonkar",
          description:
            "Practical, non-clinical articles about active listening, friendly conversations, and choosing the right kind of support.",
          isPartOf: { "@id": WEBSITE_ID },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Insights", item: pageUrl },
            ],
          },
        }}
      />
    </>
  );
}
