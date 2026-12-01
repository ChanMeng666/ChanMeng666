#!/usr/bin/env node
// Build pipeline for the personal brand design system.
//
//   data/brand.yaml
//     ↓ ajv schema/brand.schema.json (via lib/load-brand.mjs)
//     ├─→ dist/brand/tokens.css          CSS variables for web surfaces
//     ├─→ dist/brand/tokens.json         Canonical machine-readable tokens
//     └─→ cv/tokens.typ                  Typst tokens (CV imports this)
//
// docs/brand/DESIGN.md auto-inject + brand-system.html rendering are added
// in subsequent PRs (this script is the scaffolding for all of them).

import fs from "node:fs";
import path from "node:path";
import Handlebars from "handlebars";
import { loadBrand, resolveSemanticColors, kebab, repoRoot, contrastRatio } from "./lib/load-brand.mjs";

const brand = loadBrand();
const semanticResolved = resolveSemanticColors(brand);

// One place for what each colour is for: the DTCG descriptions, DESIGN.md
// tables and the preview page all read these.
const RAW_ROLES = {
  "paper": "Page background under the drafting grid",
  "panel": "Soft cards, quiet buttons, the nav capsule",
  "sheet": "Lifted sheet: tables, media frames, inputs",
  "ink": "Headings, body, the black button, strong rules",
  "graphite": "Subheads, meta, captions",
  "signal-orange": "Primary fill, accent rules, large headlines",
  "oxblood": "Ember duo: the deep card on an orange band",
  "moss": "Moss duo: the band",
  "chartreuse": "Moss duo: the bright card; highlight, tags",
  "sand": "Warm alternate panel, photo mats",
  "cyber-violet": "Play: the monkey's props and confetti, a diagram series",
  "pixel-glare": "Play: the monkey's props and confetti, a diagram fill",
};
const SEMANTIC_USES = {
  "canvas-page": "Default canvas — never pure white",
  "canvas-surface": "Soft cards, quiet buttons, nav capsule",
  "canvas-raised": "Tables, media frames, inputs",
  "surface-accent": "Primary button fill, ember band",
  "surface-ink": "The black button, dark plates",
  "surface-deep": "Card on an ember band",
  "surface-moss": "Moss band",
  "surface-glare": "Card on a moss band; highlight",
  "surface-tag": "Category tag / chip background",
  "surface-sand": "Warm alternate panel",
  "ink-primary": "Body text",
  "ink-strong": "Name, section headers",
  "ink-muted": "Subheads, secondary text, meta",
  "ink-subtle": "Captions, low emphasis",
  "on-accent": "Label on orange",
  "on-ink": "Label on ink / oxblood",
  "on-deep": "Large type on oxblood",
  "accent-primary": "Primary action, accent rules",
  "accent-editorial": "Eyebrow ticks, section marks",
  "accent-display": "Large headlines only (≥32px bold)",
  "surface-pill": "Skill pill background",
  "surface-quote": "Pull-quote background",
  "edge-pill": "Outlined chip border",
  "rule-hairline": "Divider rules (8–12% opacity)",
};

// ---------------------------------------------------------------------------
// WCAG / palette-policy gate. Runs BEFORE any artifact is written so a
// regression (orange as small text, ink/canvas contrast loss) fails the
// build loudly instead of shipping silently.
//
//   - Text-on-surface pairs must clear AA (4.5:1).
//   - Large-type pairs (orange headline on paper, orange on oxblood) must
//     clear 3:1.
//   - Policy hard-fails: a body/meta text role resolving to the orange accent.
// ---------------------------------------------------------------------------
function runContrastGate() {
  const R = semanticResolved;
  const hex = (tok) => R[tok];
  const ORANGE = brand.color.raw.signalOrange;

  const TEXT_ROLES = ["inkPrimary", "inkStrong", "inkMuted", "inkSubtle"];
  // bg/fg pairs that carry real body or heading copy → must clear AA (4.5:1).
  const AA_PAIRS = [
    ["canvasPage", "inkPrimary"], ["canvasPage", "inkMuted"],
    ["canvasSurface", "inkPrimary"], ["canvasSurface", "inkMuted"],
    ["canvasRaised", "inkPrimary"], ["canvasRaised", "inkMuted"],
    ["surfacePill", "inkPrimary"], ["surfaceQuote", "inkPrimary"],
    ["surfaceAccent", "onAccent"], ["surfaceInk", "onInk"],
    ["surfaceGlare", "inkPrimary"], ["surfaceSand", "inkPrimary"],
    ["surfaceDeep", "onInk"],
  ];
  // Large type only (≥32px bold): must clear 3:1.
  const LARGE_PAIRS = [["canvasPage", "accentDisplay"], ["surfaceDeep", "onDeep"]];

  const errors = [];
  for (const [bg, fg] of AA_PAIRS) {
    const ratio = contrastRatio(hex(bg), hex(fg));
    if (ratio < 4.5) errors.push(`${fg} on ${bg} = ${ratio.toFixed(2)}:1 (needs ≥4.5:1 for body text)`);
  }
  for (const [bg, fg] of LARGE_PAIRS) {
    const ratio = contrastRatio(hex(bg), hex(fg));
    if (ratio < 3.0) errors.push(`${fg} on ${bg} = ${ratio.toFixed(2)}:1 (needs ≥3:1 for large display type)`);
  }
  // Policy: orange is never a body/meta text colour.
  for (const role of TEXT_ROLES) {
    if (String(hex(role)).toUpperCase() === String(ORANGE).toUpperCase())
      errors.push(`text role ${role} resolves to signalOrange — orange is a fill, rule or large headline only`);
  }

  if (errors.length) {
    console.error("✗ brand contrast gate failed:");
    for (const e of errors) console.error(`    ${e}`);
    process.exit(1);
  }
  const report = [...AA_PAIRS, ...LARGE_PAIRS].map(([bg, fg]) => `${fg}/${bg} ${contrastRatio(hex(bg), hex(fg)).toFixed(2)}`);
  console.log(`✓ contrast gate passed (${AA_PAIRS.length} AA pairs, ${LARGE_PAIRS.length} large-type pairs)\n    ${report.join(" · ")}`);
}
runContrastGate();

