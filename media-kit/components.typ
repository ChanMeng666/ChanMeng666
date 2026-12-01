// =============================================================================
// MEDIA-KIT COMPONENTS — Atelier (brand v3) cards for the landscape kit.
// =============================================================================
// Panels, not outlines; Geist Bold display set tight; orange only as a tick,
// a fill, an icon or display-size type (data/brand.yaml › color, and the
// orange-as-text rule of 2026-12-01). Small labels are graphite mono with an
// orange tick. Selection handles (signatures.selectionHandles) frame the one
// photograph per page that leads it.
#import "theme.typ": *
#import "@preview/fontawesome:0.5.0": fa-icon

// The fontawesome package matches the family "Font Awesome 6 Free", but the
// webfont we vendor in media-kit/fonts reports "Font Awesome 6 Free Solid".
// fa-icon forwards extra args to text(), so we override the family here. This
// keeps the kit self-contained (no system font install needed).
#let fa(name) = fa-icon(name, font: "Font Awesome 6 Free Solid")

// The mark, recoloured: the white artwork with its fill swapped.
#let mark(fill, height) = image(
  bytes(read("/public/brands/chan-meng-monkey-white-transparent.svg").replace(regex("(?i)#fff(fff)?\\b"), fill.to-hex())),
  format: "svg", height: height,
)

// ─── Display type ────────────────────────────────────────────────────────────
#let display(size, fill: primary, body) = text(
  font: sans-display, weight: "bold", size: size, fill: fill, tracking: mk-tracking, body,
)
// A display line ending in the orange full stop.
#let display-stop(size, fill: primary, stop: accent, body) = {
  display(size, fill: fill, body)
  display(size, fill: stop)[.]
}

// ─── Eyebrow (graphite mono label after a short orange tick) ─────────────────
#let mk-eyebrow(label, fill: muted, tick: accent) = box({
  box(fill: tick, width: 12pt, height: 2pt, outset: (bottom: 2pt))
  h(7pt)
  text(font: mono, size: mk-meta, fill: fill, tracking: 0.08em, upper(label))
})

// ─── Interior-page section header (eyebrow + display title) ──────────────────
#let mk-section(eyebrow, title) = {
  mk-eyebrow(eyebrow)
  v(10pt)
  display(mk-h1, title)
  v(mk-gap)
}

// ─── Selection handles round a block (four small squares at its corners) ─────
#let handles(body, fill: accent, size: 7pt) = {
  let sq = box(width: size, height: size, fill: fill)
  let off = -size / 2
  box({
    body
    place(top + left, dx: off, dy: off, sq)
    place(top + right, dx: -off, dy: off, sq)
    place(bottom + left, dx: off, dy: -off, sq)
    place(bottom + right, dx: -off, dy: -off, sq)
  })
}

// ─── Full page-height image panel (for half-page bleed splits) ───────────────
#let bleed-image(path, w) = box(
  width: w, height: mk-page-h, clip: true,
  image(path, width: w, height: mk-page-h, fit: "cover"),
)

// ─── Real photo in a rounded frame (in-flow imagery) ─────────────────────────
#let photo-frame(path, width: 100%, height: 120pt, radius: mk-radius) = box(
  width: width, height: height, radius: radius, clip: true,
  image(path, width: width, height: height, fit: "cover"),
)

// ─── Small caption under a photo ─────────────────────────────────────────────
#let mk-caption(body) = block(above: 0pt, below: 0pt, {
  set par(leading: 0.5em)
  text(font: mono, size: mk-tiny, fill: muted, tracking: 0.03em, body)
})

// ─── Icon tile (signatures.iconTile: a duo square, glyph in its partner) ─────
#let icon-tile(icon, fill: surface-deep, glyph: accent, size: 12pt) = box(
  width: 26pt, height: 26pt, fill: fill, radius: 7pt,
  align(center + horizon, text(fill: glyph, size: size, fa(icon))),
)

