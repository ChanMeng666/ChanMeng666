# Chan Meng — Style Reference
> Atelier — a studio catalogue on warm paper

**Theme:** light

Chan Meng's brand reads like the catalogue of a calm design studio. Warm paper (`#f8f7f2`) under a faint drafting grid, soft panel cards (`#f1f1ee`) with generous 32px corners, and near-black ink with a graphite second voice. One signal orange (`#fc5000`) carries the primary action and may set a large centred headline. Full-bleed tonal bands (ember, moss, sand) carry the loudest feature moments. One grotesk family does everything: Geist Bold with tight negative tracking for display, Geist for reading, Geist Mono for eyebrows and data. Flat, except the one float shadow under a floating nav.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Paper | `#f8f7f2` | `--color-paper` | Page background under the drafting grid |
| Panel | `#f1f1ee` | `--color-panel` | Soft cards, quiet buttons, the nav capsule |
| Sheet | `#ffffff` | `--color-sheet` | Lifted sheet: tables, media frames, inputs |
| Ink | `#030303` | `--color-ink` | Headings, body, the black button, strong rules |
| Graphite | `#6b6b6b` | `--color-graphite` | Subheads, meta, captions |
| Signal Orange | `#fc5000` | `--color-signal-orange` | Primary fill, accent rules, large headlines |
| Oxblood | `#611018` | `--color-oxblood` | Ember duo: the deep card on an orange band |
| Moss | `#5e6220` | `--color-moss` | Moss duo: the band |
| Chartreuse | `#e5f14e` | `--color-chartreuse` | Moss duo: the bright card; highlight, tags |
| Sand | `#e9ddc3` | `--color-sand` | Warm alternate panel, photo mats |
| Cyber Violet | `#524ae9` | `--color-cyber-violet` | Play: the monkey's props and confetti, a diagram series |
| Pixel Glare | `#f5f28e` | `--color-pixel-glare` | Play: the monkey's props and confetti, a diagram fill |

### Tonal duos

| Duo | Band | Card | Headline | Body |
|---|---|---|---|---|
| Ember | `#fc5000` | `#611018` | `#f8f7f2` | `#fc5000` |
| Moss | `#5e6220` | `#e5f14e` | `#030303` | `#030303` |
| Sand | `#e9ddc3` | `#ffffff` | `#030303` | `#6b6b6b` |

## Tokens — Typography

### Geist Bold — `--font-display`
- **Role:** Display, headings and stat numbers: Geist Bold, mixed case, tight negative tracking, line-height ≈1. The studio-catalogue voice.
- **Note:** Geist is OFL (Vercel × basement.studio); static TTFs vendored in cv/fonts from the geist npm package 1.9.2. The free stand-in for KMR Waldenburg, the face rayon.design uses.

### Geist — `--font-body-sans`
- **Weights:** 400, 500, 600
- **Role:** Body, navigation, labels: Geist 400 for reading, 500 for UI, 600 for card titles.

### Geist Mono — `--font-mono`
- **Role:** Eyebrows, datestamps, paths, version numbers, figures in tables.

### Type Scale

| Role | Size | Weight | Line Height | Letter Spacing | Token |
|------|------|--------|-------------|----------------|-------|
| display-xl | 88px | 700 | 0.97 | -0.035em | `--text-display-xl` |
| display | 72px | 700 | 0.97 | -0.03em | `--text-display` |
| display-lg | 56px | 700 | 1 | -0.025em | `--text-display-lg` |
| h-1 | 48px | 700 | 1 | -0.02em | `--text-h-1` |
| h-2 | 36px | 700 | 1 | -0.02em | `--text-h-2` |
| h-3 | 24px | 700 | 1.1 | -0.01em | `--text-h-3` |
| body | 16px | 400 | 1.5 | — | `--text-body` |
| body-lead | 20px | 400 | 1.4 | -0.005em | `--text-body-lead` |
| meta | 14px | 500 | 1.3 | — | `--text-meta` |
| eyebrow | 12px | 500 | 1.2 | 0.04em | `--text-eyebrow` |
| mono | 13px | 400 | 1.5 | -0.01em | `--text-mono` |

