# CANONICAL FABLE HANDOFF - Pass 02 Cruz Remodeling

**Prepared:** August 19, 2026 (America/Chicago)  
**Status:** READY FOR ONE DEEP FABLE 5 IMPLEMENTATION PASS  
**Authority:** Granted by Gideon through the August 19, 2026 readiness-closure instruction  
**Supersedes:** the August 18, 2026 unfrozen dossier and hostile-audit `NOT READY` verdict  
**Canonical evidence log:** `Cruz Remodeling - Living Case Study Packet`  
**Production baseline:** `https://www.cruzremodelingtx.com/` at commit `79b3d52c74d971980fde68601f688ff20729ee2a`  
**Repository:** `https://github.com/gideonibemerejr/cruz-remodeling`

This is the complete implementation authority and execution contract for Pass 02. Fable must implement, verify, preview, deploy production when the production gate passes, and update the canonical packet in one pass. Do not reopen settled architecture, privacy, provider, or authority decisions unless primary runtime evidence makes a requirement impossible or unsafe.

## 1. Mission

Make the existing Cruz Remodeling site factually trustworthy, directly owner-routable, measurable from a known activation time, discoverable, and operationally auditable without requiring Cruz to learn software or making Gideon a routine operator.

Pass 02 creates infrastructure and a behavioral-baseline start. It does not prove traffic, conversion, SEO, booking, or revenue improvement.

## 2. Fixed scope

### Must ship

- exact owner-supplied public facts from section 4
- direct `tel:` and `sms:` paths to Cruz
- minimized, accessible inquiry form and shared client/server validation
- durable first-party inquiry acceptance with idempotency
- asynchronous, retry-safe owner email through Resend
- two-table Postgres model and non-PII operational receipts
- four aggregate interaction events through Vercel Web Analytics
- immutable first-touch acquisition on accepted inquiries
- canonical metadata, production-aware robots, and sitemap
- scoped accessibility, validation, contrast, and image-bottleneck fixes justified by V0
- exact activation evidence and canonical packet update

### Must not ship

- redesign, CMS, Sanity, generalized refactor, CRM, or owner dashboard
- customer/account/project/job tables or booked/lost/value fields
- Godwin service, worker, queue, protocol, or customer-path dependency
- Twilio, automated SMS, call tracking, outcome prompts, or dynamic numbers
- GA4, visitor/session IDs, analytics/database joins, ad click IDs, `utm_term`, or `utm_content`
- email open/click tracking
- AI decisions, pricing, scheduling, replies, or public-copy generation
- JSON-LD in Pass 02
- recurring Gideon analytics, SEO, or reporting work

## 3. Source hierarchy and non-invention rule

1. This canonical handoff for execution policy and scope.
2. `Cruz Remodeling - Living Case Study Packet` for evidence history.
3. Cruz's Google Form response dated December 13, 2023 for business facts.
4. Production, Vercel, GitHub, Resend, Neon, and Search Console runtime state.
5. Current official provider/framework documentation.

The December 13, 2023 intake is approved as the sole Cruz-authored business-fact source for Pass 02. Its age must stay visible; do not call it a 2026 reconfirmation. Gideon accepts the currentness risk so implementation is not blocked. If current runtime directly contradicts an intake fact, preserve the conflict, omit that disputed public claim, and continue all non-conflicting work.

No code string, placeholder, old brief, provider default, or inference may override this hierarchy.

## 4. Approved public business facts

- **Public name:** Cruz Remodeling Painting & More
- **Market:** Residential Remodeling
- **Slogan:** Making your vision a reality.
- **Phone:** `281-727-8247`; E.164 `+12817278247`
- **Public and owner-notification email:** `cruzremodeling77@hotmail.com`
- **Service areas:** Houston, Galveston, College Station, Cypress, Spring, The Woodlands, Tomball, Livingston, Sugar Land, Richmond, Katy, Humble, Pearland
- **Indoor services:** painting, sheetrock, flooring, kitchen, bathroom, bedrooms, carpentry, and related remodeling
- **Outdoor services:** siding, painting, power washing, patios, porches, fences, gazebos, and related remodeling

