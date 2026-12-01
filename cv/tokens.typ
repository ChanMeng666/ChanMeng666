// GENERATED FROM data/brand.yaml — DO NOT EDIT.
// Regenerate with: npm run build:brand
// Source of truth: data/brand.yaml v3.0.0
// Last updated:    2026-12-01

// ─── Raw palette ─────────────────────────────────────────────────────────
#let raw-paper = rgb("#F8F7F2")
#let raw-panel = rgb("#F1F1EE")
#let raw-sheet = rgb("#FFFFFF")
#let raw-ink = rgb("#030303")
#let raw-graphite = rgb("#6B6B6B")
#let raw-signal-orange = rgb("#FC5000")
#let raw-oxblood = rgb("#611018")
#let raw-moss = rgb("#5E6220")
#let raw-chartreuse = rgb("#E5F14E")
#let raw-sand = rgb("#E9DDC3")
#let raw-cyber-violet = rgb("#524AE9")
#let raw-pixel-glare = rgb("#F5F28E")

// ─── Semantic tokens (templates consume these) ───────────────────────────
#let canvas-page = rgb("#F8F7F2")
#let canvas-surface = rgb("#F1F1EE")
#let canvas-raised = rgb("#FFFFFF")
#let surface-accent = rgb("#FC5000")
#let surface-ink = rgb("#030303")
#let surface-deep = rgb("#611018")
#let surface-moss = rgb("#5E6220")
#let surface-glare = rgb("#E5F14E")
#let surface-tag = rgb("#E5F14E")
#let surface-sand = rgb("#E9DDC3")
#let ink-primary = rgb("#030303")
#let ink-strong = rgb("#030303")
#let ink-muted = rgb("#6B6B6B")
#let ink-subtle = rgb("#6B6B6B")
#let on-accent = rgb("#030303")
#let on-ink = rgb("#F8F7F2")
#let on-deep = rgb("#FC5000")
#let accent-primary = rgb("#FC5000")
#let accent-editorial = rgb("#FC5000")
#let accent-display = rgb("#FC5000")
#let surface-pill = rgb("#F1F1EE")
#let surface-quote = rgb("#F1F1EE")
#let edge-pill = rgb("#030303")
#let rule-hairline = rgb("#030303")

// ─── Typography ──────────────────────────────────────────────────────────
#let font-display = ("Geist", "Inter", "Helvetica Neue", "Arial")
#let font-body-sans = ("Geist", "Inter", "Segoe UI")
#let font-mono = ("Geist Mono", "JetBrains Mono", "Consolas")
#let font-display-cjk = ("Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei")

// ─── Type scale (print sizes in pt) ──────────────────────────────────────
#let text-display-xl-size = 40pt
#let text-display-xl-leading = 0.97em
#let text-display-xl-tracking = -0.035em
#let text-display-size = 30pt
#let text-display-leading = 0.97em
#let text-display-tracking = -0.03em
#let text-display-lg-size = 24pt
#let text-display-lg-leading = 1em
#let text-display-lg-tracking = -0.025em
#let text-h-1-size = 20pt
#let text-h-1-leading = 1em
#let text-h-1-tracking = -0.02em
#let text-h-2-size = 12pt
#let text-h-2-leading = 1em
#let text-h-2-tracking = -0.02em
#let text-h-3-size = 10pt
#let text-h-3-leading = 1.1em
#let text-h-3-tracking = -0.01em
#let text-body-size = 9pt
#let text-body-leading = 1.5em
#let text-body-tracking = 0pt
#let text-body-lead-size = 10pt
#let text-body-lead-leading = 1.4em
#let text-body-lead-tracking = -0.005em
#let text-meta-size = 8pt
#let text-meta-leading = 1.3em
#let text-meta-tracking = 0pt
#let text-eyebrow-size = 7pt
#let text-eyebrow-leading = 1.2em
#let text-eyebrow-tracking = 0.04em
#let text-mono-size = 8pt
#let text-mono-leading = 1.5em
#let text-mono-tracking = -0.01em

// ─── Spacing (pt) ────────────────────────────────────────────────────────
#let space-0 = 0pt
#let space-1 = 8pt
#let space-2 = 16pt
#let space-3 = 24pt
#let space-4 = 32pt
#let space-5 = 40pt
#let space-6 = 48pt
#let space-7 = 56pt
#let space-8 = 64pt
#let space-10 = 80pt
#let space-12 = 96pt
#let space-16 = 128pt
#let space-0-5 = 4pt
#let space-1-25 = 10pt
#let space-1-5 = 12pt
#let space-2-5 = 20pt
#let rhythm-section = 96pt
#let rhythm-section-tight = 48pt
#let rhythm-section-large = 128pt
#let rhythm-card-padding = 32pt
#let rhythm-element-gap = 8pt
#let rhythm-paragraph = 16pt
#let rhythm-column-gutter = 24pt
#let rhythm-column-gutter-mobile = 16pt

// ─── Layout (golden ratio) ───────────────────────────────────────────────
#let golden-main = 61.8%
#let golden-side = 38.2%
#let golden-gutter = 1.4em
