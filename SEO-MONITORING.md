# SEO Monitoring Plan

## Measurement principles

No Search Console account data, analytics dataset, ranking report, or backlink dataset was available for this work. There is no verified baseline, and no indexing, traffic, ranking, or backlink result is claimed here.

Use the existing Google Search Console Domain property for `coreopsinsights.space`. Measure a consistent period and compare like-for-like windows. Search data is delayed and can be sparse; do not treat a short-term position change as proof of impact.

## KPIs

| KPI | Definition | Source and review |
| --- | --- | --- |
| Indexed pages | URLs Google reports as indexed, with exclusion reasons reviewed separately | Search Console **Pages / Indexing** report; review monthly and after releases |
| Organic impressions | Times pages appeared in Google results | Search Console **Performance > Search results**; review monthly for 28-day periods |
| Organic clicks | Clicks from Google search results | Same report; segment by page, query, device, and country where data is available |
| Click-through rate | Clicks divided by impressions | Same report; compare pages/queries with similar intent and adequate impressions |
| Average search position | Search Console's aggregated average position | Same report; use as a directional metric, not a guaranteed fixed rank |
| Branded queries | Queries containing Onkar Lonkar, Friendly Listener, or clear name variants | Export query data from Search Console; review quarterly |
| Non-branded queries | Relevant queries not containing the personal name or brand | Search Console query export; group by listening, conversation, and booking intent |
| Organic landing pages | Site entrances attributed to organic search | Optional privacy-reviewed analytics (for example, GA4 or a privacy-focused analytics tool) connected only after its data collection and consent implications are documented |
| Referring domains | Distinct external domains linking to the site | Search Console **Links** report plus manual review; assess relevance and legitimacy, not only count |
| Quality backlinks | Links from real, relevant, independently controlled pages | Maintain a manual log of source URL, context, relationship, date, and whether the link is editorial, sponsored, or user-generated |
| Booking/contact completion | Successful form submission count, without message text or other personal data | Existing form success signal can be measured only after an analytics design and privacy review; never send names, emails, message content, or booking details to analytics |
| Core Web Vitals | Field LCP, INP, and CLS when enough real-user data exists | Search Console **Core Web Vitals** and PageSpeed Insights; record unavailable/insufficient-data states rather than inventing results |

## Search Console workflow

1. Deploy the site to the Vercel project serving the apex domain.
2. Check `https://coreopsinsights.space/robots.txt` and `https://coreopsinsights.space/sitemap.xml` in a browser. Both should return successfully before submission.
3. In the Domain property, open **Sitemaps**, submit `sitemap.xml`, and check the processing status. Google says a sitemap submission tells it where the sitemap is; it does not guarantee crawling or indexing. See [Google's Sitemaps report guide](https://support.google.com/webmasters/answer/7451001?hl=en).
4. Use **URL inspection** on the homepage, About, Services, Booking, Contact, Safety, Insights, and important articles. Select **Test live URL** before requesting indexing. Do not request indexing for the draft Privacy page.
5. Review the **Pages / Indexing** report for blocked, excluded, duplicate, or error URLs. Check Google's selected canonical for any unexpected alternative.
6. In **Performance > Search results**, compare the latest complete 28 days with the previous 28 days. Inspect query and page tabs, filter branded/non-branded searches, and export data before drawing conclusions.
7. Review **Core Web Vitals**, **HTTPS**, and **Links** reports monthly. Record when a report has no data; do not substitute a guessed value.
8. Recheck after deployments that change routes, canonicals, robots directives, redirects, or the sitemap.

## Cadence and reporting template

- **Weekly during first deployment month:** endpoint/redirect check, sitemap status, critical URL inspection, booking/contact form smoke test.
- **Monthly:** record indexed/excluded URL counts, impressions, clicks, CTR, position, top queries, top landing pages, and any available Core Web Vitals.
- **Quarterly:** review branded vs non-branded query mix, relevant referring domains, article usefulness, and the next content priorities.

| Period | Indexed / excluded | Impressions | Clicks | CTR | Avg position | Branded queries | Non-branded queries | Relevant referring domains | Notes / source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline pending | Not verified | Not available | Not available | Not available | Not available | Not available | Not available | Not audited | Establish after the production deployment is current |

## Analytics and privacy

Search Console is sufficient for search impressions, clicks, queries, indexing, and links. Optional analytics can help understand landing pages and form-completion counts, but the Privacy Policy is currently a draft and must be completed before adding additional tracking.

If analytics is enabled later:

- Document the provider, events, retention, access, and any consent requirements in the verified Privacy Policy.
- Use only minimal events such as `booking_request_success`; never include form values, email addresses, names, message text, selected service details, or other personal data.
- Test that internal navigation and form errors are not misreported as successful submissions.
- Do not install a new tracker until the data owner has approved the privacy and retention choices.

## Current limitation

At the time of this repository audit, the live production host returned 404 for `/insights`, `/sitemap.xml`, and `/robots.txt`. The prior SEO implementation exists in the repository but is not reflected in that live response. Deploy the current repository to the Vercel project before treating any technical SEO endpoint as available or beginning the measurement baseline.