Do not publish a physical address, license, certification, insurance, warranty, financing, years-in-business, response-time, price, schedule, rating, review count, or availability claim. Keep existing project/gallery images only; infer no locations, dates, or project details.

Owner email and native phone/SMS links are approved. Automated SMS is not.

## 5. Authority envelope

| Action | Authority | Constraint |
|---|---|---|
| Inspect repo/runtime/providers | YES | Record branch/base before edits. |
| Edit repo and add dependencies | YES | Pass 02 only; preserve one-page IA and visual language. |
| Create branch/commits/PR | YES | Base on production lineage; reconcile security preview intentionally. |
| Provision Neon | YES | Launch, `us-east-2`, seven-day restore. |
| Upgrade Vercel to Pro | YES IF NOT ALREADY PRO | Required for this commercial site; no Enterprise or paid add-ons. |
| Configure Workflow/Cron/Web Analytics/Speed Insights | YES | This project and these contracts only. |
| Configure Resend key/webhook/sender | YES | Existing account/domain; Free plan. |
| Add DNS records | LIMITED YES | Provider-required TXT/CNAME only; no nameserver, MX, registrar, or ownership changes. |
| Create preview deployment | YES | Isolated data and Resend test recipients only. |
| Deploy production | YES | Only after section 20 passes. |
| Publish business facts | YES | Section 4 only. |
| Send synthetic email to Cruz | NO | Cruz is not a smoke-test recipient. |
| Use Resend test recipients | YES | Preview/provider failure tests only. |
| Create/verify Search Console property | YES | Non-destructive method; lack of access does not block deploy. |
| Update canonical packet | YES | Required before completion. |
| Add Godwin/Twilio/CMS/CRM/AI operator | NO | Out of scope. |

## 6. Provider economics and portability decision

This is the lowest-cost commercially compliant architecture that preserves the verified live Vercel production surface and the seven-day database recovery requirement without introducing a hosting migration or another subsystem. Vercel is retained because it is the verified production runtime and changing it would add an unrelated deploy, DNS, and rollback migration to Pass 02. Dashboard convenience is not a reason for the decision.

### Monthly economics

| Provider | Selection and reason | Fixed monthly floor | Expected Cruz monthly cost | Variable-cost drivers | Free-tier constraint | Authorization cap |
|---|---|---:|---:|---|---|---:|
| Vercel | Pro, one paid seat; required because Hobby is limited to personal, non-commercial use and this is a business site | **$20** | **$20** while metered usage stays inside the included $20 usage credit | Functions, transfer, Web Analytics at $0.00003/event, Workflow at $2.50/100,000 steps plus $0.00069/GB-hour storage | Hobby cannot compliantly host this commercial workload under its plan terms and does not support custom analytics events | **$25 invoice total**: $20 plan plus at most $5 authorized metered overage |
| Neon | Launch, `us-east-2`; selected only because Free provides a six-hour restore window while this contract requires seven days | **$0**; Launch is usage-based with no minimum | **$3.50-$5** at the configured 0.25 CU ceiling, five-minute scale-to-zero, thirty-minute sweep, and less than 0.5 GB stored | $0.106/CU-hour, $0.35/GB-month stored, $0.20/GB-month of changed data retained for restore, transfer above 100 GB, and branches above the included ten | Free includes 100 CU-hours and 0.5 GB but only six-hour restore/time travel | **$10 authorization limit** and organization spending-limit alerts; no additional project or compute without approval |
| Resend | Free transactional email; Pass 02 sends one owner email per inquiry plus rare terminal technical alerts | **$0** | **$0** | Sent and received messages count against quota; recipients count separately | 100/day, 3,000/month, one sending domain, one webhook endpoint, 30-day provider retention; no overage | **$0**; never auto-upgrade |

Expected total monthly provider invoice is **$23.50-$25**, including the Vercel Pro floor. The maximum authorized recurring invoice is **$35/month**: Vercel $25, Neon $10, Resend $0. Taxes are outside this estimate. No Plus add-on, observability add-on, paid email plan, marketplace database markup, or second paid seat is authorized.