const AUTO_HEADER = `/* GENERATED FROM data/brand.yaml — DO NOT EDIT.
 * Regenerate with: npm run build:brand
 * Source of truth: data/brand.yaml v${brand.version}
 * Last updated:    ${brand.lastUpdated ?? "(none)"}
 */`;

// ---------------------------------------------------------------------------
// dist/brand/tokens.css
// ---------------------------------------------------------------------------

function emitCss() {
  const lines = [AUTO_HEADER, "", ":root {"];

  // Raw colors — kebab-cased.
  lines.push("  /* Color — raw palette (paint inventory) */");
  for (const [name, hex] of Object.entries(brand.color.raw)) {
    lines.push(`  --color-raw-${kebab(name)}: ${hex};`);
  }
  lines.push("");

  // Semantic colors — reference raw via var(), so the cascade is preserved.
  lines.push("  /* Color — semantic tokens (templates use these) */");
  for (const [name, ref] of Object.entries(brand.color.semantic)) {
    if (typeof ref === "string" && brand.color.raw[ref] != null) {
      lines.push(`  --color-${kebab(name)}: var(--color-raw-${kebab(ref)});`);
    } else {
      lines.push(`  --color-${kebab(name)}: ${ref};`);
    }
  }
  lines.push("");

  // Typography — font stacks.
  lines.push("  /* Typography — font stacks */");
  for (const [name, fam] of Object.entries(brand.typography.families)) {
    const stack = fam.stack.map((f) => /[ ]/.test(f) ? `"${f}"` : f).join(", ");
    lines.push(`  --font-${kebab(name)}: ${stack};`);
  }
  lines.push("");

  // Typography — scale.
  lines.push("  /* Typography — scale */");
  for (const [name, style] of Object.entries(brand.typography.scale)) {
    const k = kebab(name);
    lines.push(`  --text-${k}-size: ${style.sizeWeb};`);
    lines.push(`  --text-${k}-line-height: ${style.lineHeight};`);
    lines.push(`  --text-${k}-tracking: ${style.tracking};`);
    lines.push(`  --text-${k}-weight: ${style.weight};`);
    lines.push(`  --text-${k}-family: var(--font-${kebab(style.family)});`);
    if (style.transform) {
      lines.push(`  --text-${k}-transform: ${style.transform};`);
    }
  }
  lines.push("");

  // Spacing.
  lines.push("  /* Spacing */");
  for (const [name, value] of Object.entries(brand.spacing.scale)) {
    const safeName = String(name).replace(/\./g, "-");
    lines.push(`  --space-${safeName}: ${value}px;`);
  }
  if (brand.spacing.rhythm) {
    for (const [name, value] of Object.entries(brand.spacing.rhythm)) {
      lines.push(`  --rhythm-${kebab(name)}: ${value}px;`);
    }
  }
  lines.push("");

  // Radius.
  lines.push("  /* Radius */");
  for (const [name, value] of Object.entries(brand.radius)) {
    const unit = name === "pill" ? "px" : "px";
    lines.push(`  --radius-${kebab(name)}: ${value}${unit};`);
  }
  lines.push("");

  // Shadow.
  lines.push("  /* Shadow */");
  for (const [name, value] of Object.entries(brand.shadow)) {
    lines.push(`  --shadow-${kebab(name)}: ${value};`);
  }
  lines.push("");

  // Motion.
  lines.push("  /* Motion */");
  for (const [name, value] of Object.entries(brand.motion.duration)) {
    lines.push(`  --duration-${kebab(name)}: ${value}ms;`);
  }
  for (const [name, value] of Object.entries(brand.motion.easing)) {
    lines.push(`  --easing-${kebab(name)}: ${value};`);
  }
  lines.push("");

  // Layout.
  if (brand.layout) {
    lines.push("  /* Layout */");
    if (brand.layout.golden) {
      lines.push(`  --layout-golden-main: ${brand.layout.golden.main};`);
      lines.push(`  --layout-golden-side: ${brand.layout.golden.side};`);
      lines.push(`  --layout-golden-gutter: ${brand.layout.golden.gutter};`);
    }
    if (brand.layout.container) {
      lines.push(`  --container-max: ${brand.layout.container.max}px;`);
      lines.push(`  --container-padding-mobile: ${brand.layout.container.paddingMobile}px;`);
      lines.push(`  --container-padding-desktop: ${brand.layout.container.paddingDesktop}px;`);
    }
  }
  lines.push("}");
  lines.push("");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// dist/brand/tokens.json — canonical machine-readable tokens.
// Includes both raw (paint inventory) and resolved semantic (hex values, no
// indirection) so external consumers don't need to do the lookup.
// ---------------------------------------------------------------------------

function emitJson() {
  return JSON.stringify({
    _meta: {
      generatedBy: "scripts/build-brand.mjs",
      sourceOfTruth: "data/brand.yaml",
      version: brand.version,
      lastUpdated: brand.lastUpdated ?? null,
    },
    identity: brand.identity,
    color: {
      raw: brand.color.raw,
      semantic: brand.color.semantic,
      semanticResolved,
    },
    typography: brand.typography,
    spacing: brand.spacing,
    radius: brand.radius,
    shadow: brand.shadow,
    motion: brand.motion,
    layout: brand.layout ?? null,
    logo: brand.logo,
    voice: brand.voice,
    signatures: brand.signatures,
    imagery: brand.imagery ?? null,
    surfaces: brand.surfaces ?? null,
  }, null, 2) + "\n";
}

// ---------------------------------------------------------------------------
// cv/tokens.typ — Typst module imported by cv/theme.typ.
// Uses #let bindings; names match the semantic + raw layers in brand.yaml.
// PR-3: this emitter is wired up; cv/theme.typ migrates to consume it in PR-4.
// ---------------------------------------------------------------------------

function emitTypst() {
  const lines = [
    `// GENERATED FROM data/brand.yaml — DO NOT EDIT.`,
    `// Regenerate with: npm run build:brand`,
    `// Source of truth: data/brand.yaml v${brand.version}`,
    `// Last updated:    ${brand.lastUpdated ?? "(none)"}`,
    "",
    "// ─── Raw palette ─────────────────────────────────────────────────────────",
  ];
  for (const [name, hex] of Object.entries(brand.color.raw)) {
    lines.push(`#let raw-${kebab(name)} = rgb("${hex}")`);
  }
  lines.push("");
  lines.push("// ─── Semantic tokens (templates consume these) ───────────────────────────");
  for (const name of Object.keys(brand.color.semantic)) {
    const resolved = semanticResolved[name];
    lines.push(`#let ${kebab(name)} = rgb("${resolved}")`);
  }
  lines.push("");
  lines.push("// ─── Typography ──────────────────────────────────────────────────────────");
  // CSS generic families (system-ui, sans-serif, serif, monospace) are not real
  // font names — Typst emits "unknown font family" warnings for them. Strip them
  // from the Typst stack; they remain in the CSS output where they are valid.
  const CSS_GENERICS = new Set(["system-ui", "sans-serif", "serif", "monospace", "ui-monospace", "ui-sans-serif", "ui-serif", "cursive", "fantasy"]);
  for (const [name, fam] of Object.entries(brand.typography.families)) {
    const realFonts = fam.stack.filter((f) => !CSS_GENERICS.has(f));
    const arr = realFonts.map((f) => `"${f}"`).join(", ");
    lines.push(`#let font-${kebab(name)} = (${arr})`);
  }
  lines.push("");
  lines.push("// ─── Type scale (print sizes in pt) ──────────────────────────────────────");
  for (const [name, style] of Object.entries(brand.typography.scale)) {
    const k = kebab(name);
    lines.push(`#let text-${k}-size = ${style.sizePrint}`);
    lines.push(`#let text-${k}-leading = ${style.lineHeight}em`);
    lines.push(`#let text-${k}-tracking = ${style.tracking === "0" ? "0pt" : style.tracking}`);
  }
  lines.push("");
  lines.push("// ─── Spacing (pt) ────────────────────────────────────────────────────────");
  for (const [name, value] of Object.entries(brand.spacing.scale)) {
    const safeName = String(name).replace(/\./g, "-");
    lines.push(`#let space-${safeName} = ${value}pt`);
  }
  if (brand.spacing.rhythm) {
    for (const [name, value] of Object.entries(brand.spacing.rhythm)) {
      lines.push(`#let rhythm-${kebab(name)} = ${value}pt`);
    }
  }
  lines.push("");
  lines.push("// ─── Layout (golden ratio) ───────────────────────────────────────────────");
  if (brand.layout?.golden) {
    lines.push(`#let golden-main = ${brand.layout.golden.main}`);
    lines.push(`#let golden-side = ${brand.layout.golden.side}`);
    lines.push(`#let golden-gutter = ${brand.layout.golden.gutter}`);
  }
  lines.push("");
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Standard-format artifacts — DTCG tokens, Tailwind @theme, plain :root vars,
// and a DESIGN.md spec, all shaped to match the reference design system.
// These sit ALONGSIDE the canonical tokens.css / tokens.json (which the README
// build consumes) — they are the AI-native, standard-format surface.
// ---------------------------------------------------------------------------

const lc = (hex) => String(hex).toLowerCase();
const fontVar = (name) => `--font-${kebab(name)}`;
const fontStackCss = (fam) => fam.stack.map((f) => (/[ ]/.test(f) ? `'${f}'` : f)).join(", ");

// 1) DTCG / W3C design-tokens.json — { $value, $type, $description } leaves.
function emitDtcgJson() {
  const out = { color: {}, font: {}, typography: {}, spacing: {}, radius: {}, surface: {} };

  for (const [name, hex] of Object.entries(brand.color.raw)) {
    out.color[kebab(name)] = { $value: lc(hex), $type: "color", $description: ROLE_TEXT(kebab(name)) };
  }
  for (const [name, fam] of Object.entries(brand.typography.families)) {
    out.font[kebab(name)] = { $value: fam.stack[0], $type: "fontFamily", $description: fam.role };
  }
  for (const [name, s] of Object.entries(brand.typography.scale)) {
    const fam = brand.typography.families[s.family];
    out.typography[kebab(name)] = {
      $value: {
        fontFamily: fam?.stack?.[0] ?? s.family,
        fontSize: s.sizeWeb,
        fontWeight: s.weight,
        lineHeight: s.lineHeight,
        ...(s.tracking && s.tracking !== "0" ? { letterSpacing: s.tracking } : {}),
      },
      $type: "typography",
      $description: s.note ?? `Typography step ${kebab(name)}`,
    };
  }
  for (const [name, v] of Object.entries(brand.spacing.scale)) {
    out.spacing[String(name).replace(/\./g, "-")] = { $value: `${v}px`, $type: "dimension", $description: `Spacing ${v}px` };
  }
  for (const [name, v] of Object.entries(brand.radius)) {
    out.radius[kebab(name)] = { $value: `${v}px`, $type: "dimension", $description: `Border radius ${kebab(name)}` };
  }
  const SURFACES = [
    ["paper", semanticResolved.canvasPage, "Surface level 1: page background"],
    ["panel", semanticResolved.canvasSurface, "Surface level 2: soft cards, quiet buttons"],
    ["sheet", semanticResolved.canvasRaised, "Surface level 3: tables, media frames"],
    ["signal-orange-accent", semanticResolved.surfaceAccent, "Accent: primary button fill, ember band"],
  ];
  for (const [k, hex, desc] of SURFACES) {
    out.surface[k] = { $value: lc(hex), $type: "color", $description: desc };
  }
  out.$extensions = {
    "org.chanmeng.brand": {
      source: "data/brand.yaml",
      reference: "Atelier — studio catalogue (after rayon.design)",
      version: brand.version,
      generatedAt: brand.lastUpdated ?? null,
    },
  };
  return JSON.stringify(out, null, 2) + "\n";

  function ROLE_TEXT(k) {
    return RAW_ROLES[k] ?? k;
  }
}

// 2) Tailwind v4 @theme block.
function emitThemeCss() {
  const L = [AUTO_HEADER, "", "@theme {", "  /* Colors */"];
  for (const [name, hex] of Object.entries(brand.color.raw)) L.push(`  --color-${kebab(name)}: ${lc(hex)};`);
  L.push("", "  /* Typography — families */");
  for (const [name, fam] of Object.entries(brand.typography.families)) L.push(`  ${fontVar(name)}: ${fontStackCss(fam)};`);
  L.push("", "  /* Typography — scale */");
  for (const [name, s] of Object.entries(brand.typography.scale)) {
    const k = kebab(name);
    L.push(`  --text-${k}: ${s.sizeWeb};`);
    L.push(`  --leading-${k}: ${s.lineHeight};`);
    if (s.tracking && s.tracking !== "0") L.push(`  --tracking-${k}: ${s.tracking};`);
  }
  L.push("", "  /* Spacing */");
  for (const [name, v] of Object.entries(brand.spacing.scale)) L.push(`  --spacing-${String(name).replace(/\./g, "-")}: ${v}px;`);
  L.push("", "  /* Border Radius */");
  for (const [name, v] of Object.entries(brand.radius)) L.push(`  --radius-${kebab(name)}: ${v}px;`);
  L.push("}", "");
  return L.join("\n");
}

// 3) Plain :root custom properties + layout extras.
function emitVariablesCss() {
  const L = [AUTO_HEADER, "", ":root {", "  /* Colors */"];
  for (const [name, hex] of Object.entries(brand.color.raw)) L.push(`  --color-${kebab(name)}: ${lc(hex)};`);
  L.push("", "  /* Typography — families */");
  for (const [name, fam] of Object.entries(brand.typography.families)) L.push(`  ${fontVar(name)}: ${fontStackCss(fam)};`);
  L.push("", "  /* Typography — scale */");
  for (const [name, s] of Object.entries(brand.typography.scale)) {
    const k = kebab(name);
    L.push(`  --text-${k}: ${s.sizeWeb};`);
    L.push(`  --leading-${k}: ${s.lineHeight};`);
    if (s.tracking && s.tracking !== "0") L.push(`  --tracking-${k}: ${s.tracking};`);
  }
  const weights = [...new Set(Object.values(brand.typography.families).flatMap((f) => f.weights))].sort((a, b) => a - b);
  L.push("", "  /* Typography — weights */");
  for (const w of weights) L.push(`  --font-weight-${w}: ${w};`);
  L.push("", "  /* Spacing */");
  for (const [name, v] of Object.entries(brand.spacing.scale)) L.push(`  --spacing-${String(name).replace(/\./g, "-")}: ${v}px;`);
  L.push("", "  /* Layout */");
  L.push(`  --page-max-width: ${brand.layout.container.max}px;`);
  L.push(`  --section-gap: ${brand.spacing.rhythm.section}px;`);
  L.push(`  --card-padding: ${brand.spacing.rhythm.cardPadding}px;`);
  L.push(`  --element-gap: ${brand.spacing.rhythm.elementGap}px;`);
  L.push("", "  /* Border Radius */");
  for (const [name, v] of Object.entries(brand.radius)) L.push(`  --radius-${kebab(name)}: ${v}px;`);
  L.push(`  --radius-cards: ${brand.radius.card}px;`);
  L.push(`  --radius-inputs: ${brand.radius.input}px;`);
  L.push(`  --radius-buttons: ${brand.radius.button}px;`);
  L.push("", "  /* Surfaces */");
  L.push(`  --surface-canvas: ${lc(semanticResolved.canvasPage)};`);
  L.push(`  --surface-card: ${lc(semanticResolved.canvasSurface)};`);
  L.push(`  --surface-accent: ${lc(semanticResolved.surfaceAccent)};`);
  L.push("}", "");
  return L.join("\n");
}

// 4) Atelier DESIGN.md — prose + token tables + quick-start.
function emitDesignMd(variablesCss, themeCss) {
  const R = semanticResolved;
  const colorRows = Object.entries(brand.color.raw)
    .map(([n, hex]) => `| ${titleCase(n)} | \`${lc(hex)}\` | \`--color-${kebab(n)}\` | ${RAW_ROLES[kebab(n)] ?? ""} |`).join("\n");
  const typeScaleRows = Object.entries(brand.typography.scale)
    .map(([n, s]) => `| ${kebab(n)} | ${s.sizeWeb} | ${s.weight} | ${s.lineHeight} | ${s.tracking === "0" ? "—" : s.tracking} | \`--text-${kebab(n)}\` |`).join("\n");
  const spacingRows = Object.entries(brand.spacing.scale)
    .map(([n, v]) => `| ${n} | ${v}px | \`--spacing-${String(n).replace(/\./g, "-")}\` |`).join("\n");
  const radiusRows = Object.entries(brand.radius)
    .map(([n, v]) => `| ${n} | ${v}px |`).join("\n");
  const fam = brand.typography.families;
  const rd = brand.radius;

  return `# ${brand.identity.name} — Style Reference
> Atelier — a studio catalogue on warm paper

**Theme:** light

${brand.identity.name}'s brand reads like the catalogue of a calm design studio. Warm paper (\`${lc(R.canvasPage)}\`) under a faint drafting grid, soft panel cards (\`${lc(R.canvasSurface)}\`) with generous ${rd.card}px corners, and near-black ink with a graphite second voice. One signal orange (\`${lc(R.surfaceAccent)}\`) carries the primary action and may set a large centred headline. Full-bleed tonal bands (ember, moss, sand) carry the loudest feature moments. One grotesk family does everything: ${fam.display.stack[0]} Bold with tight negative tracking for display, ${fam.bodySans.stack[0]} for reading, ${fam.mono.stack[0]} for eyebrows and data. Flat, except the one float shadow under a floating nav.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
${colorRows}

### Tonal duos

| Duo | Band | Card | Headline | Body |
|---|---|---|---|---|
| Ember | \`${lc(R.surfaceAccent)}\` | \`${lc(R.surfaceDeep)}\` | \`${lc(R.onInk)}\` | \`${lc(R.onDeep)}\` |
| Moss | \`${lc(R.surfaceMoss)}\` | \`${lc(R.surfaceGlare)}\` | \`${lc(R.inkPrimary)}\` | \`${lc(R.inkPrimary)}\` |
| Sand | \`${lc(R.surfaceSand)}\` | \`${lc(R.canvasRaised)}\` | \`${lc(R.inkPrimary)}\` | \`${lc(R.inkMuted)}\` |

## Tokens — Typography

### ${fam.display.stack[0]} Bold — \`--font-display\`
- **Role:** ${fam.display.role}
- **Note:** ${fam.display.licenseNote}

### ${fam.bodySans.stack[0]} — \`--font-body-sans\`
- **Weights:** ${fam.bodySans.weights.join(", ")}
- **Role:** ${fam.bodySans.role}

### ${fam.mono.stack[0]} — \`--font-mono\`
- **Role:** ${fam.mono.role}

### Type Scale

| Role | Size | Weight | Line Height | Letter Spacing | Token |
|------|------|--------|-------------|----------------|-------|
${typeScaleRows}

## Tokens — Spacing & Shapes

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
${spacingRows}

### Border Radius

| Element | Value |
|---------|-------|
${radiusRows}

### Layout

- **Content max-width:** ${brand.layout.container.max}px; bands run full-bleed with a ${brand.layout.container.paddingDesktop}px inset
- **Section gap:** ${brand.spacing.rhythm.section}px
- **Card padding:** ${brand.spacing.rhythm.cardPadding}px
- **Alignment:** hero and section headlines are centred; body copy in cards is left-aligned

## Components

### Floating nav capsule
A \`Panel\` capsule, ${rd.nav}px radius, centred at content width, 16px below the top. Mark at left, links in ${fam.bodySans.stack[0]} 500 14px, the black button at right. Gains \`--shadow-float\` (\`${brand.shadow.float}\`) once the page scrolls.

### Buttons
Rounded rectangles, ${rd.button}px radius, ${fam.bodySans.stack[0]} 500. Hierarchy by fill:
- **Primary** — \`Signal Orange\` fill, **ink** label (6.17:1). One per view.
- **Ink** — \`Ink\` fill, paper label. The nav CTA and secondary-strong actions.
- **Quiet** — \`Panel\` fill, ink label, no edge.
- **Text link** — ink with a 1px underline and a trailing →; the underline thickens on hover.

Sizes: sm (8×14, 14px) · md (12×18, 16px) · lg (14×20, 18px).

### Hero
Centred. Display XL headline in ink ending in a full stop, a Body Lead line in graphite, then Primary + Quiet buttons side by side, then the showcase: a ${rd.card}px panel frame holding real product UI, with the segmented control floating over its top edge.

### Segmented control
A track of ink at 55% (${rd.pill}px radius, 6px inset) holding paper-85% labels; the active label sits on a \`Sheet\` thumb with an ink label and a leading glyph. The thumb slides on \`--easing-standard\`.

### Section headline
Centred Display Lg. May be set in \`accentDisplay\` orange (≥32px bold only, 3.1:1 on paper), with a two-line graphite lead under it.

### Feature card
\`Panel\` fill, ${rd.card}px radius, ${brand.spacing.rhythm.cardPadding}px padding. A 32px icon tile (${rd.badge}px radius, duo colours) top-left, an H3 title, graphite body, a "Learn more →" text link, and media bleeding off the bottom edge at ${rd.cardSm}px radius.

### Tonal band
A full-bleed band in one duo with one card inside it (ember: oxblood card on orange, paper headline, orange body; moss: chartreuse card on moss, ink text). At most two bands per page, never adjacent.

### Eyebrow
${fam.mono.stack[0]} 12px uppercase in graphite with a 12×2px orange tick before it.

## Interaction & States

| Element | Hover | Active | Focus (keyboard) |
|---|---|---|---|
| Primary | orange deepens ~8% toward oxblood | scale(0.98) | orange focus ring |
| Ink button | ink lifts to 85% | scale(0.98) | orange focus ring |
| Quiet button | panel deepens 6% toward ink | scale(0.98) | orange focus ring |
| Nav link | ink 80% → ink | — | orange focus ring |
| Text link | underline 1px → 2px | — | orange focus ring |
| Feature card | inner media scales 1.02; the card never moves | — | — |

Transitions: \`--duration-base\` ${brand.motion.duration.base}ms on \`--easing-standard\`. The focus ring is \`--shadow-focus-ring\` (\`${brand.shadow.focusRing}\`). All motion is disabled under \`prefers-reduced-motion: reduce\`.

## Accessibility — ${brand.accessibility?.standard ?? "WCAG 2.2 Level AA"}

${(brand.accessibility?.rules ?? []).map((r) => `- ${r}`).join("\n")}

## Do's and Don'ts

### Do
- Centre the hero and section headlines; end hero lines with a full stop.
- Set display type in ${fam.display.stack[0]} Bold with negative tracking (−0.02em to −0.035em) and line-height ≈1.
- Use graphite (\`${lc(R.inkMuted)}\`) for every subhead and caption, so ink is saved for what is read first.
- Keep buttons at ${rd.button}px and cards at ${rd.card}px.
- Lay the drafting grid under the page, never inside a card.

### Don't
- Don't use pure white as a page background — it is the \`Sheet\` for tables and frames.
- Don't set orange text below 32px bold, and never on links or labels.
- Don't put white text on orange: the label on orange is ink.
- Don't add shadows beyond the one float under the nav or a menu.
- Don't mix duos inside one band, or run two bands back to back.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 1 | Paper | \`${lc(R.canvasPage)}\` | Page background |
| 2 | Panel | \`${lc(R.canvasSurface)}\` | Cards, quiet buttons, nav |
| 3 | Sheet | \`${lc(R.canvasRaised)}\` | Tables, media frames, inputs |
| Accent | Signal Orange | \`${lc(R.surfaceAccent)}\` | Primary button, ember band |

## Imagery

${brand.imagery.direction}

## Quick Start

### CSS Custom Properties

\`\`\`css
${variablesCss.trim()}
\`\`\`

### Tailwind v4

\`\`\`css
${themeCss.trim()}
\`\`\`

<!-- Generated from data/brand.yaml v${brand.version} (${brand.lastUpdated}). Do not edit by hand. -->
`;

  function titleCase(s) {
    return kebab(s).split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
}

// ---------------------------------------------------------------------------
// Write outputs
// ---------------------------------------------------------------------------

const distBrandDir = path.join(repoRoot, "dist", "brand");
if (!fs.existsSync(distBrandDir)) fs.mkdirSync(distBrandDir, { recursive: true });

const cssPath = path.join(distBrandDir, "tokens.css");
const css = emitCss();
fs.writeFileSync(cssPath, css);
console.log(`✓ Wrote dist/brand/tokens.css   (${css.length} bytes)`);

const jsonPath = path.join(distBrandDir, "tokens.json");
const json = emitJson();
fs.writeFileSync(jsonPath, json);
console.log(`✓ Wrote dist/brand/tokens.json  (${json.length} bytes)`);

const typstPath = path.join(repoRoot, "cv", "tokens.typ");
const typst = emitTypst();
fs.writeFileSync(typstPath, typst);
console.log(`✓ Wrote cv/tokens.typ           (${typst.length} bytes)`);

// Standard-format artifacts (DTCG tokens, Tailwind @theme, :root vars, DESIGN.md).
const dtcg = emitDtcgJson();
fs.writeFileSync(path.join(distBrandDir, "design-tokens.json"), dtcg);
console.log(`✓ Wrote dist/brand/design-tokens.json (${dtcg.length} bytes)`);

const themeCss = emitThemeCss();
fs.writeFileSync(path.join(distBrandDir, "theme.css"), themeCss);
console.log(`✓ Wrote dist/brand/theme.css    (${themeCss.length} bytes)`);

const variablesCss = emitVariablesCss();
fs.writeFileSync(path.join(distBrandDir, "variables.css"), variablesCss);
console.log(`✓ Wrote dist/brand/variables.css (${variablesCss.length} bytes)`);

const designMd = emitDesignMd(variablesCss, themeCss);
fs.writeFileSync(path.join(distBrandDir, "DESIGN.md"), designMd);
console.log(`✓ Wrote dist/brand/DESIGN.md    (${designMd.length} bytes)`);

// ---------------------------------------------------------------------------
// docs/brand/DESIGN.md — auto-inject token tables between <!-- AUTO:* --> fences.
// Only inject when the doc exists; absence means PR-6 hasn't landed yet.
// ---------------------------------------------------------------------------

const docPath = path.join(repoRoot, "docs", "brand", "DESIGN.md");
if (fs.existsSync(docPath)) {
  const ROLE_FROM_RAW = (k) => RAW_ROLES[k] ?? "";
  const SEMANTIC_USE = (k) => SEMANTIC_USES[k] ?? "";

  const colorRawRows = Object.entries(brand.color.raw)
    .map(([name, hex]) => `| \`${kebab(name)}\` | \`${hex}\` | ${ROLE_FROM_RAW(kebab(name))} |`)
    .join("\n");

  const colorSemanticRows = Object.entries(brand.color.semantic)
    .map(([name, ref]) => {
      const hex = semanticResolved[name];
      return `| \`--color-${kebab(name)}\` | \`${kebab(ref)}\` | \`${hex}\` | ${SEMANTIC_USE(kebab(name))} |`;
    })
    .join("\n");

  const typeFamilyRows = Object.entries(brand.typography.families)
    .map(([name, fam]) => {
      const stack = fam.stack.join(", ");
      const weights = fam.weights.join(", ");
      return `| \`--font-${kebab(name)}\` | ${stack} | ${weights} | ${fam.role} |`;
    })
    .join("\n");

  const typeScaleRows = Object.entries(brand.typography.scale)
    .map(([name, style]) => {
      const k = kebab(name);
      return `| \`--text-${k}-*\` | ${style.sizeWeb} | ${style.sizePrint} | ${style.lineHeight} | ${style.tracking} | ${style.weight} | ${kebab(style.family)} |`;
    })
    .join("\n");

  const spacingRows = [
    ...Object.entries(brand.spacing.scale).map(([n, v]) => `| \`--space-${String(n).replace(/\./g, "-")}\` | ${v}px |`),
    ...(brand.spacing.rhythm
      ? Object.entries(brand.spacing.rhythm).map(([n, v]) => `| \`--rhythm-${kebab(n)}\` | ${v}px |`)
      : []),
  ].join("\n");

  const shadowRows = Object.entries(brand.shadow)
    .map(([n, v]) => `| \`--shadow-${kebab(n)}\` | \`${v}\` |`)
    .join("\n");

  const radiusRows = Object.entries(brand.radius)
    .map(([n, v]) => `| \`--radius-${kebab(n)}\` | ${v} |`)
    .join("\n");

  const motionRows = [
    ...Object.entries(brand.motion.duration).map(([n, v]) => `| \`--duration-${kebab(n)}\` | ${v}ms |`),
    ...Object.entries(brand.motion.easing).map(([n, v]) => `| \`--easing-${kebab(n)}\` | \`${v}\` |`),
    ...Object.entries(brand.motion.film ?? {}).flatMap(([n, v]) =>
      typeof v === "object"
        ? Object.entries(v).map(([k, x]) => `| \`motion.film.${n}.${k}\` | \`${x}\` |`)
        : [`| \`motion.film.${n}\` | \`${v}\` |`]),
  ].join("\n");

  const fenceBlocks = {
    "color-raw": `| Raw token | Hex | Role |\n|---|---|---|\n${colorRawRows}`,
    "color-semantic": `| Semantic token | → Raw | Hex | Use |\n|---|---|---|---|\n${colorSemanticRows}`,
    "typography-families": `| Family | Stack | Weights | Role |\n|---|---|---|---|\n${typeFamilyRows}`,
    "typography-scale": `| Token | Web | Print | LH | Tracking | Weight | Family |\n|---|---|---|---|---|---|---|\n${typeScaleRows}`,
    "spacing": `| Token | Value |\n|---|---|\n${spacingRows}`,
    "shadow": `| Token | Value |\n|---|---|\n${shadowRows}`,
    "radius": `| Token | Px |\n|---|---|\n${radiusRows}`,
    "motion": `| Token | Value |\n|---|---|\n${motionRows}`,
  };

  let docSrc = fs.readFileSync(docPath, "utf8");
  for (const [name, body] of Object.entries(fenceBlocks)) {
    const re = new RegExp(`<!-- AUTO:${name} -->[\\s\\S]*?<!-- /AUTO:${name} -->`, "g");
    const replacement = `<!-- AUTO:${name} -->\n${body}\n<!-- /AUTO:${name} -->`;
    docSrc = docSrc.replace(re, replacement);
  }
  fs.writeFileSync(docPath, docSrc);
  console.log(`✓ Updated docs/brand/DESIGN.md  (auto-injected ${Object.keys(fenceBlocks).length} token tables)`);
}

// ---------------------------------------------------------------------------
// public/brand-system.html — static preview page rendered from
// templates/brand-system.html.hbs using the live tokens.
// ---------------------------------------------------------------------------

const previewTemplatePath = path.join(repoRoot, "templates", "brand-system.html.hbs");
if (fs.existsSync(previewTemplatePath)) {
  const SEMANTIC_USE = SEMANTIC_USES;
  const RAW_ROLE = RAW_ROLES;

  const colorRawList = Object.entries(brand.color.raw).map(([name, hex]) => ({
    name: kebab(name),
    hex,
    role: RAW_ROLE[kebab(name)] ?? "",
  }));

  const colorSemanticList = Object.entries(brand.color.semantic).map(([name, ref]) => ({
    name: kebab(name),
    ref: kebab(ref),
    hex: semanticResolved[name],
    use: SEMANTIC_USE[kebab(name)] ?? "",
  }));

  const spacingList = [
    ...Object.entries(brand.spacing.scale).map(([n, v]) => ({ name: String(n).replace(/\./g, "-"), value: v })),
  ];

  // one sample pill per variant, for the brand-system preview
  const art = brand.signatures?.readmeArt ?? { pills: {} };
  const artSlug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const pillSamples = [...new Map(Object.entries(art.pills).map(([label, variant]) => [variant, label])).values()]
    .map((label) => ({ label, src: `../${art.dir}/pill-${artSlug(label)}.svg` }));
  const pillCount = Object.keys(art.pills).length;
  // The mark inlined in currentColor for the closing reveal (a CSS mask of a
  // file does not render from file://).
  const markFile = art.cover?.mark ? path.join(repoRoot, art.cover.mark.replace(/^\//, "")) : null;
  const markSvg = markFile && fs.existsSync(markFile)
    ? fs.readFileSync(markFile, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/<svg([^>]*)>/, '<svg$1 class="mark" aria-hidden="true">').replace(/#fff(?:fff)?\b/gi, "currentColor").replace(/\s(width|height)="[^"]*"/g, (m, k, off, str) => (str.lastIndexOf("<svg", off) === 0 ? "" : m))
    : "";

  const context = {
    identity: brand.identity,
    version: brand.version,
    lastUpdated: brand.lastUpdated,
    colorRawList,
    colorSemanticList,
    spacingList,
    signatures: brand.signatures,
    voice: brand.voice,
    pillSamples,
    pillCount,
    markSvg,
  };

  const src = fs.readFileSync(previewTemplatePath, "utf8");
  const tpl = Handlebars.compile(src, { noEscape: false });
  const html = tpl(context);
  const previewOutPath = path.join(repoRoot, "public", "brand-system.html");
  fs.writeFileSync(previewOutPath, html);
  console.log(`✓ Wrote public/brand-system.html (${html.length} bytes)`);
}

console.log(`\nBrand build OK · v${brand.version} · ${brand.lastUpdated ?? "(no date)"}`);
