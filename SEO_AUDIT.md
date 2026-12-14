# SEO Audit and Implementation Report

**Site:** https://coreopsinsights.space/  
**Brand:** Onkar Lonkar — Friendly Listener  
**Audit basis:** Repository inspection, live-site HTTP/HTML checks, local production build and route checks.  
**Search Console access:** Not available in this workspace. No indexing or ranking claims are made.

## Initial audit

| Area | Baseline finding | Severity | Action |
| --- | --- | --- | --- |
| Rendering and routes | Next.js 16 App Router with public marketing routes rewritten to HTML files under `public/stitch_webpage_redesign_project/`. The HTML body is present in the server response and readable without client rendering. App Router files are not the only source of the live-page metadata. | High | Update the served HTML and the corresponding App Router metadata; document the rewrite. |
| Titles and descriptions | Titles existed and were distinct, but most public pages had no meta description. | High | Add page-specific title/description and social metadata. |
| Canonical URLs | No canonical tags were present on the live pages. | High | Canonicalize to the HTTPS apex domain. |
| Sitemap and robots | `/sitemap.xml` and `/robots.txt` returned 404. | High | Add Next.js metadata routes and include only indexable public URLs. |
| Host consistency | HTTPS redirected correctly, but `www.coreopsinsights.space` served duplicate content with HTTP 200 instead of redirecting to the apex host. | High | Add a permanent host-conditional redirect; verify both domains remain attached to the Vercel project. |
| Index directives | The privacy page explicitly used `noindex,follow`; its body describes the policy as a draft and includes data-retention claims that need owner verification. | Medium | Preserve noindex and omit it from the sitemap until the policy is verified and approved. |
| Structured data | No JSON-LD was present in the served pages. | Medium | Add Person, WebSite, WebPage, Service, Article, and appropriate breadcrumb entities without reviews, ratings, addresses, or credentials. |
| Page structure and images | Each inspected public page had one H1; page language and mobile viewport were set; existing content images had descriptive alt text. | Low | Preserve the hierarchy and alt text; add intrinsic image dimensions and loading priorities. |
| Internal links and 404 | Main routes returned content; an unknown route returned HTTP 404. | Low | Validate links and add a branded custom not-found page. |
| Performance | Five used source images were approximately 1.2–1.9 MB each. Marketing pages loaded Tailwind from a synchronous third-party CDN script. | High | Generate WebP images, compile the Tailwind CSS locally, lazy-load below-fold images, and set asset cache lifetimes. |
| Core Web Vitals | Google PageSpeed Insights returned HTTP 429 during this audit; no Lighthouse or Search Console field metrics were available. | Unknown | Recheck after deployment using PageSpeed Insights and Search Console. |

## Implementation summary

- Added unique titles, descriptions, canonical URLs, robots directives, Open Graph, and Twitter/X card metadata for public pages.
- Added `/robots.txt` and `/sitemap.xml`. The sitemap contains 15 canonical URLs: the homepage, six public information/contact/service routes, the insights index, and seven articles. The draft privacy page is intentionally excluded.
- Added a permanent `www` → apex redirect in Next.js. The Vercel domain must continue to be attached to this project for the redirect to run.
- Kept HTTPS as the canonical scheme. Vercel already redirected the HTTP variants to HTTPS in the baseline check.
- Added JSON-LD: Person and WebSite on the homepage; WebPage on public routes; four factual Service entities on the services page; Article and BreadcrumbList entities on the new articles.
- Added a custom 404 page and internal Insights links.
- Wrote seven original, non-clinical articles. Each has a named author, unique metadata, internal links, a single H1, and visible/schema breadcrumbs. No publication dates, professional qualifications, health outcomes, reviews, or search-volume estimates were invented.
- Replaced the runtime Tailwind CDN script on the eight served marketing HTML pages with the generated local stylesheet (`public/styles/site.css`, about 25 KB). The build regenerates it.
- Created WebP versions of five used photographs/illustrations. Their individual file sizes are approximately 90–95% smaller than the source files. Added image dimensions, lazy loading for below-fold images, high fetch priority for lead images, font preconnects, and cache headers for the stylesheet and WebP assets.
- Added corresponding metadata to the App Router pages so SEO remains present if the rewrite arrangement changes.