The Neon estimate is workload-derived rather than the provider's generic $15 example. A thirty-minute sweep creates at most 1,440 scheduled wakeups in a 30-day month. If every wake holds the 0.25 CU compute active for the full five-minute idle window, that is about 30 CU-hours, or $3.18 compute, before real form traffic; sub-0.5 GB storage adds at most $0.175, and modest inquiry/retention activity leaves the expected total under $5. The former ten-minute sweep would create about 90 CU-hours, or $9.54 compute, before a single inquiry, so it is rejected as unnecessary polling spend.

### Spend controls and escalation

- Configure Vercel Spend Management for **$5 of metered overage** with 50%, 75%, and 100% notifications. Do not enable automatic production pause: Vercel's pause action returns `503` for the whole site and is not a safe cost response for a customer contact path.
- Configure Neon's organization spending limit at **$10**. Current Neon limits are alert-only at 80% and 100%; maximum compute must also be fixed at 0.25 CU with five-minute scale-to-zero. Record that this is an authorization boundary, not a provider-enforced hard stop.
- At any 80%/75% warning, preserve inquiry acceptance and owner notification first; disable nonessential analytics collection before changing the customer path. Fable may not raise a limit or plan.
- At 100%, record the receipt and escalate to Gideon. The autonomous system must not purchase capacity, add seats, or upgrade a provider. Resend quota exhaustion records `terminal_failed` and preserves accepted inquiries for repair.
- Provider controls cannot guarantee a mathematically exact invoice ceiling without risking an automatic production outage. This limitation is explicit; the configured resource ceilings, alerts, and approval boundary are the smallest safe controls available.

### Rejected lower-price variants

- **Vercel Hobby:** rejected because official terms restrict it to non-commercial personal use.
- **Neon Free:** rejected because its six-hour restore window does not satisfy the frozen seven-day recovery requirement for accepted inquiry PII.
- **Different production host:** not selected. It could reduce the $20 hosting floor, but would require a new hosting, deployment, DNS, observability, and rollback architecture during an observability pass. That is not required to close a verified blocker and is outside the no-new-architecture instruction.
- **Paid Resend or Vercel add-ons:** rejected because verified volume and evidence requirements fit the included capabilities.

### Migration and portability story

- Use standard Postgres DDL and checked-in migrations. Do not use Neon Auth, Data API, branching APIs, or provider-specific SQL in the request path. A tested `pg_dump` plus restore and `DATABASE_URL` rotation moves the two tables to another managed Postgres provider.
- Keep preview as an expiring Neon branch or isolated database and delete it after verification. Never exceed the ten included branches.
- Isolate Workflow behind `startOwnerNotification(inquiryId)` and its step runner. The database remains truth; replacing Workflow changes only the runner and scheduler, not inquiry IDs, states, or receipts.
- Implement the sweep as a protected HTTP route invoked by Vercel Cron. Another scheduler can call the same route without schema changes.
- Isolate Resend behind a mail adapter and signed-webhook adapter. A replacement mail provider maps its provider ID and delivery states into the existing event vocabulary.
- Isolate Vercel Web Analytics behind a typed four-event adapter. Replacing analytics starts a new measurement epoch; it never requires migrating inquiry PII.
- Keep database-facing code on the standard Next.js Node runtime in `cle1`; do not use an Edge-only database contract. The existing Next.js app can move hosts through a separately authorized deploy/DNS migration.
- Before any provider exit, export the database, migrations, redacted event receipts, configuration inventory, and activation timestamp. Provider dashboards are evidence views, not the only copy of operational truth.

## 7. Privacy and data governance

### Form minimization

Required:

- first name, maximum 80 characters
- at least one of email or phone
- project type from the current allowlist
- project message, maximum 2,000 characters

Optional:

- last name, maximum 80 characters
- email, maximum 254 characters
- phone, maximum 32 input characters before normalization
- rooms involved, approximate square footage, timeline, and budget range