// ─── Slim speaking-topic row (icon · title · one-line · format) ──────────────
#let topic-row(icon, title, desc, fmt) = block(
  width: 100%, breakable: false, above: 0pt, below: 8pt,
  fill: canvas-surface, radius: mk-radius-tile, inset: (x: 12pt, y: 10pt),
  grid(
    columns: (auto, 1fr, auto), column-gutter: 14pt,
    align: (left + horizon, left + horizon, right + horizon),
    icon-tile(icon),
    {
      text(font: sans, weight: "bold", size: mk-h3, fill: primary, tracking: -0.01em, title)
      v(3pt)
      block(above: 0pt, below: 0pt, { set par(leading: mk-lead-tight); text(size: mk-small, fill: ink, desc) })
    },
    text(font: mono, size: mk-tiny, fill: muted, tracking: 0.06em, upper(fmt)),
  ),
)

// ─── Proof card (signature work — name + one-liner + one metric tag) ─────────
#let proof-card(name, oneliner, metric, metric-label) = block(
  width: 100%, fill: canvas-surface, radius: mk-radius,
  inset: (x: 15pt, y: 14pt), breakable: false,
  {
    text(font: sans, weight: "bold", size: mk-h3, fill: primary, tracking: -0.01em, name)
    v(6pt)
    block(above: 0pt, below: 0pt, {
      set par(leading: mk-lead-tight)
      text(size: mk-small, fill: ink, oneliner)
    })
    v(10pt)
    // The moss duo's bright card, as a tag: ink on chartreuse.
    box(
      fill: glare, radius: 999pt, inset: (x: 9pt, y: 4pt),
      {
        text(font: sans, weight: "bold", size: 10.5pt, fill: ink, tracking: -0.01em, metric)
        text(size: mk-tiny, fill: ink)[ #metric-label]
      },
    )
  },
)

// ─── Big metric tile (reach numbers; orange numerals are display size) ───────
#let metric-tile(value, label) = box(
  width: 100%, height: 62pt,
  fill: canvas-surface, radius: mk-radius-tile,
  inset: (x: 8pt, y: 9pt),
  {
    display(20pt, fill: accent, value)
    v(1fr)
    block(above: 0pt, below: 0pt, {
      set par(leading: 0.5em, justify: false)
      text(size: 7pt, fill: muted, label)
    })
  },
)

// ─── Press / "as featured in" tag ────────────────────────────────────────────
#let press-pill(outlet, note) = box(
  fill: canvas-surface, radius: 999pt, inset: (x: 12pt, y: 7pt),
  {
    text(weight: "bold", size: mk-small, fill: primary, outlet)
    if note != none { text(size: mk-tiny, fill: muted)[  #note] }
  },
)

// ─── Testimonial card ────────────────────────────────────────────────────────
#let testimonial-card(quote, name, role) = block(
  width: 100%, fill: canvas-surface, radius: mk-radius,
  inset: (x: 15pt, y: 14pt), breakable: false,
  {
    display(30pt, fill: accent)[\u{201C}]
    v(-2pt)
    block(above: 0pt, below: 0pt, {
      set par(leading: mk-lead-loose)
      text(size: mk-small, fill: ink, quote)
    })
    v(10pt)
    text(weight: "bold", size: mk-small, fill: primary, name)
    linebreak()
    text(size: mk-tiny, fill: muted, role)
  },
)

// ─── Contact chip backed by a pre-tinted SVG icon (cv/icons/*.svg) ───────────
// A panel tag with no outline; `fill`/`ink` recolor it for a dark ground.
#let svg-chip(icon-path, label, url, fill: canvas-surface, ink: primary) = box(
  fill: fill, radius: 999pt, inset: (x: 11pt, y: 6pt),
  baseline: 0pt,
  link(url, {
    box(baseline: 2pt, image(icon-path, height: 9.5pt))
    h(6pt)
    text(size: mk-small, fill: ink, weight: "medium", label)
  }),
)
