# Prism — Pendo Design System

Prism is Pendo's internal design system. This project is a portable, cross-brand recreation of it — colors, type, iconography, components, and a working UI kit — suitable for mocking, prototyping and producing branded visual artifacts for Pendo.

> "Core colors we use for the platform. Flexible, functional and fun! Follow these standards to ensure that our colours always set us apart from the crowd and ensure Pendo always looks like Pendo!" — Prism, Platform Core

---

## About Pendo

Pendo is a **product experience platform**. It unifies quantitative analytics (clicks, sessions, funnels) with qualitative insights (in‑app guides, NPS, session replay) so product and design teams can understand, guide, and improve user journeys. Core surfaces include Analytics, Guides, Roadmaps, Feedback, Session Replay, Orchestrate, and the app-builder "App Engine".

### Products represented in this kit
- **Pendo App (product)** — the authenticated web platform where PMs/designers analyze usage, build in‑app guides, manage roadmaps. *This UI kit focuses here.*
- **Brand / marketing surfaces** — covered implicitly via logo + brand color tokens.

---

## Sources

- **Figma file:** `🌈 Prism.fig` — mounted as a virtual filesystem during generation. Full pages enumerated in the file manifest: Cover, FOUNDATIONS (Colors, Typography, Icons, Illustrations, Pendo-logo), COMMON-COMPONENTS (Buttons, Cards, Inputs, Tables, Modals, Tabs, Toasts, Tags, Alert Banners, etc.), APPENGINE-COMPONENTS, PLG/Upgrade templates, Segments list, VDS, Cursors, prototyping playground.
- **Codebase (reference):** `pendo-io/frontend` (GitHub). Not bulk-imported; browse on demand.
- **Brand inspiration / source of truth:** Figma cover page ("Prism" wordmark, rainbow chevron, primary pink).

> The JSX in the Figma VFS is pseudocode reconstructed from the binary. Numeric values (color, spacing, type size) are reliable; layout pseudocode may not compile. This kit treats JSX values as truth and uses `fig_screenshot` only for orientation.

---

## Content fundamentals

Pendo's voice is **confident, direct, and warm** — a product tool that respects its user's time but isn't afraid to use personality. The product-area copy is pragmatic ("Create guide", "No pages or features tagged"); the brand and marketing copy is a bit brighter ("Flexible, functional and fun!").

**Tone**
- Grounded & informative, with quiet wit. Analytical but approachable.
- Second person ("you", "your app"). Sentences read like a helpful colleague, not a manual.
- Plain business English. No jargon unless it's product-specific ("segment", "page", "feature", "guide").
- Light, genuine enthusiasm is fine ("Follow these standards to ensure Pendo always looks like Pendo!"). Excessive punctuation, exclamations, or slang is not.

**Casing**
- **Sentence case** for UI labels, buttons, page titles, menu items. ("Create guide", not "Create Guide".)
- **ALL CAPS** is used sparingly for category labels in the Figma documentation (e.g. `REGULAR / SMALL / MINI`) — not in the product UI itself.
- Nav items and section headers: sentence case.
- Proper nouns — Pendo, App Engine, Pendo Free, Pendo Adopt — are capitalized.

**I vs. you**
- **You / your**. Product speaks directly to the user. ("Your trial ends in 7 days." "Show me what's new.")
- Never "we" in product UI. "We" appears only in brand/marketing/docs copy ("We use two sans serif fonts…").

**Emoji**
- Rare in product UI. Used playfully in internal Figma organization (the 🌈 prefix on documentation frame names, 🎨 on the cover). Do not sprinkle emoji through product copy or marketing.
- Reactions and roadmap-status glyphs may use emoji where they represent a specific affordance, not decoration.

**Examples (verbatim from Figma)**
- "Core colors we use for the platform. Flexible, functional and fun!"
- "A button is a clickable element which communicates that users can trigger an action."
- "Pendo brand color palette. Currently used mainly in brand assets."
- "Icons are an essential part of visual communication across our platform."