Optional qualifiers help Cruz prepare but cannot prevent contact. Do not add address, exact budget, ownership, demographic, payment, or sensitive-category fields.

Add concise notice: submitted information is used to respond, retained in the site system for up to 180 days, and should not contain sensitive information.

### Retention and access

- Production inquiry PII: delete 180 days after acceptance.
- Daily protected retention task deletes expired inquiries; events cascade.
- Preview synthetic data: delete after verification or within seven days.
- Resend logs and Cruz's mailbox follow external provider/account retention; record that limitation.
- Production DB access: app credential plus Gideon/designated technical maintainer admin access.
- Separate migration/admin and app runtime roles; no future worker role and no browser credential.
- Secrets remain in Vercel and never enter source, screenshots, logs, receipts, or Notion.
- Gideon is temporary technical incident/deletion owner until transferred. A verified deletion request may be forwarded by Cruz and completed with a documented admin command; do not build a privacy portal.

### Analytics posture

Use Vercel Web Analytics because it is aggregate and avoids rejected cross-system IDs. Do not add GA4 or a cookie banner in Pass 02. Do not claim legal compliance; document only the selected technical posture and provider behavior.

## 8. Canonical architecture

Everything stays in the existing Next.js/Vercel project.

```mermaid
flowchart LR
    V["Visitor"] --> W["Existing Next.js site"]
    W --> I["POST /api/inquiries"]
    I --> D["Neon Postgres<br>inquiries + inquiry_events"]
    I -. "after commit" .-> F["Vercel Workflow"]
    F --> R["Resend"]
    R --> C["Cruz email"]
    R --> H["Signed delivery webhook"]
    H --> D
    X["30-minute missing-start sweep"] --> D
    X -. "start only" .-> F
    W -. "non-blocking aggregate events" .-> A["Vercel Web Analytics"]
```

Invariants:

- Only the Postgres transaction determines customer acceptance.
- Analytics, Workflow start, Resend, webhooks, Search Console, and Godwin never gate acceptance.
- Workflow is the only owner-email retry engine.
- The sweep starts missing workflows only; it never sends email.
- Resend is delivery infrastructure, not inquiry truth.
- Web Analytics is behavioral evidence, not inquiry/outcome truth.

Fable may choose filenames after inspection. Do not create a `cruz-ops` package, service, or repo.

## 9. Two-table data model

### `inquiries`

- `id uuid` primary key
- `submission_key_hash` unique; never store raw browser key
- `request_digest` for same-key payload comparison
- minimized normalized contact/project fields from section 7
- immutable acquisition: `source`, `medium`, `campaign`, `landing_path`, `referrer_origin`, `captured_at`
- notification projection: `notification_status`, `workflow_run_id`, `workflow_started_at`, `notification_attempts`, `resend_email_id`, `last_notification_error_code`
- `accepted_at`, `updated_at`, `delete_after`

States: `pending -> sending -> provider_accepted -> delivered`. Terminal alternative: eligible states may become `terminal_failed`. Webhooks may advance but never regress. Delivered means accepted by the recipient mail server, not read by Cruz.

No contacted/booked/lost/value/currency fields.

### `inquiry_events`

- `id uuid`
- `inquiry_id` foreign key with delete cascade
- `event_type`, `actor`, `reason_code`, `attempt_number`
- `provider_event_id` nullable unique; `provider_object_id` nullable
- `code_version`, `occurred_at`, `recorded_at`
- bounded redacted metadata JSON

Allowed families: accepted, workflow-started/failed, notification-attempted, provider-accepted, delivered, delayed, bounced, failed, suppressed, abstained, terminal-failed, technical-alert-attempted/sent.

No contact PII, message, raw body, full URL, secret, or full provider payload in events.

## 10. Inquiry API

`POST /api/inquiries`

### Client key

- Generate one cryptographically random key when a form attempt begins.
- Retain through timeout/retry; clear only after accepted success or explicit reset.
- Send as `Idempotency-Key`; never place it in analytics or URLs.

### Server sequence

