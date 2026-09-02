---
name: Cruz Remodeling
description: A restrained editorial archive built around real, contextual project evidence.
colors:
  ground: "#eeeae1"
  paper: "#faf8f3"
  ink: "#171817"
  muted-ink: "#67645e"
  rule: "#c8c1b4"
  brick: "#9b3e2a"
  brick-dark: "#783021"
  image-placeholder: "#d8d2c7"
  dark-rule: "#50504d"
  dark-muted: "#bdb8ae"
  error: "#9f241f"
typography:
  display:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
    fontSize: "clamp(3.25rem, 6.1vw, 6.5rem)"
  displayMobile:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(3rem, 14vw, 4.6rem)"
  projectDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(3.5rem, 7vw, 7rem)"
  projectDisplayMobile:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(3.2rem, 16vw, 5rem)"
  sectionDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(2.8rem, 5vw, 5.4rem)"
  detailSectionDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(2.5rem, 5vw, 5rem)"
  actionDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(2rem, 4vw, 4rem)"
  cardDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "clamp(1.6rem, 2.8vw, 2.75rem)"
  serviceDisplay:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "1.8rem"
  brand:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "1.6rem"
  brandCompact:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "1.25rem"
  footerBrand:
    fontFamily: '"Cal Sans", "Arial Narrow", sans-serif'
    fontSize: "1.5rem"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  bodyLarge:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1.2rem"
  bodySupporting:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1.1rem"
  introduction:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)"
  cardBody:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.9rem"
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.08em"
  evidenceLabel:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.68rem"
  detailLabel:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.7rem"
  compactLabel:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.72rem"
  interfaceSmall:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.82rem"
  caption:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.8rem"
rounded:
  square: "0"
spacing:
  gutter: "clamp(1rem, 2.6vw, 2.75rem)"
  section: "clamp(5rem, 9vw, 9rem)"
  field: "0.7rem 0.8rem"
  action: "1rem 1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "{spacing.action}"
  button-primary-hover:
    backgroundColor: "{colors.brick-dark}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "{spacing.action}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0.78rem 1rem"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.field}"
    height: "3.1rem"
---

# Design System: Cruz Remodeling

## Overview

**Creative North Star: "Documented Work"**

Cruz Remodeling presents itself as a calm, factual project archive. The visual system gives mixed-quality phone photography dignity through scale, sequence, measured cropping, captions, and quiet editorial typography instead of disguising it with luxury styling or decorative effects.

The interface is spacious but practical: large display headlines establish confidence, thin rules organize evidence, and compact labels clarify what the visitor is seeing. Brick red is reserved for contact, focus, and decisive action. The public homepage and project details share this world; Studio and content-operations interfaces do not inherit it.

**Key Characteristics:**

- Real project imagery is the visual authority.
- Warm paper neutrals and near-black ink create an archival, residential character.
- Thin rules, square corners, and asymmetric grids provide structure without decoration.
- Labels and captions distinguish verified stages and context.
- Direct call, text, and inquiry actions remain obvious, especially on mobile.

## Colors

The palette feels warm, utilitarian, and editorial, with one restrained masonry-colored accent.

### Primary

- **Brick Action:** Used sparingly for primary inquiry actions, focus indicators, selection, and active emphasis.
- **Deep Brick:** The darker interaction state for brick actions.

### Neutral

- **Warm Ground:** The page canvas and dominant archive field.
- **Clean Paper:** Raised form surfaces and light text on dark or brick fields.
- **Near-Black Ink:** Primary copy, structural dark sections, and strong rules.
- **Weathered Ink:** Supporting copy, captions, and secondary context.
- **Plaster Rule:** One-pixel dividers, label leaders, and section boundaries.
- **Dark Rule / Dark Muted:** Structural and secondary tones used only on near-black sections.
- **Photo Placeholder:** A quiet neutral behind images while they load or when their bounds are visible.
- **Field Error:** Validation text only; it is not a decorative accent.

**The One Accent Rule.** Brick red is the only chromatic interface accent and should remain scarce enough that contact and focus states are unmistakable.

## Typography

**Display Font:** Cal Sans (with Arial Narrow and sans-serif fallbacks)
**Body Font:** Arial (with Helvetica and sans-serif fallbacks)

**Character:** Cal Sans supplies broad, plainspoken editorial presence while Arial keeps factual copy, labels, controls, and captions direct and familiar. The pairing should feel documented, not branded for spectacle.

### Hierarchy

- **Display:** Regular Cal Sans with tight tracking and a compressed line height. Homepage and project-detail headlines scale fluidly from roughly 3rem to 7rem and stay short.
- **Section Headline:** Regular Cal Sans, fluidly scaled from roughly 2.5rem to 5.4rem, usually aligned with supporting context across a rule.
- **Card Title:** Regular Cal Sans, fluidly scaled from roughly 1.6rem to 2.75rem.
- **Body:** Regular Arial at 1rem and 1.5 line-height; supporting introductions are slightly larger and constrained to about 28–32rem.
- **Label:** Bold Arial around 0.68–0.78rem, uppercase where it denotes navigation, evidence stages, metadata, or factual bands, with generous tracking.

