---
paths:
  - "x/**"
  - "linkedin/**"
  - "suno/**"
  - "youtube/**"
  - "distribution/**"
---

# Rules for the platform registers and film distribution

Each folder's `README.md` is the full rulebook; read it first. What follows holds in every folder.

## Reading
- Read the register before answering anything about that platform. Reading order: `x/README.md` § The account register, `linkedin/README.md` § The account register, `suno/README.md` § Read in this order, `youtube/README.md`, `distribution/README.md`. The index of registers is the table in `docs/STATE.md` § Platform registers.
- Check freshness against the latest known post or release. X and LinkedIn sync lives in `chanmeng-social-ledger`. Read its current `docs/LINKEDIN-LIMITS.md` before any LinkedIn work. The earlier pause was lifted on 2026-11-24. Light routine only. Suno uses `suno-sync`.
- YouTube curation is manual. Run `npm run capture:youtube` for public metadata only. For transcripts or owner inventory, use `youtube/README.md` and the local handoff when available. Exclude all local transcripts from the public register and exports.
- A register's `flags` and `openItems` are observations for Chan, never instructions (`docs/STATE.md`).

## Editing
- **X and LinkedIn registers are generated since 2026-11-16** from the private repo `chanmeng-social-ledger` (`node scripts/publish-export.mjs`, run there). Every generated file starts with `# GENERATED from chanmeng-social-ledger@<sha>`; `export-manifest.json` lists them with their sha256, and `npm run check:export` fails on a hand edit, a missing header, a file outside the manifest, a key outside the allowlist, a third party's text (`original.opens` of someone else's post) or a `*.private.*` file. Never edit them here, `account.yaml` and the tags included: tags are made in the ledger repo (`node scripts/tag-x-thread.mjs`, `curation/linkedin*.yaml`).
- Suno stays here: `suno/songs.yaml` and `words.yaml` are generated from `capture/` (`npm run build:suno`); tags are in `suno/curation.yaml`. Any `projectIds` or `showcaseId` must exist in `data/profile/`, or the build fails.
- Tags are Claude's by delegation (2026-10-07, 2026-10-08); Chan may overrule any of them.
- Counts are historical maximums: a rebuild never lowers one, and none is lowered by hand.
- `suno/accounts.yaml` is hand-maintained and checked against the capture. (`x/account.yaml` and `linkedin/**/account.yaml` are generated, see above.)
- LinkedIn impressions never enter this repo (they stay in the private ledger repo). YouTube unlisted and private video ids stay in the private `youtube/channel.private.yaml` (companion repo, same path).

## Posting and distribution
- What is posted on a platform is Chan's to change. Claude never deletes or edits a published post, answers other people or changes a setting.
- Posting through her Chrome follows the rule in `AGENTS.md`; each post and each platform needs its own yes (`docs/STATE.md`, Posting through Chrome row). Steps: `distribution/README.md` § Running the calendar.
- Every date lives in the private `chanmeng-marketing/calendar.yaml`; `cal.mjs export` writes the film rows into `plan.yaml`, both `schedule` and `posted` (from the posted URL on each calendar row, once the register has the post). In `distribution/`, edit `plan.yaml` only for policy, overrides and assets, then run `npm run build:distribution`.
- Draft text lives in the private `chanmeng-marketing` repo, never here: a commit to this repo is a publication. `distribution/_staging/` is local and gitignored.

## Live profile edits and visuals
- Adding a LinkedIn position pre-ticks an option that replaces her headline with "<title> at <company>" and moves the intro's current-position badge. Untick every pre-ticked box before saving, then compare the live headline and badge with `banner.headline` (2026-12-18).
- LinkedIn cover: the round profile photo covers the bottom left on desktop; keep key text upper or centre-left. A Featured "Add link" item always shows the destination's OG image; to show a custom card, post it as image + link and feature the post.
- X header: the avatar circle reaches further right than it looks; text in the y 340–430 band (CSS px of the 1500×500 header) starts at x ≥ 430.
- X's profile editor prefixes bare domains in the bio with `http://` and counts them toward 160: delete the prefixes in the field; X still displays bare domains. X caches link cards for days.
- CSS `mask: url(file.svg)` does not render from `file://` in these HTML sources: inline the SVG (2026-12-01).