1. Enforce JSON content type and body-size limit.
2. Apply route rate limit and strict reCAPTCHA success/score checks.
3. Run the shared normalized server schema.
4. Allowlist form and acquisition values.
5. Canonicalize business payload and calculate `request_digest`.
6. Hash submission key.
7. In one transaction, insert inquiry plus accepted event or return existing inquiry.
8. Commit before success.
9. Schedule Workflow start after commit; failure leaves `pending` for the sweep.

Responses:

- `202 { inquiryId, acceptedAt, duplicate:false }` new acceptance
- `202 { inquiryId, acceptedAt, duplicate:true }` same key/digest
- `409` same key/different digest
- `400/422` malformed/invalid
- `429` abuse/rate limit
- `503` durable acceptance unavailable

Success means only request received. On `503`, show accessible retry plus direct call/text. Emit no `quote_submitted`. Reject every non-2xx before showing success.

## 11. Owner notification runtime

### Workflow

- Input is inquiry ID only; fetch PII after atomic claim.
- Resend idempotency key: `owner-notification/<inquiry_id>`.
- Persist provider ID and redacted events.
- Maximum four attempts: immediate, then about 1 minute, 5 minutes, and 30 minutes.
- Retry network errors, `429` with `Retry-After`, and `5xx`.
- Invalid config/credential/recipient, bounce, suppression, and exhausted attempts are terminal.
- Workflow owns delivery retries; do not add another retry loop.

### Missing-start sweep

Every thirty minutes, protected Vercel Cron finds inquiries `pending` more than five minutes with no `workflow_started_at` and starts Workflow.

- secure with `CRON_SECRET`
- atomically claim start work
- duplicate starts are harmless because claim and Resend key are idempotent
- next Cron invocation retries a failed Cron run
- no PII in route output/logs

### Technical escalation

After terminal owner delivery, send one no-PII technical email to `g@gideonjr.com` with inquiry ID, reason code, code version, and recovery instruction. Key: `technical-alert/<inquiry_id>`.

This is an exception channel, not a healthy recipient. If provider-wide failure blocks it, preserve terminal/Workflow evidence; do not claim an independent alert channel.

### Resend webhook

- verify signature against raw body and reject invalid/stale requests
- dedupe by `svix-id`
- subscribe only to delivered, delivery-delayed, bounced, failed, suppressed
- map into monotonic domain states
- return `2xx` only after recording; otherwise retryable `5xx`
- never log/store full payload or recipient address
- no open/click tracking

## 12. Measurement

Use Vercel Web Analytics custom events and existing Speed Insights. No GA4.

Exact events:

- `call_clicked`
- `text_clicked`
- `quote_started`
- `quote_submitted`

Only two custom properties:

- `event_version: "pass02-v1"`
- `interaction_location` from a fixed allowlist

No PII, form values, inquiry/submission/session/conversion ID, full URL, UTM, or provider ID in analytics.

- Call/text events fire on real link activation and measure intent only.
- `quote_started` fires on first meaningful valid value change per local form lifecycle.
- `quote_submitted` fires once after accepted `202`; duplicate accepted retry does not fire again.
- Analytics is navigation-safe/non-blocking and never delays contact or acceptance.
- Postgres accepted inquiries are authoritative; browser analytics can undercount/noise.

After production verification record event version, Chicago/UTC activation time, deployment ID, and commit. No historical backfill; pre-activation behavior remains unknown.

## 13. Attribution

Freeze on first page load of the local form lifecycle:

- landing path, max 255
- sanitized referrer origin, max 255
- allowlisted `utm_source`, `utm_medium`, `utm_campaign`, max 100 each
- captured timestamp

Store on accepted inquiry and never overwrite. Strip all other query values. No term/content/click IDs/full referrer/session ID. Normalize absent values to documented `direct` or `unknown`. Attribution does not establish booking or revenue.

## 14. Search and public truth

- canonical `https://www.cruzremodelingtx.com/`; verify apex redirect
- truthful title/description from section 4 only
- existing real image for OG; no fabricated asset
- production indexable; previews/non-production noindex/disallow
- production `robots.ts` with sitemap
- homepage-only `sitemap.ts`; omit `lastModified` unless defensible
- no preview leakage and no JSON-LD
- verify/submit Search Console if access permits; otherwise record unavailable evidence

