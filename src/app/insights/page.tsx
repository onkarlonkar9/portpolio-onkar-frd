import Link from "next/link";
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
      <main className="mx-auto max-w-[1080px] px-5 py-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-brand-muted">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Insights</li>
          </ol>
        </nav>
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">
            Notes on listening
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
            Listening &amp; conversation insights
          </h1>
          <p className="mt-5 text-lg leading-8 text-brand-muted">
            Clear, practical reading about active listening and everyday
            conversations. These articles are educational and do not replace
            mental-health care.
          </p>
        </header>
        <section aria-label="Articles" className="mt-10 grid gap-5 md:grid-cols-2">
          {insightArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl border border-brand-line bg-white p-6 shadow-soft"
            >
              <h2 className="font-display text-2xl font-extrabold text-brand-navy">
                <Link
                  href={`/insights/${article.slug}`}
                  className="hover:text-brand-blue hover:underline"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 leading-7 text-brand-muted">
                {article.description}
              </p>
              <Link
                href={`/insights/${article.slug}`}
                className="mt-4 inline-block font-semibold text-brand-blue underline"
              >
                Read article
              </Link>
            </article>
          ))}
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
