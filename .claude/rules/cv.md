---
paths:
  - "cv/**"
---

# Rules for the CVs and cover letters

Read `cv/README.md` (build, word blacklist, ATS rules) and `cv/TYPST_PITFALLS.md` before editing a `.typ` file. This file adds only what those two do not say.

## Where a career fact is copied
`AGENTS.md` names the four places a title, date, metric or award lives. The CV-side copies:
- `cv/sections/*.typ`: hand-written prose for the two-page CV. Dates are checked against `10-career.yaml` by `npm run check:cv` (error); titles and org URLs only warn (`scripts/check-cv-sync.mjs:1-16`).
- `cv/chan-meng-cv-ats.typ`: its own copy on purpose. Also parsed by `scripts/lib/parse-ats-resume.mjs` into `cv/exports/*.{docx,txt}`, so keep each `role-line(...)` call one argument per line (`check-cv-sync.mjs:17-25`).

These also carry titles and dates; **no gate covers them yet** (audit 2026-10-16). Grep them whenever a title or date changes:
- `cv/extended.typ` (the 22-page extended CV)
- `cv/cover-letter/EVIDENCE.md`
- `docs/ecosystem/lineage.yaml`, the `chanRole` column
- `docs/stories/*.md`, the `role:` front matter

## Typst traps
- `check:cv` is not comment-aware. Never write `role-line` followed by `(` inside a comment in a CV `.typ` file: it is parsed as an entry.
- A bare `~` in markup is a non-breaking space, so `~85%` loses its tilde. Write `\~85%`. Audit with `rg '~\d' cv/**/*.typ` (`cv/TYPST_PITFALLS.md:90-95`).
- A `block` with `height: 100%` inside a grid cell takes the whole page, not the cell (2026-12-01).
- To recolour an SVG mark, read it as text and swap the colour before decoding: `image(bytes(read(path).replace(old, new)), format: "svg")` (2026-12-01).

## Copy
- Keep standard technical terms (RAG, MCP, GKE, Vectorize, pgvector, Next.js…): recruiters who screen AI CVs know them. Add the plain-English outcome, domain or scale beside the term; never replace it with a gloss or define it (2026-05-31).
- The designed two-page CV stays lean: before adding a line, take one out. The header carries one tagline only (motto removed 2026-11-29). Add no new sections; enrich the existing ones (2026-06-07).
- Labelled STAR form (Background / Responsibilities / Action / Result) goes only in the ATS resume or a `cv/variants/` file, never in the designed CV (2026-11-29).

## Build and site sync
- `node cv/build.mjs` (needs typst) builds the two-page CV, the extended CV, the ATS resume and every role variant in `cv/variants/`. It is not part of `npm run build`.
- Which CV is sent where is decided only in `cv/catalog.yaml`: the designed CV for people, a role variant from `cv/variants/` for a portal, the ATS resume when no variant fits or a portal needs `.docx` / `.txt`. Never add a selection table anywhere else. `cv/exports/` is never web-served and nothing in it is copied to the site.
- **A rebuild is not finished until the site is synced** (`cv/README.md:11-26`):
  1. Copy only `public/chan-meng-cv.pdf` and `public/chan-meng-cv-extended.pdf` to `../2d-portfolio/public/` (the sibling `2d-portfolio` checkout, relative to this repo).
  2. In the same commit, bump `PREVIEW_V` in that repo's `src/app/cv/page.tsx`. Without the bump Cloudflare serves the old CV for hours and it looks fine.
  3. Push: push is the deploy. Verify by `sha256sum`, not size.
- Do not rename `public/chan-meng-cv.pdf`: the README "Resume" pill links to it.
