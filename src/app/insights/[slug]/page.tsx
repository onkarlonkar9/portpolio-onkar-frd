import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/portfolio/Footer";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { insightArticles } from "@/lib/insights";
import { PERSON_ID, SITE_URL, WEBSITE_ID, createPageMetadata } from "@/lib/seo";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insightArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);

  if (!article) {
    return { title: "Article Not Found | Onkar Lonkar", robots: { index: false } };
  }

  return createPageMetadata({
    title: `${article.title} | Onkar Lonkar`,
    description: article.description,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const pageUrl = `${SITE_URL}/insights/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${article.title} | Onkar Lonkar`,
        description: article.description,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: article.title,
        description: article.description,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        author: { "@id": PERSON_ID, name: "Onkar Lonkar" },
        publisher: { "@id": PERSON_ID, name: "Onkar Lonkar" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${SITE_URL}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <ResponsiveHeader />
      <main className="mx-auto max-w-[900px] px-5 py-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/insights" className="underline">Insights</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>
        <article>
          <header className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">
              Listening &amp; conversation insights
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-brand-muted">
              {article.introduction}
            </p>
            <p className="mt-5 text-sm text-brand-muted">
              Written by{" "}
              <Link href="/about" className="font-semibold underline">
                Onkar Lonkar
              </Link>
              {" "}· Friendly Listener
            </p>
          </header>
          <div className="space-y-9 text-base leading-8 text-brand-ink">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-extrabold leading-tight text-brand-navy">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {paragraph.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
                        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                        return linkMatch ? (
                          <Link
                            key={`${linkMatch[2]}-${index}`}
                            href={linkMatch[2]}
                            className="font-semibold text-brand-blue underline"
                          >
                            {linkMatch[1]}
                          </Link>
                        ) : (
                          part
                        );
                      })}
                    </p>
                  ))}
                </div>
                {section.points && (
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    {section.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <aside className="mt-12 rounded-2xl border border-brand-line bg-white p-6">
            <h2 className="font-display text-xl font-extrabold text-brand-navy">
              A note about this service
            </h2>
            <p className="mt-2 leading-7 text-brand-muted">
              Onkar offers non-clinical friendly listening, not therapy,
              counselling, medical treatment, or crisis support. Read the{" "}
              <Link href="/safety" className="font-semibold text-brand-blue underline">
                service boundaries
              </Link>{" "}
              or{" "}
              <Link href="/services" className="font-semibold text-brand-blue underline">
                explore the services
              </Link>
              .
            </p>
          </aside>
        </article>
      </main>
      <Footer />
      <JsonLd data={structuredData} />
    </>
  );
}