**The Plain Evidence Rule.** Captions and metadata use the body face, never display type, so descriptive context reads as evidence rather than promotion.

## Layout

The public shell is centered and capped at 96rem. A fluid gutter (`clamp(1rem, 2.6vw, 2.75rem)`) governs header, sections, factual bands, and project pages. Major homepage sections use a generous fluid vertical rhythm, while image groups use tighter gaps so photographs read as a sequence.

Desktop layouts are deliberately asymmetric: the homepage evidence row uses unequal columns aligned at the bottom; project cards form a two-column stagger; galleries use a 12-column field with occasional centered, wider images. The system respects each image's role and available quality rather than forcing all evidence into a uniform collage.

At widths below 62rem, navigation collapses and dense information grids simplify. Below 46rem, multi-column editorial layouts become single-column; the evidence sequence becomes a horizontally scrollable, snap-aligned row with 82vw panels; project cards lose their stagger; before/after pairs stack; and galleries become a single natural-ratio column. Call remains effortless in the compact header, text and inquiry remain prominent immediately below, and controls expand to full width where useful.

**The Sequence Before Symmetry Rule.** Preserve the readable order and truth of photographs before optimizing for equal dimensions or a perfectly balanced grid.

## Elevation & Depth

The system uses no shadows. Depth comes from tonal fields, image scale, one-pixel rules, and the contrast between warm ground, clean paper, near-black service/inquiry sections, and brick actions. Images sit flush in their frames; surfaces must not float like generic cards.

**The Flat Archive Rule.** Never introduce drop shadows, glass effects, gradients, or simulated material layers to make project evidence feel more premium.

## Shapes

Corners are square throughout. Buttons, inputs, cards, image frames, and content surfaces use zero radius. Thin borders and clipped image bounds provide the recurring geometry; full-width rules and label leaders create continuity across irregular content.

## Components

### Buttons and Contact Actions

- **Primary:** Square brick field with paper text, bold body typography, generous horizontal space, and an arrow or direct action label. Hover darkens to Deep Brick.
- **Outlined:** Transparent, square, one-pixel Ink border; used for compact direct actions such as text.
- **Text Link:** Bold and compact, optionally paired with a simple line icon. Hover uses an underline rather than a color flourish.
- **Focus:** Every interactive element receives a three-pixel Brick outline with a four-pixel offset.

### Cards / Containers

Project cards are flat and borderless. Their imagery is the card surface; a strong top rule introduces a two-column copy block beneath it. Images use a restrained 1.5% scale on hover. Service items remain square cells separated by one-pixel dark rules on an Ink field.

### Inputs / Fields

Fields use a transparent background, square corners, a one-pixel neutral border, and a minimum height of 3.1rem. Focus shifts the border to Brick and adds a two-pixel Brick outline with a one-pixel offset. Textareas resize vertically. Validation messages use Field Error and remain adjacent to the field.

### Navigation

The desktop header is a three-part grid: brand, uppercase navigation, and direct contact. Navigation is compact, bold, and widely tracked; hover underlines. Below 62rem the central navigation disappears, preserving the brand and contact path rather than compressing links into an ornamental menu.

### Evidence Sequence

Each photograph is introduced by a semantic stage label—Before, After, or Completed—and a thin extending rule. A verified before/after pair may lead the sequence; otherwise independent completed photographs remain labeled as such. Desktop images use measured, unequal heights and bottom alignment. Mobile preserves order with horizontal scroll and snap. Hover zoom is subtle, and reduced-motion preferences effectively remove it.

### Before / After and Project Gallery

Project detail inherits the same stage language. Verified before/after images appear as a two-column pair with a shared caption and stack on mobile. General galleries preserve natural image height, allow alternating widths on desktop, and collapse to one column on mobile. Captions describe verified visible context only.

## Do's and Don'ts

### Do:

- **Do** let real project photographs carry the page, including imperfect or irregular documentation when it is truthful and useful.
- **Do** use stage labels only when the relationship is verified; otherwise label imagery Completed or present it as a gallery.
- **Do** keep weak or low-resolution images in smaller supporting roles and let stronger images earn larger moments.
- **Do** use CMS hotspot data, natural ratios, measured crops, and concise captions to protect visible subject matter.
- **Do** retain square forms, warm neutral fields, thin rules, and the single brick action accent across public project surfaces.
- **Do** keep all information and actions understandable without hover or motion.

### Don't:

- **Don't** imply that unrelated photographs form a matched transformation.
- **Don't** invent locations, dates, scopes, claims, captions, or image meaning that has not been confirmed.
- **Don't** force every photograph into one crop, ratio, or scale regardless of quality and orientation.
- **Don't** introduce rounded cards, drop shadows, gradients, glass effects, decorative collage, simulated tape, handwriting, or scrapbook motifs.
- **Don't** drift into generic luxury-contractor styling or claim-heavy marketing sections.
- **Don't** apply this customer-facing visual world to Sanity Studio or content-operations UX.
