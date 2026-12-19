import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  DesignCTA,
  PageHero,
} from "@/components/portfolio/DesignComponents";
import { Footer } from "@/components/portfolio/Footer";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { ResponsiveHeader } from "@/components/portfolio/ResponsiveHeader";
import { insightArticles } from "@/lib/insights";
import {
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
  createPageMetadata,
} from "@/lib/seo";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const relatedArticleSlugs: Record<string, string[]> = {
  "what-is-active-listening": [
    "how-to-become-a-better-listener",
    "importance-of-non-judgmental-conversations",
  ],
  "why-talking-can-help": [
    "why-people-sometimes-need-someone-to-listen",
    "what-happens-in-a-friendly-listening-session",
  ],
  "what-happens-in-a-friendly-listening-session": [
    "non-clinical-listening-service",
    "how-to-find-someone-to-talk-to-online",
  ],
  "how-to-find-someone-to-talk-to-online": [
    "non-clinical-listening-service",
    "what-happens-in-a-friendly-listening-session",
  ],
  "importance-of-non-judgmental-conversations": [
    "what-is-active-listening",
    "how-to-become-a-better-listener",
  ],
  "active-listening-vs-everyday-conversation": [
    "what-is-active-listening",
    "how-to-become-a-better-listener",
  ],
  "how-to-become-a-better-listener": [
    "what-is-active-listening",
    "importance-of-non-judgmental-conversations",
  ],
  "why-people-sometimes-need-someone-to-listen": [
    "why-talking-can-help",
    "what-happens-in-a-friendly-listening-session",
  ],
  "how-to-start-a-meaningful-conversation": [
    "how-to-become-a-better-listener",
    "what-is-active-listening",
  ],
  "non-clinical-listening-service": [
    "what-happens-in-a-friendly-listening-session",
    "how-to-find-someone-to-talk-to-online",
  ],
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
    return {
      title: "Article Not Found | Onkar Lonkar",
      robots: { index: false },
    };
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

  const relatedArticles = (relatedArticleSlugs[article.slug] ?? []).flatMap(
    (relatedSlug) => {
      const relatedArticle = insightArticles.find(
        (item) => item.slug === relatedSlug,
      );
      return relatedArticle ? [relatedArticle] : [];
    },
  );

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
      <main className="flex-1">
        <PageHero
          eyebrow="Listening & conversation insights"
          title={article.title}
          description={
            <>
              <p>{article.introduction}</p>
              <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
                Written by{" "}
                <Link href="/about" className="font-label text-primary underline">
                  Onkar Lonkar
                </Link>{" "}
                · Friendly Listener
              </p>
            </>
          }
        />

        <article className="mx-auto max-w-[900px] px-gutter-lg pb-section-lg md:px-page-margin">
          <nav aria-label="Breadcrumb" className="mb-gutter-xl font-body text-body-sm text-on-surface-variant">
            <ol className="flex flex-wrap items-center gap-gutter-sm">
              <li>
                <Link href="/" className="text-primary underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/insights" className="text-primary underline">
                  Insights
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{article.title}</li>
            </ol>
          </nav>

          <div className="space-y-gutter-xl font-body text-body-md text-on-surface">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {section.heading}
                </h2>
                <div className="mt-gutter-md space-y-gutter-md">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {paragraph
                        .split(/(\[[^\]]+\]\([^)]+\))/g)
                        .map((part, index) => {
                          const linkMatch = part.match(
                            /^\[([^\]]+)\]\(([^)]+)\)$/,
                          );
                          return linkMatch ? (
                            <Link
                              key={`${linkMatch[2]}-${index}`}
                              href={linkMatch[2]}
                              className="font-label text-primary underline"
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
                  <ul className="mt-gutter-md list-disc space-y-gutter-sm pl-gutter-lg">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section
            aria-labelledby="related-reading"
            className="mt-section-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl"
          >
            <h2
              id="related-reading"
              className="font-headline text-headline-md text-on-surface"
            >
              Related reading
            </h2>
            <ul className="mt-gutter-md space-y-gutter-sm">
              {relatedArticles.map((relatedArticle) => (
                <li key={relatedArticle.slug}>
                  <Link
                    href={`/insights/${relatedArticle.slug}`}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary underline"
                  >
                    {relatedArticle.title}
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <aside className="mt-gutter-xl rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
            <h2 className="font-headline text-headline-md text-on-surface">
              A note about this service
            </h2>
            <p className="mt-gutter-md font-body text-body-md text-on-surface-variant">
              Onkar offers non-clinical friendly listening, not therapy,
              counselling, medical treatment, or crisis support. Read the{" "}
              <Link href="/safety" className="font-label text-primary underline">
                service boundaries
              </Link>{" "}
              or{" "}
              <Link href="/services" className="font-label text-primary underline">
                explore the services
              </Link>
              .
            </p>
          </aside>

          <DesignCTA
            title="Request a one-to-one friendly conversation"
            description="Review the service details and boundaries before sending a request."
            href="/booking"
            label="Request a Conversation"
          />
        </article>
      </main>
      <Footer />
      <JsonLd data={structuredData} />
    </>
  );
}
