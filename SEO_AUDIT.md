# SEO Audit and Implementation Report

**Site:** https://coreopsinsights.space/  
**Brand:** Onkar Lonkar — Friendly Listener  
**Audit basis:** Repository inspection, live-site HTTP/HTML checks, local production build and route checks.  
**Search Console access:** Not available in this workspace. No indexing or ranking claims are made.

## Follow-up audit: content and brand authority

**Review date:** 2026-12-14
**Scope:** Existing public page copy, App Router pages, served static HTML, Insights content, booking/contact forms, and the current live host. The site has not been verified in Search Console.

### Current deployment status

The prior technical SEO changes are present in this repository, but the live Vercel host is still serving an older version. Live fetches during this review returned 404 for `/insights`, `/sitemap.xml`, and `/robots.txt`; an earlier homepage check also found the original JPEG/PNG references. Do not treat the repository sitemap, metadata, or new routes as live until this branch is deployed to the Vercel project serving the domain.

The project is a Next.js App Router application with eight marketing routes rewritten to standalone HTML under `public/stitch_webpage_redesign_project/`. Insights pages are App Router routes. Updating only one implementation would create inconsistent content, so the five requested marketing pages and relevant metadata are kept aligned in both source implementations.

### Content findings before this phase

| Page / area | Finding | Severity | Recommendation |
| --- | --- | --- | --- |
| Homepage | The H1 was an emotional tagline without the name or clear service description. Copy did not explain the booking request/confirmation flow, and a status badge implied current availability. | High | Identify Onkar and the non-clinical service in the hero, explain the request flow, and remove the unverified availability signal. |
| About | The heading was generic and the approach, expectations, boundaries, and privacy status were brief. The copy made broad privacy-practice assurances. | Medium | Explain listening philosophy, visitor choice, non-clinical limits, and the draft status of the Privacy Policy. |
| Services | Four service cards existed, but descriptions were short and the distinction between friendly conversation and clinical support was not consistent across the cards. | High | Explain who each format may suit, what to expect, exclusions, and how to request a session; do not imply fixed availability, duration, or fees. |
| Booking | The form is a request and the API response says availability is confirmed separately, but the visible copy called the requested date/time “available.” The page promised confidentiality while the Privacy Policy was incomplete. | High | Describe date/time as preferences, state that the form is not a confirmed booking, explain email handling carefully, and avoid encouraging sensitive details. |
| Contact | Contact channels are present. The page has an urgent-support note; displayed hours and a reply-time claim had not been independently confirmed. | Medium | Clarify page purpose and link to services/booking; remove unverified hours and reply-time claims. |
| Insights | Seven article records existed. They covered seven of the ten requested subjects, with overlap between talking/meaningful-conversation topics. | Medium | Preserve the seven existing paths, refine titles and distinct intent, and add three substantive, non-duplicative articles with related-reading links and a service-boundary CTA. |
| Privacy and terms | The App Router privacy page was marked draft/noindex, while the served static copy made unverified retention and provider-setting claims. There was no Terms route. | High | Align the privacy draft with facts visible in the form code, mark unknown retention/provider settings for owner review, and add a noindex Terms draft. Keep both out of the sitemap until approved. |
| Location and profiles | No verified Pune service location, professional credentials, external profile URLs, or editorial relationships were found in the repository. | Medium | Defer Pune/local claims and specific editorial link targets; prepare copy only for genuine profiles and mark low-fit channels clearly. |
| Measurement | No Search Console data or keyword-volume data were available. PageSpeed Insights had previously returned 429. | Unknown | Do not claim rankings, indexing, search volume, or traffic. Establish a baseline after deployment. |

### Proposed keyword map

The page-by-page primary/secondary topics, intent hypotheses, suggested headings, and internal links are in [SEO-KEYWORD-MAP.md](./SEO-KEYWORD-MAP.md). Topics are not search-volume estimates. Pune and India-wide service-location phrases remain deferred until Onkar confirms where the service is offered.

### Implementation plan

1. Improve the five requested page messages and metadata while preserving form IDs, fields, API payload names, and the existing design system.
2. Keep the public static HTML and App Router versions aligned; retain the existing seven article URLs and add only three distinct article topics.
3. Add two related article links and a relevant, non-clinical booking CTA to each article.
4. Create the requested content calendar, outreach templates, monitoring plan, and profile-copy deliverables.
5. Make the current privacy policy explicit about what the code does and leaves unverified; keep it noindex. Provide a terms draft with owner-review placeholders and noindex it.
6. Avoid local pages, unverified profiles, fake testimonials, unsupported qualifications, fees, availability, and ranking/volume claims.
7. Build and validate the production output, routes, metadata, sitemap, robots, internal links, form markup, and mobile layouts; deploy and recheck the live host separately.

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
- Added `/robots.txt` and `/sitemap.xml`. The sitemap currently contains 18 canonical URLs: eight public pages and ten articles. Draft Privacy and Terms pages are intentionally excluded.
- Added a permanent `www` → apex redirect in Next.js. The Vercel domain must continue to be attached to this project for the redirect to run.
- Kept HTTPS as the canonical scheme. Vercel already redirected the HTTP variants to HTTPS in the baseline check.
- Added JSON-LD: Person and WebSite on the homepage; WebPage on public routes; four factual Service entities on the services page; Article and BreadcrumbList entities on the new articles.
- Added a custom 404 page and internal Insights links.
- Wrote ten original, non-clinical articles. Each has a named author, unique metadata, internal links, a single H1, and visible/schema breadcrumbs. No publication dates, professional qualifications, health outcomes, reviews, or search-volume estimates were invented.
- Replaced the runtime Tailwind CDN script on the eight served marketing HTML pages with the generated local stylesheet (`public/styles/site.css`, about 25 KB). The build regenerates it.
- Created WebP versions of five used photographs/illustrations. Their individual file sizes are approximately 90–95% smaller than the source files. Added image dimensions, lazy loading for below-fold images, high fetch priority for lead images, font preconnects, and cache headers for the stylesheet and WebP assets.
- Added corresponding metadata to the App Router pages so SEO remains present if the rewrite arrangement changes.
- Updated the five requested served marketing pages and their App Router counterparts; aligned the served privacy draft with the code's actual email-delivery behavior, removed unverified response-time claims, and added a noindex Terms draft linked from the static-page footers.
- Created the requested keyword map, editorial calendar, outreach templates/opportunity notes, monitoring plan, and consistent profile-copy document. No profiles or accounts were created.