**Numbers & units**
- Metrics are the star. Large type, monospaced or tabular lining, tight to the label. Percent changes use ▲/▼ (or up/down arrows) color-coded green/red.

---

## Visual foundations

Prism reads as **clean, confident, slightly playful.** It draws from enterprise SaaS conventions (restrained radii, high whitespace, neutral grays) and layers in strong brand color — a hot pink ("Pank"), deep purples, and a teal primary — plus Sora for display moments.

### Colors
- **Brand palette:** Pank `#ff4876` (primary accent), Blurple `#4546e0`, Deep Purple `#17044a`, Off-black `#060119`, Mid-gray `#c6c1db`.
- **Product primary:** **Teal-70 `#1a7f93`** — all primary buttons, links, focus rings in the product.
- **Grays:** 12-step scale from `#ffffff` (gray-0) → `#1c1d23` (gray-100). Body text is `#2a2c35`. Cards sit on `#ffffff`; page background in the app is `#f4f4f7`.
- **Accents:** blue, green, yellow, orange, red, purple, magenta — each with a `-5` (tint) and `-70` (primary) anchor, plus darker steps for contrast.
- **Data viz:** a categorical sequence anchored on deep blue → purple → teal → amber → green → magenta. Tint variants exist for chart fills.
- **Semantic:** success = green `#009855`, danger = red `#ce0000`, warning = yellow `#dba211`, info = blue `#028cc2`.

### Type
- **Sora** — display font, used for headlines, page headers, and the "Prism" / hero wordmarks. Bold 88px for hero type, semibold 36px for section titles.
- **Inter** — workhorse font for every UI label, body paragraph, and data row. Semibold 14.222px for button labels and h6, regular 14.222px / 16px for body.
- **Monaco** — monospaced accent for design-token names (e.g. `$gray-0`). Blurple color `#4546e0`.
- **Modular scale:** base 16, ratio **1.125** (major second). Explicitly documented: "Heading styles and scales using the modular major second scale (8:9 / multiplier 1.125x)".

### Backgrounds & imagery
- Solid neutrals dominate. Pages are white or gray-5. No grain, no photographic noise, no full-bleed photography in product.
- **Marketing/brand** surfaces may use full-bleed on-brand photography with a cool/slightly-warm, natural tone; bright Pank accents on top.
- **Illustrations:** "Spot illustrations" and "Mini spot illustrations" are flat geometric compositions using brand colors (pank, purple, teal) with soft shapes — think Ellipse/Rectangle/Vector primitives; abstract, not narrative. Used for empty states and paywalls.
- A signature **rainbow gradient** (blurple → magenta → orange → pank) appears on the cover and some brand assets. Used *very* sparingly.

### Animation
- Subtle, functional. Fades (150–200ms), short scale pops on press (~0.96), easing on `ease-out` or `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- No bouncing, no spring overshoot on UI. Success check marks may animate draw-on.
- Data-vis charts may animate bar/line entry on mount (400ms, staggered).

### Hover states
- **Primary buttons:** darken fill ~8% (teal-70 → teal-80).
- **Secondary/tertiary buttons:** fill with `gray-10` or `teal-5` tint; border unchanged.
- **Rows / menu items:** pale teal `#ebfafd` (teal-5) background.
- **Links:** add underline (2px offset).

### Press / active
- ~0.96 scale OR a 2% darker fill. Never both.
- No press offset (no "button pushes down").

### Borders
- 1px solid `#dadce5` (gray-30) is the default.
- Inputs: 1px border, 4px radius. Focus: 2px teal ring + 3px rgba halo.
- Card borders often omitted in favor of shadow on the product canvas; on documentation surfaces cards use a 1px gray-30 border *and* a soft shadow.

### Shadows (elevation)
- Subtle, warm-purple undertone (`rgba(23, 4, 74, 0.06–0.14)`) rather than pure black.
- 4-step scale: `xs` (hairline), `sm` (resting card), `md` (menu/dropdown), `lg` (modal), `xl` (toast/popover over content). Plus a dedicated `focus-ring`.

