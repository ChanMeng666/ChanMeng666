#import "../theme.typ": *
#import "../components.typ": *

// ─── Inline icon helper ──────────────────────────────────────────────────────
// Lucide / simple-icons SVGs (cv/icons/*.svg) are pre-tinted to accent so they
// inherit the document accent without any font dependency.
#let contact-icon(name) = box(
  baseline: 1.4pt,
  image("/cv/icons/" + name + ".svg", height: 7.5pt),
)

// One stacked contact line: icon + clickable label
#let contact-line(icon, label, target: none) = {
  contact-icon(icon)
  h(4pt)
  if target != none {
    link(target, label)
  } else {
    label
  }
}

#let header() = {
  grid(
    columns: (auto, 1fr, auto),
    column-gutter: 1.2em,
    align: (horizon, horizon + left, horizon + left),

    // ── Portrait ───────────────────────────────────────────────────────────
    box(
      radius: 50%,
      clip: true,
      width: 64pt,
      height: 64pt,
      stroke: 1.5pt + accent,
      image("/public/photos/chanmeng-portrait-2026.jpg"),
    ),

    // ── Name + role + tagline ──────────────────────────────────────────────
    {
      text(
        font: sans-display,
        size: size-h1,
        weight: "regular",   // Anton is intrinsically ultra-bold; avoid faux-bold
        fill: primary,
        tracking: 0.02em,    // Caldera display tracking
      )[Chan Meng]
      linebreak()
      v(2pt)
      text(
        size: size-role,
        fill: primary,       // ink — role line is key copy, must stay readable
        weight: "medium",
      )[AI Agent Architect · Full-stack Engineer · AI Tooling Engineer]
      linebreak()
      v(1pt)
      // HIGHLIGHT (OfferHunter resume method, 2026-11-29): the one checkable
      // claim a reader should keep, under the role line and before the stats.
      // The Introduction stays service-led and names no project, so this line
      // is the only place on page 1's top half that names the flagship. Keep
      // it one claim; do not restate it in the Introduction.
      // The motto line that sat here ("Subtraction for life, addition for
      // thought.") was removed the same day (Chan, 2026-11-29): with the
      // highlight in place it was a second slogan competing for the same
      // glance. The motto stays on the brand surfaces and the extended CV.
      text(size: size-meta, fill: ink)[Invented #link("https://archlang.uk/")[ArchLang], an open-source floor-plan compiler, and built the AI design agent ArchCanvas on it as sole engineer.]
      linebreak()
      v(5pt)
      // ── Social-proof stat row — the six metrics merged into FOUR source-
      //    grouped pills (LinkedIn · Newsletter · GitHub · CopilotKit) so the
      //    header reads concise; every number is preserved + bold-accented. ──
      stat-pill-multi[#snum[7,246] LinkedIn followers · #snum[27] recommendations]
      h(space-pill-row)
      stat-pill("1,098", "newsletter subscribers")
      h(space-pill-row)
      // GitHub numbers measured 2026-09-24 (00-basics.yaml reach.metrics): 537
      // stars across own non-fork public repos, floored to 530+.
      stat-pill-multi[#snum[530+] GitHub stars · #snum[237] followers]
      h(space-pill-row)
      // The star count belongs to CopilotKit, not to Chan — EVIDENCE.md's
      // "CopilotKit's stars are context, not achievements". This pill sits
      // in a row of HER numbers (followers, subscribers, own-repo stars), so the
      // attribution has to be carried by the wording: the parenthetical marks
      // 37.5k (25-contributions.yaml, 2026-09-24) as a property of the project.
      // Do not re-flatten it to "CopilotKit contributor · 37.5k stars".
      stat-pill-multi[#snum[2] merged PRs into CopilotKit (#snum[37.5k]-star project)]
    },

    // ── Contact items (stacked, LEFT-aligned within the right slot) ────────
    {
      set text(size: size-tiny, fill: ink)
      set par(leading: 0.85em)
      contact-line("mail", "chanmeng.career\u{0040}gmail.com",
        target: "mailto:chanmeng.career@gmail.com")
      linebreak()
      contact-line("phone", "+64 028 8510 9245",
        target: "tel:+6402885109245")
      linebreak()
      contact-line("map-pin", "Auckland, New Zealand")
      linebreak()
      contact-line("globe", "chanmeng.org",
        target: "https://chanmeng.org/")
      linebreak()
      contact-line("linkedin", "linkedin.com/in/chanmeng666",
        target: "https://www.linkedin.com/in/chanmeng666/")
      linebreak()
      contact-line("github", "github.com/ChanMeng666",
        target: "https://github.com/ChanMeng666")
      linebreak()
      contact-line("calendar", "cal.com/chan-meng/30min",
        target: "https://cal.com/chan-meng/30min")
    },
  )

  v(10pt)
  // Header rule mirrors the section motif: a short orange color-block lead + an
  // ink structural hairline (the accent is a BLOCK, the ink is the RULE).
  grid(
    columns: (46pt, 1fr),
    column-gutter: 7pt,
    align: (left + horizon, left + horizon),
    line(stroke: 2.6pt + accent, length: 100%),            // orange lead block
    line(stroke: 0.7pt + rule.lighten(15%), length: 100%), // ink structural hairline
  )
  v(8pt)
}
