# Onkar Lonkar Portfolio — Design System

A reusable Next.js + TypeScript + Tailwind component library for the Onkar Lonkar Friendly Listener portfolio.

## Stack
- Next.js 16 App Router, React 18, TypeScript strict mode
- Tailwind CSS 3
- Radix UI Dialog primitive for accessible confirmation dialog
- Lucide React icons
- Zod validation for forms
- `clsx` + `tailwind-merge` utility

## Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

The public marketing routes are currently served from the HTML files under
`public/stitch_webpage_redesign_project/` through the rewrites in
`next.config.mjs`. Keep their page metadata and content in sync with the
corresponding App Router pages in `src/app/`. The public `/insights` routes use
the App Router directly.

## Search visibility and page performance
The site provides `/robots.txt` and `/sitemap.xml` from the App Router.
Canonical host redirects, page-specific metadata, and the original articles
are maintained in the project source. The draft privacy page intentionally
remains `noindex` and is not included in the sitemap until its policy details
are verified and approved.

Static marketing pages use the generated local stylesheet
`public/styles/site.css` rather than the runtime Tailwind CDN. Run
`npm run build:styles` after changing their Tailwind classes; production builds
run that command automatically. The local stylesheet and optimized WebP images
have explicit browser cache lifetimes configured in `next.config.mjs`.

## Components
All shared components live in `src/components/portfolio/`:
1. ResponsiveHeader
2. MobileNavigation
3. PrimaryButton
4. SecondaryButton
5. SectionHeading
6. ServiceCard
7. ValueCard
8. IllustrationPanel
9. BookingForm
10. ContactForm
11. PrivacyNotice
12. SafetyNotice
13. CTASection
14. Footer
15. ConfirmationDialog

A small shared Button primitive lives in `src/components/ui/button.tsx`. Tokens are centralized in `src/lib/tokens.ts` and CSS variables / Tailwind theme extensions.

## Email-backed forms
The public `/contact` and `/booking` pages submit to the server-side `/api/forms` route. The route validates both payloads and sends plain-text email notifications through Resend. A booking submission is a request only; it does not confirm availability.

To enable delivery:
1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` to a server-side Resend API key.
3. Set `RESEND_FROM_EMAIL` to a sender address on a domain verified with Resend. For testing only, Resend's `onboarding@resend.dev` sender is restricted to the email address that owns the Resend account.
4. Set `FORMS_TO_EMAIL` to the inbox that should receive submissions.
5. Restart the development server. Add the same variables to the hosting provider's secret environment settings for production.

Never expose the Resend key in client-side code or commit `.env.local`. Until all three email variables are valid, the route returns an error and the forms do not report a successful submission. Replace the onboarding sender with a verified domain sender before production. Apply appropriate abuse controls and publish accurate privacy and retention practices before production.

## Navigation
The header points to `/about`, `/services`, `/approach`, `/contact`, and `/booking`. The scaffold includes working Home, About, Services, My Approach, Booking, Contact, Safety and Privacy routes. Add the remaining content routes when migrating the corresponding approved page copy. Update links if route names change.

## Accessibility
- Semantic header, nav, main, section, article, footer, labels and fieldsets.
- Accessible names for icon-only mobile menu and dialog close control.
- Visible keyboard focus styles.
- Mobile menu exposes `aria-expanded` and `aria-controls`.
- Form errors use `role="alert"` and success uses `role="status"`.
- Radix Dialog provides focus management, Escape handling and modal semantics.
- Contrast and keyboard behaviour must still be verified in browser testing with real content.

## Important production notes
- The Privacy page intentionally contains draft placeholders. Complete actual practices before publishing.
- Friendly listening is explicitly non-clinical and not emergency coverage.
- Tele-MANAS / 112 information is included as a static reference; verify current official details before launch.
- The illustrations are reusable inline SVGs using the established navy/blue/cream palette.
- This scaffold is a starting point; run `npm run build`, test all flows and conduct WCAG 2.2 AA checks before production.