### Transparency & blur
- Used sparingly. Modal scrim: `rgba(6, 1, 25, 0.5)` (brand off-black). No backdrop-filter blur in core UI.
- Hover overlays on images: `rgba(0,0,0,0.17)` (observed in Figma shadow metadata).

### Corner radii
- **3px** — buttons (the defining Prism detail: crisp, not pill-shaped, not square).
- **4px** — inputs, cards, tags.
- **8–12px** — modals, large cards, feature tiles.
- **15px** — hero containers / documentation frames.
- **pill (999px)** — status chips, avatars.

### Cards
- White background, 1px `gray-30` border OR soft `shadow-sm`, 4–8px radius. Padding 16–24px. Titles in Inter semibold 16–18px; meta text in gray-70.
- Media-cards and action-cards may have an icon slot top-left and a trailing chevron.

### Layout
- Product uses a fixed **left sidebar** (dark, ~56–240px collapsed/expanded) + top app bar.
- Canvas area: max content width ~1400px, 24–80px page padding.
- Generous whitespace. Grids of 12; 8px base.

---

## Iconography

> From Figma: *"As a base icon set we use Lucide Icons which is a fork of feather icons by Cole Bemis. Any custom icons we create must follow this style."*

- **Primary icon set: [Lucide](https://lucide.dev/)** (fork of Feather). Stroke-based, 2px stroke, 24px viewBox, round line caps. We link Lucide from CDN (`https://unpkg.com/lucide@latest`) rather than shipping SVGs — it mirrors production.
- Common sizes in UI: **12px** (meta/cell), **16px** (default), **24px** (navigation).
- **Custom icons** (product-area-specific — e.g. Guides, Roadmaps, Session Replay) match Lucide's stroke style exactly.
- **Emoji:** not used for UI affordances. Occasionally used internally in Figma frame names (🌈, 🎨). Do not use them in product UI.
- **Unicode glyphs as icons:** avoid. Use Lucide.
- **Product logo:** `assets/pendo-logo-*.svg` — primary (wordmark + chevron), secondary (chevron only), available in black / white / pink.

---

## Substitutions flagged to user

1. ~~**Sora & Inter** substituted from Google Fonts.~~ **Resolved** — real TTF files now self-hosted in `fonts/` and loaded via `@font-face` in `colors_and_type.css`.
2. **Monaco** (used for token chips in Figma) — Monaco is Apple-bundled and not freely distributable. We fall back to `Roboto Mono` from Google Fonts, which is visually close at small sizes. **Flag:** if the team has an approved Monaco license or prefers a different mono, swap it in `colors_and_type.css` → `--font-mono`.
3. **Lucide icons** — CDN-linked. If the team ships a locally-bundled Lucide build or custom icon font, swap to that source.

---

## Repository index

```
/
├── README.md                      — this file
├── SKILL.md                       — Agent Skill metadata for reuse in Claude Code
├── colors_and_type.css            — base tokens + semantic CSS vars (single source)
├── assets/                        — logos, brand SVGs, illustrations
├── preview/                       — Design System tab cards (small specimens)
├── ui_kits/
│   └── pendo_app/                 — Pendo product UI kit
│       ├── README.md
│       ├── index.html             — clickable prototype
│       └── *.jsx                  — Sidebar, TopBar, Button, Card, Table, StatCard, Badge, Modal, etc.
```

See each folder's README for details. The `preview/` files are small HTML specimens registered for the Design System tab; they are not meant to be viewed directly.

---

## Caveats / known gaps

- **Brand fonts self-hosted.** Inter + Sora TTFs live in `fonts/` and load via `@font-face`. Roboto Mono (used for token chips) still pulls from Google Fonts.
- **Illustrations** — the Figma file contains ~70 spot illustrations. This kit does not copy them all; a representative sample can be pulled in later as needed.
- **Dark mode** — tokens are defined but light mode is the canonical surface for this kit's examples.
- **Prism Figma icons** — we defer to the Lucide CDN rather than mirroring every custom icon; the few product-area-specific icons that differ would need to be imported individually.
