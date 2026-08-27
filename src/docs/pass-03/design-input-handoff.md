# Cruz Remodeling Pass 03 — CMS design-input handoff

Status date: 2026-08-27

## Epistemic status

- **CONFIRMED:** phone `281-727-8247`; email `cruzremodeling77@hotmail.com`; experience `25+ years`; Cruz wants family-operable editing without developer dependence.
- **INHERITED / UNVERIFIED:** all historical homepage copy, exact extended business name, slogan, service list, service area, process, quote language, FAQs, project narratives, and existing SEO descriptions.
- **NEEDS OWNER CONFIRMATION:** preferred public name; actual service catalog and order; service area; approved homepage message and CTA; project grouping, scope, title, location/date, image provenance/permission, and captions; social links; logo/brand status; replacement-site metadata.

## Final schema shape

- `siteSettings` singleton (“Business Info”): business name, phone, email, experience, optional short description, embedded default SEO.
- `homepage` singleton: headline, short introduction, main contact-button label, ordered service references, ordered project references, embedded SEO.
- `service`: name, slug, optional factual summary, representative image with required alternative text.
- `project`: title, slug, optional owner-confirmed summary, service references, ordered image gallery with required alternative text and optional captions.
- `seo` embedded object: optional page title, search description, sharing image and required alternative text.

There is no page-builder array. The schema describes content meaning; layout, responsive behavior, visual hierarchy, and design-system behavior remain code-owned.

## Studio structure and workflow

The embedded Studio lives at `/studio` and retains Sanity authentication. It is absent from public navigation, excluded from the sitemap, marked `noindex` by `next-sanity`, and disallowed by production robots rules.

Top-level editing tasks are:

1. **Business Info** — update the public phone, email, experience wording, business name, and default metadata.
2. **Homepage** — edit the replacement-site message and choose/order featured services and projects.
3. **Services** — add or edit reusable service records.
4. **Projects** — add or edit projects, select related services, upload/reorder images, and provide image descriptions.

Singleton creation, deletion, and duplication are constrained. Developer query tools are intentionally omitted from the operator navigation.

## Seed inventory

The checked-in seed operation publishes only the confirmed Business Info record. It creates the Homepage, four service records, and four image-backed project records as **drafts** for owner review. It runs through the authenticated Sanity CLI; `SANITY_API_WRITE_TOKEN` remains an optional CI alternative.

Draft services:

- Bathroom remodeling
- Kitchen remodeling
- Entry doors
- Wood fencing

These labels are derived from visible image subject matter, not treated as confirmed offerings. They must remain drafts until Cruz confirms the service catalog.

Draft project sets:

- Bathroom photo set — owner details needed
- Kitchen photo set — owner details needed
- Entry door photo set — owner details needed
- Wood fence photo set — owner details needed

Descriptions and captions are intentionally empty. Alternative text describes only what is visibly present.

## Strongest inspected project imagery

- `src/assets/images/bathrooms/bathroom-1.jpg` — strongest wide bathroom image; double vanity and shower context.
- `src/assets/images/bathrooms/bathroom-18.jpg` — visually distinct second bathroom treatment.
- `src/assets/images/kitchens/kitchen-2.jpg` — strongest broad kitchen cabinetry/counter view.
- `src/assets/images/kitchens/kitchen-1.jpg` — useful secondary cabinet/backsplash view.
- `src/assets/images/doors/doors-1.jpg` — strong centered entry-door image.
- `src/assets/images/fencing/fencing-24.jpg` — clearest inspected completed fence overview.

The repository also contains much larger bathroom, exterior/deck, fence, cabinet, and door sets. File presence and visible subject are verified; ownership, project grouping, location, chronology, and publication permission remain unresolved.

## Operator constraints

- One Next.js deployment and one editing route.
- Sanity project membership is the authentication boundary; no custom admin auth.
- Phone, email, homepage basics, services, projects, images, alt text, and basic metadata must be editable without code.
- Editors select and order content; they do not choose layouts, colors, breakpoints, or component variants.
- Unverified content stays empty or draft.

## Pass 02 pieces that should survive replacement design

- Durable inquiry acceptance, idempotency, Postgres event trail, Workflow/Resend delivery and recovery.
- Existing inquiry validation, privacy/retention behavior, reCAPTCHA and failure handling.
- Native call/text behavior and aggregate click/form analytics.
- First-touch attribution boundaries.
- Production-aware canonical metadata, robots, sitemap, and preview noindex behavior.
- Existing unit/integration tests and operational documentation.
- Image optimization utility and reusable contact/analytics adapters where the new UI needs them.

## Historical frontend elements safe to discard after design approval

The current section sequence, copy, section IDs, Swiper hero, about collage, service-card taxonomy, four-step process, category-modal gallery, pricing/quote card, CTA compositions, FAQ set, and header/footer IA have no current canonical authority. Their visuals and component boundaries may be removed. Preserve only code that fits the approved replacement design or the infrastructure list above.

## IA/content relationships to test next

- Homepage selects a small set of services and projects rather than duplicating their content.
- Projects may be the strongest proof surface, with services acting as filters/related context rather than forced page sections.
- Business trust may need a compact confirmed-facts treatment (`25+ years`, direct phone/email) instead of an inherited About section.
- The inquiry surface should remain available across the replacement experience without dictating a dedicated Contact-section layout.
- Test whether service detail routes are justified by owner-provided depth; do not create thin pages merely because slugs exist.

## Consequential implementation decisions

- Embedded Studio was chosen by product direction despite Sanity's general standalone recommendation; the tradeoff is a larger/slower Next.js build in exchange for one deployment and one operator destination.
- Public chrome moved into a `(site)` route-group layout so `/studio` does not load the historical header, footer, animations, reCAPTCHA provider, or public analytics. Public rendering remains unchanged.
- `next-sanity@11.6.13` and `sanity@4.22.0` are pinned to the existing Next 15 / React 19 base. Current Sanity 5 required React 19.2 APIs and was rejected rather than widening this pass into a framework upgrade.
- The public frontend does not fetch Sanity content in Pass 03. That connection belongs to the approved replacement design implementation.

## Activation and verification gaps

- Dedicated Sanity project `Cruz Remodeling` (`bavbggk9`) was created under the `Gideon Ibemere, Jr` organization. Existing projects were not reused or modified.
- Dataset `production` is public: published marketing documents are anonymously readable, while drafts and writes remain authenticated.
- Credentialed Sanity CORS origins are configured for the embedded Studio at `http://localhost:3000` and `https://www.cruzremodelingtx.com`; Sanity's existing `http://localhost:3333` origin remains.
- Seed execution is verified in Content Lake: one published `siteSettings`, one draft `homepage`, four draft services, and four draft projects with six total project-image placements. Connected schema validation reports zero errors and zero warnings.
- Production build passes. `NEXT_PUBLIC_SANITY_PROJECT_ID=bavbggk9` and `NEXT_PUBLIC_SANITY_DATASET=production` are configured for the Vercel Production environment. Deployment `dpl_3f4iZFNcQcKyqJZ6F71DrEekq2zm` is live at `https://www.cruzremodelingtx.com`; `/studio` returns `200`, carries the editor title and `noindex`, and does not render the missing-configuration fallback.
- Pass 02 database integration tests require `DATABASE_URL`, which is unavailable in this session. The non-database suite passes 24/24.
- Production dependency audit reports 32 advisories, including one critical advisory in historical `swiper@11`, multiple advisories against Next 15.3.8, and breaking-fix paths through Workflow/Sanity dependencies. No automatic upgrade was applied because those fixes change frontend or durable-inquiry runtime boundaries and require a separate upgrade pass.
