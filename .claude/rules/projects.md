---
paths:
  - "data/profile/20-projects-flagship.yaml"
  - "data/profile/21-projects-oss-primary.yaml"
  - "data/profile/22-projects-oss-webapps.yaml"
  - "data/profile/23-projects-oss-more.yaml"
  - "data/profile/60-network.yaml"
  - "data/profile/90-meta.yaml"
---

# Rules for projects and the README buckets

Sources are `file:line` as of 2026-10-16. If a line has drifted, grep the quoted phrase.

## Which shard a project goes in
Derived from current membership 2026-10-16; Chan may overrule.
- The shard does not change any output. The loader concatenates 20 → 23 into one `projects` list and `scripts/build.mjs:146-148` sorts it by `priority`. What is shown comes from the `90-meta.yaml` buckets and `tier`, never from the file.
- The header titles ("flagship band", "primary band", "web applications", "AI / creative / …") are 2026-07 README bands and no longer describe the contents. Example: `archlang` and `archcanvas`, the two flagship cards, live in `23`.
- Add a new project at the end of `23-projects-oss-more.yaml`. Every project added since 2026-08 is there (archlang, a11y-loop, the skills, the music videos, genlab-career-academy).
- Do not move an existing entry between shards: the diff is noise and nothing changes.

## README buckets (`meta.x_brand`)
- The `*ProjectIds` lists are the single source of truth for the README and for the "Notable Open Source" block of llms.txt and llms-full.txt (`90-meta.yaml:341-343`). Order in a list is display order (`:427`).
- Buckets today: `flagshipProjectIds` (`:253`), `spotlightProjectIds` (`:262`, focus set for summaries, not a README band), `clientCardProjectIds` (`:403`), `commissionedProjectIds` (`:417`), `aiAgentProjectIds` (`:431`), `openSourceCraftProjectIds` (`:466`), and the `more*` lists (`:468-471`), which stay empty on purpose (`:371-373`).
- `clientCardProjectIds` holds `provenance: client` work only (`:386-387`).
- A sub-project gets no bucket. It rides as a "Sub-projects I built solo" link on its parent card through the parent's `relatedProjectIds` (`:408-413`).
- `commissionedProjectIds` counts as displayed: `engagementRoles[].proofProjectId` must point into a displayed bucket or the build fails (`:414-416`).
- Leaving every bucket keeps a project in llms-full.txt and `dist/profile.json` as a long-tail line, but not in llms.txt (`:378-381`).
- **Keeping the llms narrative.** Taking a project off the README can drop its narrative, because `_openSourcePrimary` in `build.mjs` is derived from the buckets. To keep it, add the id to `llmsOnlyOpenSourceIds` (`:432-441`, value at `:443`).
- `tier: flagship` is auto-selected into `public/cv-llms.txt` (`docs/STATE.md`, GenLAB row). A hidden project never gets that tier.

## Ids that must not return to a display bucket
- Every project with `show.readme: false` (list them with `grep -rn "readme: false" data/profile/2*.yaml`). `npm run lint:kb` fails when one of them is in any `*ProjectIds` bucket.
- `genlab-career-academy` also never gets `tier: flagship`: the lint fails on flagship with `show.cv` or `show.llms` false.
- A project that left the README but keeps its llms narrative has `show: { readme: false, llms: true }` and must be in `llmsOnlyOpenSourceIds` (the lint checks both).
- What `show:` means per surface and each surface's default: `.claude/rules/data-profile.md` § Display.

## Cards and partner logos
- The partner-logo line on a card comes from `organizations[].meta.x_brand.relatedProjectId`, not `projects[].clientOrgId` (`90-meta.yaml:396-401`). The org's `logo:` file must exist, or the card silently falls back to prose. Several orgs may name one project; they render in `60-network.yaml` file order.
- **Org `context`** (the text after the org name on that line, llms.txt, llms-full.txt, `dist/profile.json`): `context: auto` is generated from the related work/volunteer/education entry as "<contextTitle or position> (<Mon YYYY> — <Mon YYYY|Present>)" (`scripts/lib/org-context.mjs`); put a short curated title in `contextTitle`, never the dates. A hand-written `context` is prose only, and `npm run lint:kb` fails on a hand-written title + date string.
- A project with an animated card prints no description beside it; one without a card keeps its text (`docs/STATE.md`; `templates/partials/project-cards.hbs:30-34`).
- A project shown on chanmeng.org shows its film or its animated card, never a still alone; if it has neither, a card gets made (`docs/STATE.md`). Card rules: `.claude/rules/readme-art.md`.
- "Featured by" / "Listed on" lines come from `meta.x_brand.proofStrips`, each backed by a row in that project's `reach` register (`docs/STATE.md`).

## Narrative copy
- GitHub README Suno Cards: the local folder is the private repo. Take public facts from `ChanMeng666/github-readme-suno-cards`, because its tags and commits differ. Say "GitHub Action": no Marketplace listing was found on 2026-11-01.
- Copy limits (no pricing, no dev stats, no private-repo links) are in `CLAUDE.md`. The CORDE commit share is a decided exception, with its basis stated (`docs/STATE.md`, CORDE row).
- A private repo is recorded without `repoUrl`, with a guard that says why (example `20-projects-flagship.yaml:35`). Naming it as plain text, labelled private, is fine for provenance. An expired demo loses its link and becomes `status: archived` (2026-06-12).
- The commit-count ban covers `narrative.impactHeadline` and README section copy. Commit counts may stay in `metrics:` and `narrative.outcomes`; delivery speed ("solo-built in 9 days") and usage or scale numbers are welcome (2026-07-17).
- README dedup works on the data: when a role and a project card share a fact, the card keeps the product stats and the role's `impactHeadline` keeps role facts only. Never delete a YAML entry to dedupe the README; `llms-full.txt` and `dist/profile.json` keep the full record.
- `README_HIDDEN_PROJECT_IDS` in `scripts/build.mjs` keeps a project off the README even when it sits in a bucket, while it stays in llms, `dist/` and LinkedIn.
- GAVIGO, beyond the three-figure rule in `docs/STATE.md`: no patent type or date, no funding stage, no credit amounts. Describe what it does (keeps the next game in a feed on standby and activates it as the viewer arrives, no app-store install); "Instant Reality Exchange" is the product name and stays (2026-10-07).
