#import "../theme.typ": *
#import "../components.typ": *

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
// ORDER: roles Chan is STILL DOING come first, ranked by importance, then the
// ended ones in the same ranked spirit. ArchCanvas (her own company) leads,
// then FemTech Weekend — the only two current roles since Sep 2026. She Sharp
// ended Sep 2026 and GAVIGO Oct 2026; TechNest sits behind them.
//
// SIX detailed roles is the budget (was five). 2026-09-17: Sanicle came back up
// from the "Previously:" run-on as a full role — Chan asked for the dead space
// at the foot of page 2's left column to go to Experience, and Sanicle is the
// role with the most to say that the run-on was compressing (CTO leading a team
// of five; the watsonx integration and demo IBM's Silver Partner certification
// required). Adding it moved ~4 lines of height into the left column; the
// page-2 foot is now the slack. If anything is added above, check the PDF is
// still 2 pages before anything else.
// Engram stays in the italic "Previously:" run-on (AI Agent Architect, a 45-day cohort that ended
// Jul 2026 — it keeps the fact that matters, the Anthropic Partner Network
// architect-track recruitment and how it happened). The ATS resume is
// deliberately NOT symmetrical: it keeps both as full dated entries with
// bullets, because a parser cannot extract employment from prose. Do not
// "reconcile" the two.
//
// Every summary is written to the outcomes-not-duties rule: what changed, and
// for whom, before the stack that made it happen. No summary opens with a duty
// verb ("Owned", "Responsible for"). Each carries at least one verifiable
// business-outcome metric pulled from
// data/profile/10-career.yaml::work[].impactHeadline. Commit counts and
// solo-percentage ratios are deliberately ABSENT from this CV — they measure
// typing, not the problem solved; where ownership is load-bearing it is stated
// in words ("sole engineer", "built it solo", "led the build"). Do not
// re-add them. Products built at these employers (GAVIGO IRE, She Sharp
// Platform) are referenced by name but NOT re-described — the deep narrative
// lives in Selected Projects for independent OSS work.
//
// BUILT LINES (2026-09-24): the "Built:" line under a summary links to the
// public website or product Chan built for that employer — so a reader sees
// the employer sites are part of her portfolio. No markers and no legend
// (Chan's call). Only where the shard backs it (10-career.yaml): none on
// TechNest (the course platform is her own product, not TechNest's), and
// Sanicle's line carries no links because sanicle.cloud is offline.
#let experience() = section("Experience", {
  role-line(
    title: "Founder & Sole Engineer",
    org: "ArchCanvas",
    org-url: "https://archcanvas.uk/",
    dates: "Apr 2026 — Present",
    location: [Auckland, New Zealand · *Remote*],
    summary: [Architects and self-builders describe a building in plain words and get back a dimensioned floor plan with a 3D preview. Plans drawn as pictures could not be checked, so the product now writes #link("https://github.com/ChanMeng666/archlang")[ArchLang], an open-source compiler with *434 GitHub stars*, a *274-point Show HN* and *12 outside projects* using it (Dec 2026). Every plan passes a compile-and-repair gate, and an edit is exact rather than regenerated.],

    built: [#link("https://archcanvas.uk/")[archcanvas.uk] · #link("https://archlang.uk/")[archlang.uk]],
  )
  role-line(
    title: "Chief Technology Officer",
    org: "FemTech Weekend",
    org-url: "https://www.femtechweekend.com/",
    dates: "Mar 2025 — Present",
    location: [Chengdu, Sichuan, China · *Remote*],
    // "China's first" is pre-cleared in cv/cover-letter/EVIDENCE.md: it
    // survives the enumerable-comparison-set rule ONLY because it is FemTech
    // Weekend's own published self-description. The ATS resume states the
    // attribution out loud ("self-described as"); this two-page document has
    // no slack for the extra clause. Do not delete this marker without also
    // rewording the claim.  copy-lint-ok:R2
    summary: [China's first women's-health-technology organisation outgrew its web platform twice; rebuilt it both times as sole engineer, remotely. Built everything the 2026 Shanghai Summit ran on online, including an application system the founder reviews in batches: four days, *33 speakers*, headlined by Ida Tin.],
    built: [#link("https://www.femtechweekend.com/")[femtechweekend.com], both generations · the 2026 Summit pages and application system],
  )
  role-line(
    title: "Senior Full-Stack Engineer & Website Team Lead",
    org: "She Sharp",
    org-url: "https://www.shesharp.org.nz/",
    dates: "Jul 2025 — Sep 2026",
    location: [Auckland, New Zealand · *Hybrid*],
    summary: [A volunteer-run NZ women-in-STEM charity (*96+ events since 2014*) moved off rented software onto a system it owns: sign-ups, memberships, events, and GPT-4o-mini mentor matching a human approves. Recruited by founder Dr Mahsa Mohaghegh, led the build across *13.3 months*, including a *1,549-person* mailing-list cutover with *0 failures*. Rewrote the charity's recurring work — event setup, newsletters, posters, video — as *11 agent skills* a non-engineer can follow, so the handover was written down before leaving.],
    built: [#link("https://www.shesharp.org.nz/")[shesharp.org.nz] · #link("https://www.shesharp.org.nz/resources/newsletters")[the newsletter] · #link("https://www.shesharp.org.nz/present/aotearoa-ai-hackathon-festival-2026")[the AI Hackathon deck]],
  )
  role-line(
    title: "Founding Principal Engineer, Activation, Execution & AI Systems",
    org: "GAVIGO Inc.",
    org-url: "https://gavigo.com/",
    dates: "Oct 2025 — Oct 2026",
    location: [Wilmington, Delaware, United States · *Remote*],
    summary: [Scroll a feed and the next game is already on standby, with no app-store install — built the Intelligence Layer behind GAVIGO's activation platform. Go orchestrator: a seven-trigger AI rules engine, a warm-pool manager and a five-state activation spine in Redis, on live Kubernetes (GKE) — in controlled proof-stage tests, *78% less application-level startup work* and a startup path cut from *4.45 s to 1.00 s* (not a production SLA), and a DigitalOcean → GCP move in a *30-minute cutover*. Built it solo; promoted Core Engineer → Founding Principal across three contracts.],
    built: [#link("https://ire.gavigo.com/")[ire.gavigo.com], the live activation platform],
  )
  role-line(
    title: "AI Instructor & Mentor",
    org: "TechNest Community",
    org-url: "https://www.technestcommunity.com/",
    dates: "Apr 2026 — Aug 2026",
    location: [St John's, Newfoundland, Canada · *Remote*],
    // TEACHING OUTCOME ONLY. The platform Chan built to host the cohorts used to
    // ride here as a trailing clause; in Sep 2026 it became a full card in
    // Selected Projects (it is her own product, taught from by TWO
    // organisations, not a thing she built for this employer). Do not re-add the
    // platform clause — the section rule is that no card duplicates a role.
    summary: [*30 students graduated and shipped 6 deployed multi-user AI products* in 12 weeks: they arrived knowing only browser ChatGPT and left able to build by directing coding agents. Sole instructor of TechNest's first AI-specialised track, and a *fifth teaching cohort since 2024*.],
  )
  role-line(
    title: "Chief Technology Officer",
    org: "Sanicle",
    org-url: "https://www.linkedin.com/company/sanicleofficial/",
    dates: "Mar 2025 — Feb 2026",
    location: [Tulsa, Oklahoma, United States · *Remote*],
    summary: [A US women's-health startup needed its product off a no-code prototype and into IBM's partner network. Promoted from Senior AI/ML Infrastructure Engineer to CTO leading a *team of five*; rebuilt it as a multi-tenant B2B SaaS for employees and HR teams, and built the IBM watsonx integration and live demo behind Sanicle's #link("https://www.ibm.com/partnerplus/directory/solution/0638")[*IBM Silver Partner*] certification.],
    built: [the company website (Next.js) and the IBM watsonx demo app],
  )
  v(4pt)
  block(above: 0pt, below: 0pt, {
    set par(leading: 0.7em, justify: false)
    text(size: size-tiny, fill: muted, style: "italic")[
      *Previously:* *AI Agent Architect at #link("https://engram.media/")[Engram]* (Albuquerque, NM · remote; recruited onto *Anthropic's Partner Network architect track* after founder Luka Madzarac's own Claude agent surfaced Chan's open-source portfolio — publicly confirmed by him; credentials behind Engram's Partner Network approval) · *#link("https://www.bytedance.com/en/")[ByteDance] backend developer* (Douyin Mall capstone, Youth Training Camp; Spring Boot 3) · *full-stack developer & lead documenter at #link("https://corde.nz/")[CORDE]* (Canterbury, NZ; offline-first React Native field app; 227 of 541 commits in the production repository, the largest share) · *#link("https://www.linkedin.com/company/taxing-mentorship/")[Forward With Her] mentor* (China · remote; 7 of 27 LinkedIn recommendations).
    ]
  })
})