### Files changed or created

- **Project configuration and documentation:** `README.md`, `package.json`, `next.config.mjs`, `tailwind.config.ts`, `eslint.config.mjs`.
- **Audit deliverable:** `SEO_AUDIT.md`.
- **Served marketing HTML:** `public/stitch_webpage_redesign_project/onkar_lonkar_homepage/code.html`, `onkar_lonkar_about/code.html`, `onkar_lonkar_services/code.html`, `onkar_lonkar_my_approach/code.html`, `onkar_lonkar_booking/code.html`, `onkar_lonkar_contact/code.html`, `onkar_lonkar_safety_disclaimer/code.html`, and `onkar_lonkar_privacy_policy/code.html`.
- **Generated local assets:** `public/images/hero-listening-scene.webp`, `approach-conversation.webp`, `onkar-botanical-portrait.webp`, `services-active-listening.webp`, `safety-trust-shield.webp`, `public/styles/site.css`, and its source `styles/site.input.css`.
- **App Router metadata:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/approach/page.tsx`, `src/app/booking/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy/page.tsx`, and `src/app/safety/page.tsx`.
- **New routes and components:** `src/app/insights/page.tsx`, `src/app/insights/[slug]/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`, and `src/components/portfolio/JsonLd.tsx`.
- **Shared navigation and SEO/content data:** `src/components/portfolio/Footer.tsx`, `src/components/portfolio/ResponsiveHeader.tsx`, `src/lib/seo.ts`, and `src/lib/insights.ts`.

`next-env.d.ts` and `src/components/portfolio/BookingForm.tsx` were already modified before this task and were not changed as part of the SEO work.

### Keyword mapping

Search volume and difficulty were not available, so these are natural-language topic mappings, not volume or ranking forecasts. Pune and professional-service terms are intentionally not targeted until the location and any professional status are confirmed.

| Page | Primary topics |
| --- | --- |
| `/` | Onkar Lonkar; Friendly Listener; active listening; everyday conversations |
| `/about` | Onkar Lonkar portfolio; Onkar Lonkar Friendly Listener; listening approach |
| `/services` | Friendly conversations; active listening; non-clinical everyday support; meaningful connection |
| `/approach` | Active listening; non-judgmental listening; respectful one-to-one conversation |
| `/booking` | Book a friendly conversation; one-to-one listening request; online conversation |
| `/contact` | Contact Onkar Lonkar; questions about listening sessions |
| `/safety` | Non-clinical friendly listening; service boundaries; urgent-support information |
| `/insights` | Active listening and friendly-conversation educational articles |
| `/insights/what-is-active-listening` | What active listening is; why active listening matters |
| `/insights/why-talking-can-help` | Someone to talk to; value of everyday conversation |
| `/insights/what-happens-in-a-friendly-listening-session` | Friendly listening session; one-to-one conversation |
| `/insights/how-to-find-someone-to-talk-to-online` | Finding someone to talk to online; choosing a listening service |
| `/insights/importance-of-non-judgmental-conversations` | Non-judgmental conversation; consent and listening |
| `/insights/active-listening-vs-everyday-conversation` | Active listening compared with everyday conversation |
| `/insights/how-to-become-a-better-listener` | Becoming a better listener; practical active-listening habits |
| `/privacy` | No target: remains `noindex` until the policy content is confirmed |

## Testing and verification

- `npm run build`: **passed**. Next.js generated all seven article routes plus sitemap and robots routes.
- `npx tsc --noEmit`: **passed**.
- `npm run lint`: **passed with one pre-existing warning** in `postcss.config.mjs` about an anonymous default export.
- Automated test script: none is defined in `package.json`.
- Local production checks: all 16 public routes returned HTTP 200; unknown paths returned 404; all 16 routes had a unique title, description, canonical, and one H1.
- Local link/resource checks: 36 same-origin links and resources resolved successfully.
- Sitemap/robots: sitemap returned 200 with 15 URLs and excluded `/privacy`; robots returned 200 and points to the sitemap.
- Structured data: local JSON parsing and graph-type checks passed for Person, WebSite, WebPage, Service, Article, and BreadcrumbList.
- www redirect: local production preview returned 308 to `https://coreopsinsights.space/` while preserving the requested path.
- Mobile rendering: checked at a 375 px viewport; no horizontal overflow on the homepage, public routes, insights index, or an article. The locally compiled stylesheet rendered successfully.
- Image checks: all 11 images referenced by the eight served HTML pages had alt text and intrinsic dimensions.
- Browser cache headers were verified locally: stylesheet max-age 1 day, WebP assets max-age 7 days, both with stale-while-revalidate.
- PageSpeed Insights was rate-limited with HTTP 429, so no LCP, INP, CLS, or Lighthouse score is reported. The live Vercel deployment has not been changed by local work; recheck all endpoints after deploying.
- The production build completes with non-blocking environment warnings: React 18 is deprecated for Next.js 16, the local Browserslist database is outdated, and Next.js detects a parent-directory lockfile outside this repository. These were not changed as part of the SEO work.