## Tokens — Spacing & Shapes

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 0 | 0px | `--spacing-0` |
| 1 | 8px | `--spacing-1` |
| 2 | 16px | `--spacing-2` |
| 3 | 24px | `--spacing-3` |
| 4 | 32px | `--spacing-4` |
| 5 | 40px | `--spacing-5` |
| 6 | 48px | `--spacing-6` |
| 7 | 56px | `--spacing-7` |
| 8 | 64px | `--spacing-8` |
| 10 | 80px | `--spacing-10` |
| 12 | 96px | `--spacing-12` |
| 16 | 128px | `--spacing-16` |
| 0.5 | 4px | `--spacing-0-5` |
| 1.25 | 10px | `--spacing-1-25` |
| 1.5 | 12px | `--spacing-1-5` |
| 2.5 | 20px | `--spacing-2-5` |

### Border Radius

| Element | Value |
|---------|-------|
| none | 0px |
| sm | 8px |
| badge | 12px |
| button | 12px |
| nav | 20px |
| tag | 100px |
| cardSm | 20px |
| card | 32px |
| default | 32px |
| input | 12px |
| pill | 999px |

### Layout

- **Content max-width:** 1120px; bands run full-bleed with a 24px inset
- **Section gap:** 96px
- **Card padding:** 32px
- **Alignment:** hero and section headlines are centred; body copy in cards is left-aligned

## Components

### Floating nav capsule
A `Panel` capsule, 20px radius, centred at content width, 16px below the top. Mark at left, links in Geist 500 14px, the black button at right. Gains `--shadow-float` (`0 4px 16px rgba(3, 3, 3, 0.08)`) once the page scrolls.

### Buttons
Rounded rectangles, 12px radius, Geist 500. Hierarchy by fill:
- **Primary** — `Signal Orange` fill, **ink** label (6.17:1). One per view.
- **Ink** — `Ink` fill, paper label. The nav CTA and secondary-strong actions.
- **Quiet** — `Panel` fill, ink label, no edge.
- **Text link** — ink with a 1px underline and a trailing →; the underline thickens on hover.

Sizes: sm (8×14, 14px) · md (12×18, 16px) · lg (14×20, 18px).

### Hero
Centred. Display XL headline in ink ending in a full stop, a Body Lead line in graphite, then Primary + Quiet buttons side by side, then the showcase: a 32px panel frame holding real product UI, with the segmented control floating over its top edge.

### Segmented control
A track of ink at 55% (999px radius, 6px inset) holding paper-85% labels; the active label sits on a `Sheet` thumb with an ink label and a leading glyph. The thumb slides on `--easing-standard`.

### Section headline
Centred Display Lg. May be set in `accentDisplay` orange (≥32px bold only, 3.1:1 on paper), with a two-line graphite lead under it.

### Feature card
`Panel` fill, 32px radius, 32px padding. A 32px icon tile (12px radius, duo colours) top-left, an H3 title, graphite body, a "Learn more →" text link, and media bleeding off the bottom edge at 20px radius.

### Tonal band
A full-bleed band in one duo with one card inside it (ember: oxblood card on orange, paper headline, orange body; moss: chartreuse card on moss, ink text). At most two bands per page, never adjacent.

### Eyebrow
Geist Mono 12px uppercase in graphite with a 12×2px orange tick before it.

## Interaction & States

| Element | Hover | Active | Focus (keyboard) |
|---|---|---|---|
| Primary | orange deepens ~8% toward oxblood | scale(0.98) | orange focus ring |
| Ink button | ink lifts to 85% | scale(0.98) | orange focus ring |
| Quiet button | panel deepens 6% toward ink | scale(0.98) | orange focus ring |
| Nav link | ink 80% → ink | — | orange focus ring |
| Text link | underline 1px → 2px | — | orange focus ring |
| Feature card | inner media scales 1.02; the card never moves | — | — |

Transitions: `--duration-base` 200ms on `--easing-standard`. The focus ring is `--shadow-focus-ring` (`0 0 0 3px rgba(252, 80, 0, 0.40)`). All motion is disabled under `prefers-reduced-motion: reduce`.

## Accessibility — WCAG 2.2 Level AA