### Files changed or created

- **Project configuration and documentation:** `README.md`, `package.json`, `next.config.mjs`, `tailwind.config.ts`, `eslint.config.mjs`.
- **Audit deliverable:** `SEO_AUDIT.md`.
- **Served marketing HTML:** `public/stitch_webpage_redesign_project/onkar_lonkar_homepage/code.html`, `onkar_lonkar_about/code.html`, `onkar_lonkar_services/code.html`, `onkar_lonkar_my_approach/code.html`, `onkar_lonkar_booking/code.html`, `onkar_lonkar_contact/code.html`, `onkar_lonkar_safety_disclaimer/code.html`, and `onkar_lonkar_privacy_policy/code.html`.
- **Generated local assets:** `public/images/hero-listening-scene.webp`, `approach-conversation.webp`, `onkar-botanical-portrait.webp`, `services-active-listening.webp`, `safety-trust-shield.webp`, `public/styles/site.css`, and its source `styles/site.input.css`.
- **App Router metadata:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/approach/page.tsx`, `src/app/booking/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy/page.tsx`, and `src/app/safety/page.tsx`.
- **New routes and components:** `src/app/insights/page.tsx`, `src/app/insights/[slug]/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`, and `src/components/portfolio/JsonLd.tsx`.
- **Shared navigation and SEO/content data:** `src/components/portfolio/Footer.tsx`, `src/components/portfolio/ResponsiveHeader.tsx`, `src/lib/seo.ts`, and `src/lib/insights.ts`.

`next-env.d.ts` and `src/components/portfolio/BookingForm.tsx` were already modified before this task and were not changed as part of the SEO work.

### Current content-authority deliverables

- **Strategy documents:** `SEO-KEYWORD-MAP.md`, `CONTENT-SEO-PLAN.md`, `OUTREACH-TEMPLATES.md`, `SEO-MONITORING.md`, `BRAND-PROFILE-COPY.md`, and this report.
- **Served marketing HTML:** the homepage, About, Services, Booking, Contact, Approach, Safety, and Privacy pages under `public/stitch_webpage_redesign_project/`.
- **App Router pages and content:** page sources under `src/app/` for the homepage, About, Services, Approach, Booking, Contact, Safety, Privacy, article details, and the new Terms draft; article data in `src/lib/insights.ts`.
- **Shared components:** `BookingForm.tsx`, `CTASection.tsx`, `ContactForm.tsx`, `Footer.tsx`, `PrivacyNotice.tsx`, and `SectionHeading.tsx` under `src/components/portfolio/`.
- **Generated stylesheet:** `public/styles/site.css` is regenerated by the existing build script.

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
| `/insights/why-people-sometimes-need-someone-to-listen` | Why someone may want a listener rather than advice |
| `/insights/how-to-start-a-meaningful-conversation` | Respectful ways to begin a thoughtful conversation |
| `/insights/non-clinical-listening-service` | What to expect from a non-clinical listening service |
| `/privacy` | No target: remains `noindex` until the policy content is confirmed |
| `/terms` | No target: remains `noindex` while terms are a draft |

## Testing and verification

- `npm run build`: **passed** after the final content edits. Next.js generated ten article routes plus sitemap and robots routes.
- `npx tsc --noEmit`: **passed**.
- `npm run lint`: **passed with one pre-existing warning** in `postcss.config.mjs` about an anonymous default export.
- Automated test script: none is defined in `package.json`.
- Local production GET checks: all 20 public page routes returned HTTP 200; an unknown path returned 404. All 20 pages had unique titles and descriptions, a canonical URL, and exactly one H1.
- Metadata/indexing: the Privacy and Terms drafts return `noindex,follow`; neither is listed in the sitemap.
- Sitemap/robots: sitemap returned HTTP 200 with 18 canonical URLs; robots returned HTTP 200 and points to that sitemap while disallowing `/api/`.
- Structured data: JSON-LD parsed for Person, WebSite, WebPage, Service, Article, and BreadcrumbList entities.
- Mobile rendering: at a 375 px browser viewport, no horizontal overflow was found on the homepage, About, Services, Booking, Contact, Insights index, or an article.
- Same-origin navigation targets on the 20 public routes resolved to tested routes; an exhaustive fragment-anchor audit was not performed.
- `npm run lint`: no errors; one warning remains in `postcss.config.mjs` about an anonymous default export. The production build also reports non-blocking warnings for React 18 deprecation in Next.js 16, an outdated Browserslist database, and a parent-directory lockfile.
- No automated test script is defined. PageSpeed Insights returned HTTP 429 during the earlier technical audit, so no current LCP, INP, CLS, or Lighthouse score is reported.
- Live Vercel endpoints still return 404 for `/insights`, `/sitemap.xml`, and `/robots.txt`. Local validation does not mean changes are deployed or indexed.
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