## Google Search Console steps

1. Deploy these changes to the Vercel project serving `coreopsinsights.space`.
2. Visit `https://coreopsinsights.space/robots.txt` and `https://coreopsinsights.space/sitemap.xml`; confirm both return HTTP 200 and that the sitemap uses the apex HTTPS URLs.
3. In the existing `coreopsinsights.space` Domain property, open **Sitemaps**, enter `sitemap.xml`, and submit it.
4. Use **URL inspection** for the homepage, `/about`, `/services`, `/approach`, `/booking`, `/contact`, `/safety`, `/insights`, and each article. Use **Test live URL** first, then **Request indexing** for pages that are ready. Do not request indexing for `/privacy` while it remains noindex.
5. In **Pages / Indexing**, review excluded and error reasons, crawl availability, and Google's selected canonical. Resolve unexpected duplicates or blocked pages before requesting indexing again.
6. In **Performance → Search results**, compare query and page data over consistent date ranges (for example, the last 28 days versus the previous 28 days). Review impressions, clicks, CTR, and average position; use actual queries to refine copy rather than assuming candidate terms have search demand.
7. Check the Core Web Vitals and HTTPS reports after sufficient field data accumulates. Search Console indexing and ranking changes can take time and are not guaranteed.

## Trust and authority recommendations

- Claim or complete only genuine profiles (for example, an existing LinkedIn profile or a real community directory listing). Keep the name, website URL, and non-clinical service description consistent.
- Ask relevant communities, alumni groups, and organizations where Onkar actually participates whether they maintain member or resource pages. Contribute useful material before requesting a link.
- Prefer editorial mentions and real professional/community relationships. Do not buy links, create fake reviews, or automate link placement.
- Verify the privacy page's actual data flows, retention, providers, and contact practices before removing `noindex`.
- Confirm whether Pune is a genuine service location and whether sessions are offered throughout India before targeting local/location keywords or creating location-specific pages.

## Prioritized 90-day roadmap

| Timing | Priority actions |
| --- | --- |
| Days 1–14 | Deploy; confirm Vercel has both apex and `www` domains; verify `www` → apex and HTTPS redirects; submit the sitemap; inspect key URLs in Search Console; keep the draft privacy page noindex. |
| Days 15–30 | Verify and approve privacy-policy statements. Confirm service availability/locations and booking details. Check Pages indexing and sitemap processing; fix any discovered crawl or canonical issues. |
| Days 31–60 | Review Search Console queries and landing pages after a baseline period. Improve the pages earning impressions with clearer answers and internal links. Refresh article content only where it adds useful, accurate detail. |
| Days 61–90 | Review query/page trends, CTR, and field Core Web Vitals if data is available. Update metadata based on actual search snippets and queries; pursue relevant real profiles/community citations; document a new baseline. |

SEO improvements support crawlability and relevance but do not guarantee rankings or indexing.
