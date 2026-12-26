# Friendly Listener V3 — Development Specification

**Status:** Proposed implementation specification  
**Repository:** `onkarlonkar9/portpolio-onkar-frd`  
**Target branch:** `website-v3-growth-foundation`  
**Production policy:** Do not merge to `main`, promote a production deployment, or change the production domain until the owner has reviewed and explicitly approved the V3 preview.

## 1. Confirmed business decisions

- Service modes: online voice, online text, and in-person by appointment.
- Languages: English, Hindi, Marathi, and Hinglish.
- Audience: adults aged 18 and above.
- Online availability: India.
- Initial in-person coverage: Baramati and Pune, subject to actual appointment availability and a suitable agreed venue.
- Pricing: undecided. Do not publish an invented rate, fixed package, or payment method.
- First conversation: free.
- Subsequent conversations: paid; fee must be disclosed and agreed before confirmation.
- Duration: flexible and mutually agreed before confirmation.
- Booking: manual review and confirmation.
- Marketing budget: organic initially.

## 2. Product positioning and boundaries

Friendly Listener is a non-clinical, one-to-one listening and companionship conversation service. It is not therapy, counselling, diagnosis, treatment, medical care, or crisis support.

Suggested positioning:
> Someone who listens. A space where you can talk. No judgement.

All public copy must:
- Describe listening and conversation, not clinical outcomes.
- Avoid promises to treat or improve mental-health conditions.
- State that the service is for adults aged 18+.
- Explain that the service is not an emergency service.
- Explain confidentiality accurately, including any limits and legal/safety exceptions.
- Never imply that a conversation is booked until a manual confirmation is sent.

## 3. Website information architecture

### Existing pages to retain and improve
- Home
- About
- Services
- Booking
- Insights
- Contact
- Privacy
- Terms

### V3 pages or sections to add
1. **How It Works** — enquiry, manual review, agreement on format/language/duration/fee, confirmation, conversation, optional feedback.
2. **Pricing** — first conversation free; later conversations paid; amount and payment method disclosed and agreed before confirmation. Clearly state that exact rates are not published yet and must be confirmed directly.
3. **In-person conversations** — appointment-only in Baramati and Pune, subject to availability; exact venue shared privately after confirmation. Do not publish a home address or imply a permanent office without evidence.
4. **Languages** — English, Hindi, Marathi and Hinglish, with accurate descriptions and no duplicate thin pages.
5. **FAQs** — age eligibility, service boundaries, formats, language, availability, fees, flexible duration, privacy, cancellation and emergency limitations.

## 4. Booking experience requirements

Update the booking form to collect only the information needed to process a request:
- Preferred name
- Email address
- Preferred mode: online voice, online text, or in-person
- Preferred language: English, Hindi, Marathi, or Hinglish
- Preferred date and time
- Optional conversation topic from a non-clinical list
- For in-person requests: preferred area (Baramati or Pune); do not request or expose a full home address
- Required confirmation that the requester is 18 or older
- Required acknowledgement of the non-clinical service boundary and privacy notice

Do not request detailed personal histories, diagnoses, medication information, or sensitive disclosures in the enquiry form.

### Validation and workflow
- Server-side validation must mirror client-side validation.
- Reject under-18 requests with a clear, respectful message.
- Validate allowed modes, languages and in-person areas using strict enums.
- In-person availability must be limited to Baramati and Pune and remain subject to manual confirmation.
- Keep spam protection, rate limiting, origin checks and honeypot protection.
- Do not collect payment in this release.
- A successful submission means **request received**, not booking confirmed.
- Send an acknowledgement to the requester and a notification to the owner, if email credentials are configured.
- Email content must not include unnecessary sensitive details.
- Do not claim an email was sent if the email provider is not configured or returns an error.

## 5. Pricing and appointment policy

Because pricing is undecided:
- Do not display numerical prices, package totals, discounts or subscription plans.
- State that the first conversation is free.
- State that later conversations are paid and the exact fee is communicated and agreed before confirmation.
- State that duration is flexible and agreed before confirmation.
- Do not imply that the first free conversation has a fixed duration unless the owner later decides this.
- Before paid launch, the owner must decide payment methods, payment timing, cancellation/rescheduling, late arrival, no-show and refund rules.

## 6. Safety, privacy and trust requirements

- Adults 18+ only for initial launch.
- Prominently explain that Friendly Listener is not therapy, counselling, medical treatment or crisis support.
- Provide an appropriate emergency disclaimer and verified India emergency resources; review resource details before launch.
- Establish a written escalation/referral procedure for imminent risk before accepting customers.
- Do not promise absolute confidentiality. Explain legal and immediate-safety exceptions accurately.
- Collect the minimum personal data needed for scheduling and communication.
- Set retention and deletion periods; document who can access booking data.
- Do not store conversation notes or sensitive personal disclosures in the lead dashboard.
- Do not use customer stories, messages, recordings, photos or testimonials without separate, explicit permission.
- Review Privacy Policy and Terms with an appropriate Indian legal/privacy professional before treating them as final.
- In-person meetings must use a mutually agreed, suitable, private venue. Do not publish a private residential address. Confirm venue permission and safety arrangements.

## 7. Lead management and automation

### Lead states
New → Contacted → Details/fee agreed → Confirmed → Completed → Follow-up (consented) / Closed.

### Minimum lead record
- Internal enquiry ID
- Name and contact email
- Mode and language
- Preferred date/time
- In-person area, if relevant
- Enquiry source and campaign attribution
- Administrative status and timestamps

Avoid recording the user's personal story or sensitive conversation details.