Indexability is not proof of indexing, ranking, traffic, or SEO improvement.

## 15. Accessibility, validation, performance

Implement only V0-supported fixes:

- programmatic labels/error associations, visible focus, correct keyboard order
- named menu controls, main landmark, coherent headings
- AA contrast for normal error/placeholder text
- mobile form/CTA usability at 390 px
- strict reCAPTCHA predicate, server validation, and client non-2xx handling
- Next image optimization/right-sized formats for verified image bottleneck

No redesign of layout, typography, hierarchy, gallery, or animation except for accessibility/measured image delivery.

## 16. Environment and isolation

Expected responsibilities:

- `SITE_URL`, `BUSINESS_PUBLIC_NAME`, `BUSINESS_PHONE_E164`, `BUSINESS_EMAIL_PUBLIC`
- `LEAD_NOTIFICATION_TO`, `LEAD_NOTIFICATION_FROM`, `TECHNICAL_ALERT_TO`
- `DATABASE_URL`, admin/migration credential
- `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`
- `RECAPTCHA_SECRET_KEY`, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`
- `CRON_SECRET`

No GA4 variables or client measurement-epoch variable.

Production and preview use separate Neon branches/databases and recipient config. Preview sends only to Resend test recipients. No server secret under `NEXT_PUBLIC_*`.

## 17. Failure stories

- DB down before commit: `503`, no success/event, call/text fallback.
- Workflow start fails after commit: `202`; pending inquiry recovered by sweep.
- Duplicate retry: same accepted response; no duplicate inquiry/email/submit event.
- Duplicate Workflow start: atomic claim plus Resend key prevent duplicate email.
- Transient Resend failure: Workflow retries.
- Bounce/suppression/permanent failure: terminal receipt plus technical alert.
- Duplicate/out-of-order webhook: dedupe plus monotonic state.
- Analytics down: customer paths continue; data remains missing.
- Godwin offline: no effect.
- Retention task misses a run: next daily run catches expired records.

## 18. Implementation sequence

1. Record branch, production commit, and security-preview divergence; choose correct base.
2. Create branch and preserve V0 evidence.
3. Inspect Vercel/Resend; apply authorized plan decisions within cap.
4. Provision isolated Neon production/preview, roles, migrations, restore/spend controls.
5. Add business config and direct call/text.
6. Minimize form; add shared validation, strict reCAPTCHA, limits, truthful copy.
7. Add two-table schema and transactional/idempotent API.
8. Add Workflow, missing-start sweep, technical alert, signed webhook.
9. Add four-event Web Analytics adapter and first-touch attribution.
10. Add metadata/canonical/robots/sitemap and scoped accessibility/image fixes.
11. Run unit/integration/build/browser/failure/privacy/idempotency tests.
12. Deploy preview with synthetic/test data; verify isolation/failure stories.
13. Complete production gate.
14. Deploy production; do not send synthetic inquiry to Cruz.
15. Verify production safely and record activation epoch.
16. Update canonical packet.

## 19. Acceptance tests

### Build/truth

- base/final commits and security-preview disposition recorded
- install, typecheck, lint, tests, build pass
- exact section 4 facts; no placeholders/unsupported claims
- mobile `tel:`/`sms:` works

### Form/privacy

- required/optional fields match section 7; client/server agree
- limits, allowlists, content type, reCAPTCHA, abuse tested
- privacy notice present; logs/events/analytics inspected for PII
- 180-day deletion and seven-day preview cleanup tested with fixtures

### Persistence/delivery

- one inquiry/accepted event; same key/digest duplicate `202`; changed digest `409`
- transaction rollback clean; raw key absent; acquisition immutable
- Workflow input ID only; atomic claim/stable key prevent duplicates
- four attempts and missing-start behavior provider-safely tested
- signature, duplicate, out-of-order, terminal alert tested
- no synthetic production send to Cruz

### Measurement/search/UI

- four exact triggers; two allowlisted properties; no PII/stable ID/query data
- duplicate acceptance emits no second submit event; DB count is authoritative
- production canonical/indexable; preview noindex; robots/sitemap clean; no JSON-LD
- labels/errors/focus/keyboard/mobile pass
- image payload/Lighthouse compared to V0 without outcome claim

### Autonomy

- healthy operation needs no Gideon action; Cruz uses email/phone only
- every side effect has inquiry event
- customer path independent of analytics, Resend, Search Console, Godwin

## 20. Production gate

- [ ] preview tests/failure stories pass
- [ ] exact public facts match section 4
- [ ] production/preview DB and recipient isolation verified
- [ ] Neon Launch region/restore/spend recorded
- [ ] Vercel Pro confirmed; thirty-minute Cron, Workflow, and custom events available
- [ ] Resend sender/API/webhook/Free quota verified
- [ ] production secrets exist and none is exposed
- [ ] rollback path/current production deployment recorded
- [ ] no PII in logs, analytics, Workflow args, events
- [ ] deploy remains inside authority/cost envelope

If a gate fails, fix it within this contract. Stop only if the fix requires exceeding a provider cap or the $35/month aggregate authorization ceiling, changing nameservers/MX/ownership, inventing a fact, or adding an out-of-scope subsystem.

## 21. Evidence return

Append to the packet:

- base/final commits, branch, PR, deployment ID/URL, changed files/dependencies
- final schema, API/idempotency/retention, and test evidence
- Workflow/retry/sweep/webhook/alert evidence
- plans, region, restore, quota, monthly cost, isolation evidence
- business facts with December 13, 2023 provenance
- events, PII inspection, activation time, measurement limitations
- metadata/robots/sitemap/Search Console state
- accessibility/mobile/performance before/after
- failure stories, Godwin-offline evidence, final decisions/negative facts/divergence

Outputs are not outcomes. No traffic, conversion, SEO, lead, booking, or revenue improvement claim.

## 22. Closed Fable readiness checklist

- [x] Business facts and owner destination have a named primary source and implementation authority.
- [x] Inquiry fields have purpose, required/optional status, and limits.
- [x] PII retention, deletion, access, incident, region, restore, plan, and spend defaults are fixed.
- [x] Repo, provisioning, preview, production, DNS, smoke, fact, and packet permissions are explicit.
- [x] Preview/production isolation is fixed.
- [x] Two-table model is frozen.
- [x] Workflow is sole delivery retry owner; sweep is missing-start recovery only.
- [x] Technical alert destination/content/idempotency/provider-wide limitation are explicit.
- [x] Submission key, digest, duplicate, transaction, and `202` semantics are frozen.
- [x] Customer success/failure/fallback is explicit.
- [x] Aggregate analytics and four events are fixed without join IDs.
- [x] Search uses verified facts only; JSON-LD is omitted.
- [x] Resend Free minimum and repair authority are fixed.
- [x] Vercel, Neon, and Resend floors, variable drivers, free-tier limits, controls, caps, and migration paths are explicit.
- [x] Vercel Pro and Neon Launch are authorized within the $35/month aggregate ceiling.
- [x] Godwin, Twilio, CRM/outcomes, dashboards, ad IDs, tracking, recurring reports stay out.
- [x] Evidence separates implementation, behavioral baseline, future outcomes.
- [x] This dossier incorporates the hostile-audit corrections and is canonical.

## 23. Canonical decisions

- **D-024:** December 13, 2023 Cruz intake is approved Pass 02 fact source; age remains explicit.
- **D-025:** Two tables only: `inquiries`, `inquiry_events`.
- **D-026:** Neon Launch `us-east-2`, Vercel database-facing runtime in `cle1`, seven-day restore, preview/production isolation.
- **D-027:** Workflow solely retries email; thirty-minute Cron only recovers missing starts. The interval avoids the ten-minute Neon wake-up tax.
- **D-028:** Resend Free sends to Cruz; terminal technical alert to `g@gideonjr.com`; no Twilio.
- **D-029:** Vercel Web Analytics replaces GA4; no cookies added by the site, visitor/session IDs, or analytics/DB joins.
- **D-030:** Inquiry PII deletes after 180 days; preview synthetic data after seven days/verification.
- **D-031:** Outcome/status/value schema remains absent until separately approved.
- **D-032:** JSON-LD omitted; factual metadata/canonical/robots/sitemap define discoverability work.
- **D-033:** Expected invoice $23.50-$25/month; recurring authorization ceiling $35/month allocated Vercel $25, Neon $10, Resend $0. No provider may auto-upgrade.
- **D-034:** Production deploy authorized after gate; synthetic production email to Cruz prohibited.
- **D-035:** Vercel Pro is the commercial hosting floor, not a convenience choice; Neon Launch buys the seven-day restore requirement; Resend remains Free.
- **D-036:** Provider-specific Workflow, Cron, email, analytics, and database details stay behind replaceable seams; Postgres and inquiry receipts remain portable truth.

Reaffirmed: Godwin never gates customer path; `quote_submitted` means durable acceptance only; no historical behavioral baseline exists.

## 24. Remaining negative facts

- Business facts are owner-supplied in 2023, not reconfirmed in 2026.
- No historical behavioral baseline, AI operator, Godwin worker, CRM, or outcome loop exists.
- Clicks do not prove calls/texts/leads/bookings/revenue.
- Resend delivery does not prove Cruz read email.
- Site deletion cannot remove mailbox copies or override provider retention.
- Technical alert uses Resend and is not independent of provider-wide Resend failure.
- Neon's spending limit is alert-only; Vercel's enforceable pause would take the customer site offline. The $35 ceiling is therefore an approval boundary backed by resource ceilings and alerts, not a guaranteed hard invoice stop.
- Search Console may be unavailable; indexability does not prove indexing/ranking.
- No post-change outcome exists before implementation and observation.

## 25. Fable stop rule

Do not pause for decisions already made. Use repository judgment only for filenames, library fit, and implementation details preserving these contracts.

Stop only if primary evidence shows completion requires:

- inventing/contradicting a business fact
- exceeding a provider cap or the $35/month aggregate authorization ceiling
- changing nameservers, MX, registrar, or ownership
- sending a synthetic production inquiry to Cruz
- adding Godwin, Twilio, CRM/CMS, AI operator, or another persistent subsystem
- weakening durable acceptance, privacy, idempotency, or no-false-success

Otherwise implement, verify, deploy, document, and close Pass 02.

## 26. Primary sources

- Cruz intake: `https://docs.google.com/spreadsheets/d/1gkwFxRU2VyrYnNyAQG12qKRcPtZJ2BjoR98yhXgWPak/edit`
- Production baseline: `https://github.com/gideonibemerejr/cruz-remodeling/tree/79b3d52c74d971980fde68601f688ff20729ee2a`
- Vercel Web Analytics privacy/custom events/pricing: `https://vercel.com/docs/analytics/privacy-policy`, `https://vercel.com/docs/analytics/custom-events`, `https://vercel.com/docs/analytics/limits-and-pricing`
- Vercel commercial plans/pricing/spend controls: `https://vercel.com/pricing`, `https://vercel.com/docs/plans/hobby`, `https://vercel.com/docs/pricing`, `https://vercel.com/docs/spend-management`
- Vercel Workflow/Cron limits: `https://vercel.com/workflows`, `https://vercel.com/docs/cron-jobs/manage-cron-jobs`, `https://vercel.com/docs/limits`
- Neon pricing/restore/spending-limit behavior: `https://neon.com/pricing`, `https://neon.com/docs/manage/projects`, `https://neon.com/blog/introducing-organization-spending-limits`
- Resend pricing/quota/idempotency/webhooks: `https://resend.com/docs/knowledge-base/what-is-resend-pricing`, `https://resend.com/docs/knowledge-base/account-quotas-and-limits`, `https://resend.com/docs/dashboard/emails/idempotency-keys`, `https://resend.com/docs/webhooks/introduction`
- Google canonical/sitemap: `https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls`, `https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap`