- Body / small text must clear 4.5:1; large text (≥24px, or ≥18.66px bold) and UI/graphics must clear 3:1.
- Graphite (#6B6B6B) clears 4.97:1 on paper, 4.71:1 on panel and 5.33:1 on sheet: it may carry any text size there, never on sand or a band.
- The label on an orange fill is ink (#030303 on #FC5000 = 6.17:1), never white.
- Orange as text: only a headline of 32px bold or larger on paper (3.11:1), or large type on oxblood (3.94:1). Never body, links or labels.
- Paper on oxblood is 12.27:1; ink on chartreuse is 16.72:1; ink on sand is 15.32:1.
- Keyboard focus is always visible via the orange focus ring (shadow.focusRing); state is never conveyed by colour alone.
- Honour prefers-reduced-motion: reduce — disable transitions and animation.
- A film stays within motion.film.flash on its rendered master: no more than 3 general flashes a second over 25% of the frame (WCAG 2.3.1).

## Do's and Don'ts

### Do
- Centre the hero and section headlines; end hero lines with a full stop.
- Set display type in Geist Bold with negative tracking (−0.02em to −0.035em) and line-height ≈1.
- Use graphite (`#6b6b6b`) for every subhead and caption, so ink is saved for what is read first.
- Keep buttons at 12px and cards at 32px.
- Lay the drafting grid under the page, never inside a card.

### Don't
- Don't use pure white as a page background — it is the `Sheet` for tables and frames.
- Don't set orange text below 32px bold, and never on links or labels.
- Don't put white text on orange: the label on orange is ink.
- Don't add shadows beyond the one float under the nav or a menu.
- Don't mix duos inside one band, or run two bands back to back.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 1 | Paper | `#f8f7f2` | Page background |
| 2 | Panel | `#f1f1ee` | Cards, quiet buttons, nav |
| 3 | Sheet | `#ffffff` | Tables, media frames, inputs |
| Accent | Signal Orange | `#fc5000` | Primary button, ember band |

## Imagery

A studio catalogue: real product UI and real photographs, framed on sheet or panel with 20–32px corners, sitting on warm paper. Colour is rationed: one signal orange, and a tonal duo only where a band carries a feature. Line drawings (plans, sections, the ArchLang output) are ink on paper. Flat and printed, never glossy; the only shadow floats a nav or a menu. Real assets over stock.

## Quick Start

### CSS Custom Properties

```css
/* GENERATED FROM data/brand.yaml — DO NOT EDIT.
 * Regenerate with: npm run build:brand
 * Source of truth: data/brand.yaml v3.0.0
 * Last updated:    2026-12-01
 */

:root {
  /* Colors */
  --color-paper: #f8f7f2;
  --color-panel: #f1f1ee;
  --color-sheet: #ffffff;
  --color-ink: #030303;
  --color-graphite: #6b6b6b;
  --color-signal-orange: #fc5000;
  --color-oxblood: #611018;
  --color-moss: #5e6220;
  --color-chartreuse: #e5f14e;
  --color-sand: #e9ddc3;
  --color-cyber-violet: #524ae9;
  --color-pixel-glare: #f5f28e;

  /* Typography — families */
  --font-display: Geist, Inter, 'Helvetica Neue', Arial, sans-serif;
  --font-body-sans: Geist, Inter, 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'JetBrains Mono', Consolas, ui-monospace, monospace;
  --font-display-cjk: 'Noto Sans SC', 'Source Han Sans SC', 'Microsoft YaHei', sans-serif;

  /* Typography — scale */
  --text-display-xl: 88px;
  --leading-display-xl: 0.97;
  --tracking-display-xl: -0.035em;
  --text-display: 72px;
  --leading-display: 0.97;
  --tracking-display: -0.03em;
  --text-display-lg: 56px;
  --leading-display-lg: 1;
  --tracking-display-lg: -0.025em;
  --text-h-1: 48px;
  --leading-h-1: 1;
  --tracking-h-1: -0.02em;
  --text-h-2: 36px;
  --leading-h-2: 1;
  --tracking-h-2: -0.02em;
  --text-h-3: 24px;
  --leading-h-3: 1.1;
  --tracking-h-3: -0.01em;
  --text-body: 16px;
  --leading-body: 1.5;
  --text-body-lead: 20px;
  --leading-body-lead: 1.4;
  --tracking-body-lead: -0.005em;
  --text-meta: 14px;
  --leading-meta: 1.3;
  --text-eyebrow: 12px;
  --leading-eyebrow: 1.2;
  --tracking-eyebrow: 0.04em;
  --text-mono: 13px;
  --leading-mono: 1.5;
  --tracking-mono: -0.01em;

  /* Typography — weights */
  --font-weight-400: 400;
  --font-weight-500: 500;
  --font-weight-600: 600;
  --font-weight-700: 700;

  /* Spacing */
  --spacing-0: 0px;
  --spacing-1: 8px;
  --spacing-2: 16px;
  --spacing-3: 24px;
  --spacing-4: 32px;
  --spacing-5: 40px;
  --spacing-6: 48px;
  --spacing-7: 56px;
  --spacing-8: 64px;
  --spacing-10: 80px;
  --spacing-12: 96px;
  --spacing-16: 128px;
  --spacing-0-5: 4px;
  --spacing-1-25: 10px;
  --spacing-1-5: 12px;
  --spacing-2-5: 20px;

  /* Layout */
  --page-max-width: 1120px;
  --section-gap: 96px;
  --card-padding: 32px;
  --element-gap: 8px;

  /* Border Radius */
  --radius-none: 0px;
  --radius-sm: 8px;
  --radius-badge: 12px;
  --radius-button: 12px;
  --radius-nav: 20px;
  --radius-tag: 100px;
  --radius-card-sm: 20px;
  --radius-card: 32px;
  --radius-default: 32px;
  --radius-input: 12px;
  --radius-pill: 999px;
  --radius-cards: 32px;
  --radius-inputs: 12px;
  --radius-buttons: 12px;

  /* Surfaces */
  --surface-canvas: #f8f7f2;
  --surface-card: #f1f1ee;
  --surface-accent: #fc5000;
}
```

### Tailwind v4

```css
/* GENERATED FROM data/brand.yaml — DO NOT EDIT.
 * Regenerate with: npm run build:brand
 * Source of truth: data/brand.yaml v3.0.0
 * Last updated:    2026-12-01
 */

@theme {
  /* Colors */
  --color-paper: #f8f7f2;
  --color-panel: #f1f1ee;
  --color-sheet: #ffffff;
  --color-ink: #030303;
  --color-graphite: #6b6b6b;
  --color-signal-orange: #fc5000;
  --color-oxblood: #611018;
  --color-moss: #5e6220;
  --color-chartreuse: #e5f14e;
  --color-sand: #e9ddc3;
  --color-cyber-violet: #524ae9;
  --color-pixel-glare: #f5f28e;

  /* Typography — families */
  --font-display: Geist, Inter, 'Helvetica Neue', Arial, sans-serif;
  --font-body-sans: Geist, Inter, 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'JetBrains Mono', Consolas, ui-monospace, monospace;
  --font-display-cjk: 'Noto Sans SC', 'Source Han Sans SC', 'Microsoft YaHei', sans-serif;

  /* Typography — scale */
  --text-display-xl: 88px;
  --leading-display-xl: 0.97;
  --tracking-display-xl: -0.035em;
  --text-display: 72px;
  --leading-display: 0.97;
  --tracking-display: -0.03em;
  --text-display-lg: 56px;
  --leading-display-lg: 1;
  --tracking-display-lg: -0.025em;
  --text-h-1: 48px;
  --leading-h-1: 1;
  --tracking-h-1: -0.02em;
  --text-h-2: 36px;
  --leading-h-2: 1;
  --tracking-h-2: -0.02em;
  --text-h-3: 24px;
  --leading-h-3: 1.1;
  --tracking-h-3: -0.01em;
  --text-body: 16px;
  --leading-body: 1.5;
  --text-body-lead: 20px;
  --leading-body-lead: 1.4;
  --tracking-body-lead: -0.005em;
  --text-meta: 14px;
  --leading-meta: 1.3;
  --text-eyebrow: 12px;
  --leading-eyebrow: 1.2;
  --tracking-eyebrow: 0.04em;
  --text-mono: 13px;
  --leading-mono: 1.5;
  --tracking-mono: -0.01em;

  /* Spacing */
  --spacing-0: 0px;
  --spacing-1: 8px;
  --spacing-2: 16px;
  --spacing-3: 24px;
  --spacing-4: 32px;
  --spacing-5: 40px;
  --spacing-6: 48px;
  --spacing-7: 56px;
  --spacing-8: 64px;
  --spacing-10: 80px;
  --spacing-12: 96px;
  --spacing-16: 128px;
  --spacing-0-5: 4px;
  --spacing-1-25: 10px;
  --spacing-1-5: 12px;
  --spacing-2-5: 20px;

  /* Border Radius */
  --radius-none: 0px;
  --radius-sm: 8px;
  --radius-badge: 12px;
  --radius-button: 12px;
  --radius-nav: 20px;
  --radius-tag: 100px;
  --radius-card-sm: 20px;
  --radius-card: 32px;
  --radius-default: 32px;
  --radius-input: 12px;
  --radius-pill: 999px;
}
```

<!-- Generated from data/brand.yaml v3.0.0 (2026-12-01). Do not edit by hand. -->