### V3 automation
- Booking acknowledgement email.
- Owner notification email.
- Clear manual-confirmation status.
- Optional calendar entry only after confirmation.
- Optional WhatsApp contact link, not unsolicited automated messaging.
- Analytics events for booking form view, form start, successful submission and contact click; do not send form contents or sensitive data to analytics.
- Consent-based follow-up only.

Use existing Resend integration and existing environment variable names. Never commit secrets. Document required environment variables without exposing values.

## 8. SEO and organic marketing

### Technical SEO
- Unique title and meta description for each indexable page.
- One clear H1 per page and logical heading hierarchy.
- Canonical URLs, sitemap and robots.txt checked against the production domain.
- Open Graph metadata and descriptive image alt text.
- Mobile usability, accessibility, performance and broken-link checks.
- Structured data only when it accurately represents the business and page; do not add fake ratings, reviews, addresses or office locations.
- Verify Google Search Console and GA4 after owner connects the relevant accounts.

### Content plan
Publish original, useful articles such as:
1. Why being listened to without judgement can matter.
2. Listening versus giving advice: what is the difference?
3. Voice or text: choosing a comfortable conversation format.
4. How to prepare for a friendly listening conversation.
5. Marathi, Hindi, English and Hinglish: choosing the language that feels natural.

Create local in-person content for Baramati and Pune only when the service is genuinely available there. Do not create doorway pages for cities or make unsupported local-business claims.

### Organic distribution
- Reuse article insights as short social posts.
- Share educational content on Instagram and LinkedIn.
- Explore genuine community partnerships.
- Request optional, permission-based feedback after a completed conversation.
- No purchased links, fake reviews, misleading claims or engagement bait.

## 9. Analytics and conversion measurement

Track aggregate, non-sensitive events:
- page_view
- service_cta_click
- booking_form_start
- booking_request_submitted
- contact_click

Measure:
- Search impressions and clicks
- Organic landing-page sessions
- Booking form completion rate
- Enquiries by source
- Enquiry-to-confirmed-booking rate
- Repeat booking rate
- Response time

Do not send names, email addresses, free-text messages, conversation topics or other personal data to analytics platforms.

## 10. Suggested implementation sequence

### V3-A — Requirements and safeguards
- [ ] Confirm the exact service description and public-facing claims.
- [ ] Confirm in-person appointment feasibility and venue arrangements in Baramati and Pune.
- [ ] Draft age gate, consent wording and service-boundary notice.
- [ ] Draft cancellation, rescheduling, no-show and refund policy for owner/legal review.
- [ ] Review privacy, data retention and emergency referral procedure.

### V3-B — Booking and languages
- [ ] Add language selection to booking UI and types.
- [ ] Add online voice, online text and in-person modes.
- [ ] Add Baramati/Pune area selection only for in-person.
- [ ] Add required 18+ acknowledgement.
- [ ] Add required service-boundary/privacy acknowledgement.
- [ ] Mirror all validation in the API route.
- [ ] Update email notifications and confirmation copy.
- [ ] Test spam/rate-limit/origin protections.

### V3-C — Website content and conversion
- [ ] Add How It Works page.
- [ ] Add Pricing page without numerical rates.
- [ ] Add In-person page with accurate Baramati/Pune limitations.
- [ ] Improve Services, About, FAQ and Contact content.
- [ ] Add clear booking CTAs and accessible language labels.
- [ ] Add privacy and terms links throughout the booking journey.

### V3-D — SEO and content
- [ ] Audit titles, descriptions, canonicals, sitemap and robots.
- [ ] Add relevant internal links.
- [ ] Review structured data for accuracy.
- [ ] Prepare first five original Insights articles.
- [ ] Add Search Console/GA4 setup instructions and privacy-safe events.

### V3-E — Lead operations
- [ ] Define minimal lead data model and status workflow.
- [ ] Add email acknowledgement and owner notification.
- [ ] Document calendar and WhatsApp manual workflow.
- [ ] Add lead-source attribution without collecting sensitive details.
- [ ] Document response-time and follow-up process.

### V3-F — Quality assurance and preview
- [ ] Run lint, type-check and production build.
- [ ] Test desktop, mobile and keyboard accessibility.
- [ ] Test all booking modes and languages.
- [ ] Test under-18 rejection.
- [ ] Test invalid mode/language/area rejection at API level.
- [ ] Test email configured and unconfigured behaviour.
- [ ] Test spam, rate limiting and origin checks.
- [ ] Check no secrets or sensitive form contents appear in logs or analytics.
- [ ] Verify sitemap, robots, canonical URLs and metadata.
- [ ] Deploy a Vercel preview from the V3 branch.
- [ ] Share preview and test results with the owner.

## 11. Acceptance criteria

V3 is ready for owner review only when:
1. All three booking modes are represented accurately.
2. All four languages can be selected and are recorded correctly.
3. In-person requests are limited to Baramati and Pune.
4. Under-18 requests cannot be submitted.
5. No numerical price or unsupported package is invented.
6. All paid-session fees and duration are clearly agreed before confirmation.
7. A request is never described as a confirmed booking before manual approval.
8. The service's non-clinical boundaries and privacy information are visible before submission.
9. The booking API validates all important constraints server-side.
10. Build, responsive, accessibility and booking-flow checks pass.
11. SEO metadata and sitemap are correct.
12. The preview is reviewed by the owner.

## 12. Production protection and release policy

- Work only on `website-v3-growth-foundation` for this specification and V3 work.
- Do not commit V3 changes directly to `main`.
- Do not merge V2/V3 pull requests automatically.
- Do not promote a Vercel preview to production.
- Keep the existing production deployment and custom domain unchanged.
- Production release requires the owner's explicit approval after preview review.
