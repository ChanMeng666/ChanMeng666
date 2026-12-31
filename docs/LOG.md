# Log

The chronology of this knowledge base: decisions, facts, display rules, entries added or removed. Append-only, newest at the bottom; never edit or delete a past entry, add a correcting one.
Format: `## [YYYY-MM-DD] <verb> | <subject>`, verb one of decide, add, change, remove, archive, ingest, fix, build; then one line naming the file(s) touched.
Append the entry in the same commit as the change. Wording states decisions, not motives; nothing from a private file.
Latest entries: `grep "^## \[" docs/LOG.md | tail -5`.

## [2026-10-07] decide | ArchCanvas and ArchLang stay in development as her own product
docs/STATE.md (from STATE.md)

## [2026-10-07] remove | Seismophone (`sunostats`) off every visitor-facing surface and cv-llms.txt; pending archive, site stays online
docs/STATE.md, data/profile/90-meta.yaml (from STATE.md)

## [2026-10-07] remove | Chromaflow (`gradient-svg-generator`) off every visitor-facing surface; keeps its llms narrative
docs/STATE.md, data/profile/90-meta.yaml (from STATE.md)

## [2026-10-07] archive | Te Pā Tiaki (`css-tower-defense`) archived and its deployment retired
docs/STATE.md, data/profile/23-projects-oss-more.yaml (from STATE.md)

## [2026-10-07] decide | GAVIGO copy limited to its three approved figures with the boundary note; programmes are participation, not validation
docs/STATE.md (from STATE.md)

## [2026-10-07] decide | YouTube video visibility set by Chan per video
youtube/channel.yaml (from STATE.md)

## [2026-10-07] decide | Tagging of posts and threads delegated to Claude (also 2026-10-08); Chan may overrule any tag
x/posts.yaml, linkedin/curation.yaml (from STATE.md)

## [2026-10-08] add | CORDE on the README
data/profile/90-meta.yaml (from STATE.md)

## [2026-10-08] remove | Google Jobs MCP Server and GitHub README Suno Cards off the README; both keep their llms narrative
data/profile/90-meta.yaml (from STATE.md)

## [2026-10-09] decide | Suno lyrics tracked as a record; quoting one elsewhere is a separate decision
suno/words.yaml (from STATE.md)

## [2026-10-09] change | YouTube descriptions carry a links block
youtube/README.md, youtube/videos.yaml (from STATE.md)

## [2026-10-10] change | Films no longer embedded on the README; the film wall stands under "What I make beyond code", music videos included
public/readme/films.svg, templates/ (from STATE.md)

## [2026-10-12] decide | GenLAB Career Academy in development; on no visitor-facing surface
docs/STATE.md, data/profile/23-projects-oss-more.yaml (from STATE.md)

## [2026-10-12] decide | LYZEN company site not shown; never described as a redesign of the FemTech Weekend site; LYZEN has no logo
docs/STATE.md, data/profile/22-projects-oss-webapps.yaml, data/profile/60-network.yaml (from STATE.md)

## [2026-10-12] decide | Chromaflow no longer maintained; the repo stays public
docs/STATE.md (from STATE.md)

## [2026-10-12] decide | Posting through Chan's Chrome only with exact-text approval and a yes per post and platform
docs/STATE.md, distribution/README.md (from STATE.md)

## [2026-10-12] decide | Two films a week on LinkedIn and X, Tuesday and Thursday; music videos not posted to X or LinkedIn
distribution/plan.yaml (from STATE.md)

## [2026-10-12] decide | Third-party assessment repos and local clones of other people's repos are not recorded
docs/STATE.md (from STATE.md)

## [2026-10-12] decide | Product READMEs are one screen; cut material moves to docs/overview.md in that repo
docs/STATE.md (from STATE.md)

## [2026-10-13] change | A project shown with an animated card has no description beside it on the README
templates/partials/project-cards.hbs (from STATE.md)

## [2026-10-13] remove | README lines that restate another part of the README
templates/ (from STATE.md)

## [2026-10-13] add | DataCamp in the hero "Featured in" line
data/profile/30-recognition.yaml (from STATE.md)

## [2026-10-14] add | "Watch on YouTube" pill on a project whose product has a public film
templates/partials/project-cards.hbs (from STATE.md)

## [2026-10-14] change | "More I've built" renders each project as its own block, not a table row
templates/partials/open-source.hbs (from STATE.md)

## [2026-10-14] decide | A project on chanmeng.org shows its film or its animated card, never a still alone
docs/STATE.md (from STATE.md)

## [2026-10-15] decide | CORDE stated in its placement title, Full Stack Developer and Lead Documenter, in copy and interviews
docs/STATE.md (from STATE.md)

## [2026-10-15] decide | GenLAB may be discussed in interviews without naming the client; live site not shown until cleared
docs/STATE.md (from STATE.md)

## [2026-10-15] add | LYZEN site told in docs/stories; still on no other visitor-facing surface
docs/stories/lyzen-website.md (from STATE.md)

## [2026-10-16] add | Knowledge-base navigation layer
docs/INDEX.md, docs/LOG.md, .claude/rules/, scripts/README.md, scripts/build-kb-index.mjs, CLAUDE.md rewrite, .gitignore global private patterns

## [2026-10-16] add | show: per-surface visibility field
schema/profile.schema.json, data/profile/*.yaml, .claude/rules/data-profile.md

## [2026-10-16] add | ids for awards, certificates, productFilms; typed reference fields
data/profile/30-recognition.yaml, 45-showcase.yaml, 60-network.yaml, 70-linkedin.yaml, 80-events.yaml, scripts/validate.mjs

## [2026-10-16] add | lint-kb: leak, reference, context and provenance checks
scripts/lint-kb.mjs, package.json

## [2026-10-16] change | org context strings generated from work[] dates
data/profile/60-network.yaml, scripts/lib/org-context.mjs, scripts/build.mjs

## [2026-10-16] fix | GAVIGO org context end date Oct 2026; CORDE org context end date Oct 2024
data/profile/60-network.yaml, README.md, llms.txt, llms-full.txt

## [2026-10-16] add | metric source/asOf in the schema; backfill queued in data/_intake
schema/profile.schema.json, .claude/rules/data-profile.md

## [2026-10-16] add | wiki view (build:wiki, gitignored), wikilink check, docs/answers
scripts/build-wiki.mjs, scripts/check-wikilinks.mjs, docs/answers/, docs/stories/README.md, .gitignore, package.json

## [2026-10-16] add | project hooks: guard generated files, validate after shard edits; CI runs lint-kb and wikilink check
.claude/settings.json, .claude/hooks/, .github/workflows/validate-data.yml, CLAUDE.md

## [2026-10-16] fix | wikilink check no longer trips on the `[[wikilink]]` example the index copies from its header
scripts/check-wikilinks.mjs, docs/INDEX.md

## [2026-10-16] remove | .github/profile/README.md, a byte-identical mirror of the TechRosie org profile that rendered nowhere from this repo
.github/profile/README.md

## [2026-10-16] add | source and asOf on 92 visitor-facing and llms metrics (delegated review of data/_intake/metrics-provenance-wave-1-2026-10.md); 6 rows left for Chan
data/profile/20-projects-flagship.yaml, data/profile/21-projects-oss-primary.yaml, data/profile/22-projects-oss-webapps.yaml, data/profile/23-projects-oss-more.yaml

## [2026-10-16] remove | podcasts out of LinkedIn publications copy and the llms claim
data/profile/70-linkedin.yaml, data/profile/90-meta.yaml, data/profile/30-recognition.yaml, docs/STATE.md

## [2026-10-16] decide | blog posts on chanmeng.org are a dated record, exempt from show.site
docs/STATE.md, .claude/rules/data-profile.md, scripts/lint-kb.mjs

## [2026-10-16] fix | FemTech China award copy no longer calls the two organisations the same
data/profile/70-linkedin.yaml, docs/STATE.md

## [2026-10-16] remove | Spotify podcast rows out of basics.profiles
data/profile/00-basics.yaml

## [2026-10-16] fix | FreePeriod narrative no longer conflates FemTech China with FemTech Weekend
data/profile/10-career.yaml

## [2026-10-16] fix | FreePeriod Best Social Media Award attributed to FemTech China everywhere; the two organisations are unrelated (Chan)

## [2026-10-16] add | source and asOf on the last six visitor-facing metrics, verified in the she-sharp, gavigo and femtech-weekend-redthread repositories; lint-kb --strict-provenance is now the gate in check and CI
data/profile/20-projects-flagship.yaml, data/profile/22-projects-oss-webapps.yaml, package.json, .github/workflows/validate-data.yml, .claude/rules/data-profile.md, docs/STATE.md

## [2026-10-17] decide | The chanmeng.org digital twin is a visitor-facing surface: it reads dist/llms-twin.txt and dist/voice.json only, follows show.site and show.llms, carries no commit counts or solo shares and no contact address but hello@chanmeng.org (Chan, delegated)
docs/STATE.md, .claude/rules/twin.md

## [2026-10-17] add | data/voice.yaml, the twin's voice pack in Chan's approved public wording, validated into dist/voice.json by scripts/build-voice.mjs
data/voice.yaml, scripts/build-voice.mjs, scripts/lib/twin-guards.mjs, dist/voice.json, package.json, .claude/hooks/guard-generated.mjs, scripts/build-kb-index.mjs

## [2026-10-17] add | dist/llms-twin.txt, the twin's knowledge text built from the profile and docs/stories, with scripts/check-llms-twin.mjs as its gate (npm run build:twin, npm run check:twin)
scripts/build-llms-twin.mjs, scripts/check-llms-twin.mjs, dist/llms-twin.txt, package.json

## [2026-10-17] add | Save Me a Little of Today (把今天留一小块给我): music video, repo a-little-of-today-mv, on YouTube (fgIGrYIczxc), chanmeng.org/films and the README film wall
data/profile/23-projects-oss-more.yaml, data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, youtube/channel.yaml, scripts/readme-art/assets/films/save-me-a-little-of-today.jpg

## [2026-10-17] decide | Music videos may also be published on bilibili, starting with Save Me a Little of Today (Chan)
docs/STATE.md

## [2026-10-17] add | Liu Zhongjing in Watercolour: ten explainer films, repo lzj-watercolor-films, on chanmeng.org/films only (new film kind explainer, collection kind explainer-series)
data/profile/23-projects-oss-more.yaml, data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md, distribution/plan.yaml, schema/profile.schema.json, scripts/check-ecosystem.mjs, scripts/build-films-data.mjs

## [2026-10-17] add | Liu Zhongjing explainer films: four more watercolour films (fourteen) and a new repo lzj-history-maps (eleven map documentaries), on chanmeng.org/films and YouTube (all 25 uploaded by Chan)
data/profile/23-projects-oss-more.yaml, data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md, distribution/plan.yaml

## [2026-10-17] update | YouTube ids for the 25 Liu Zhongjing explainer films, now public on the channel
data/profile/46-films.yaml, youtube/channel.yaml, youtube/videos.yaml

## [2026-10-17] update | YouTube playlists: three new public playlists (Liu Zhongjing films, Product shorts, Community & events), so every public video is in exactly one
youtube/channel.yaml

## [2026-10-19] add | AI Product Manager Skill (`ai-product-manager-skill`), public repo created 2026-10-16: project entry (tier secondary, no README bucket) and lineage row
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-10-19] decide | AI Product Manager Skill (`ai-product-manager-skill`) off the README and chanmeng.org, no animated card; lineage positioning, stage (maintained) and showcase (listed) set by Claude on her delegation (q52)
docs/STATE.md, data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-10-19] fix | Paige Afanu's LinkedIn URL is now /in/paige-afanu-7b9367110/ (the old peju-afanu vanity redirects there)
data/profile/50-references.yaml, data/profile/60-network.yaml, data/profile/70-linkedin.yaml

## [2026-10-19] decide | Film repos open-sourced: 11 made public (MIT code, CC BY 4.0 media, one-screen READMEs); ten kept private; MV and Liu Zhongjing repos that are public may be linked
docs/STATE.md, docs/ecosystem/lineage.yaml, data/profile/23-projects-oss-more.yaml, data/profile/46-films.yaml

## [2026-10-19] archive | Every finished film (130 files) moved to the gitignored film-archive/; the 23 local film folders deleted
film-archive/README.md, .gitignore, docs/ecosystem/lineage.yaml

## [2026-10-19] add | `repoPublic` on every film and film collection (46 true, 27 false), checked against the repo's visibility in lineage.yaml
data/profile/46-films.yaml, schema/profile.schema.json, scripts/check-ecosystem.mjs, docs/STATE.md

## [2026-10-19] add | Nine earlier and alternative films public on YouTube (ArchCanvas 92-second film, six feature shorts, «Zoom Out», the first echook film); new playlist "ArchCanvas feature shorts"
youtube/channel.yaml, youtube/videos.yaml, data/profile/46-films.yaml, dist/films.json

## [2026-10-19] add | Polygon Heartbeat (`polygon-heartbeat`), a technopop song produced in code: recorded only, on no visitor-facing surface and no video platform
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md

## [2026-10-19] decide | Videos go only into public film repos' READMEs; the upload placeholders removed from the six private film repos
docs/STATE.md

## [2026-10-19] decide | Film videos uploaded to the READMEs of twelve public film repos; the two Liu Zhongjing repos keep YouTube links only
docs/STATE.md

## [2026-10-20] archive | 92 film masters uploaded to `masters-2026-10` releases in their repos; all 130 checked by SHA-256 against GitHub, then the local film-archive/ deleted
docs/film-masters.md, docs/STATE.md, .gitignore

## [2026-10-20] change | stage:distribution downloads the films from GitHub (docs/film-masters.md); the 5 README-only masters added to masters-2026-10 releases; local distribution/_staging removed
scripts/stage-distribution.mjs, docs/film-masters.md, distribution/README.md

## [2026-10-20] archive | polygon-heartbeat: lossless master (FLAC) uploaded to its masters-2026-10 release, stems not kept, local folder deleted
docs/ecosystem/lineage.yaml, docs/STATE.md

## [2026-10-20] add | a11y-loop launch film (`a11y-loop-launch-film`, repo a11y-loop-promo-film, YouTube Qg5QCE_V0Pg) recorded beside the 2:59 film, which stays on show; master in release v1.0.0; which film a11y-loop shows is open for Chan
data/profile/46-films.yaml, data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml, docs/film-masters.md, docs/STATE.md, youtube/channel.yaml, distribution/plan.yaml

## [2026-10-20] decide | a11y-loop shows its 64 s launch film (`a11y-loop-launch-film`, YouTube Qg5QCE_V0Pg): primary, productFilms row, on chanmeng.org (home tools stage and /films); the 2:59 narrated film (`a11y-loop-film`) becomes its earlier version, kept on /films; the 2026-11-12 X post now carries the launch film
data/profile/45-showcase.yaml, data/profile/46-films.yaml, data/profile/23-projects-oss-more.yaml, distribution/plan.yaml, youtube/channel.yaml, docs/STATE.md, public/readme/films.svg (new tile scripts/readme-art/assets/films/a11y-loop-launch-film.jpg)

## [2026-10-20] decide | `awesome-a11y` and `awesome-accessibility` (forks made only to submit a11y-loop for listing) are not registered in lineage.yaml; `check:ecosystem --live` reports them, as expected
docs/STATE.md

## [2026-10-20] plan | a11y-loop launch film goes on LinkedIn too (Chan): native 64 s upload on 2026-11-12, same day as X; draft local, not yet approved
distribution/plan.yaml, distribution/status.yaml, distribution/calendar.md

## [2026-10-20] add | `chan-monkey-illustrations`: agent skill for article and post illustrations starring the brand monkey; in the personal-brand family, linked to the logo and to linkedin-post-skill; no display bucket yet (Chan's call)
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-10-20] change | `linkedin-post-skill` copy brought to 2.3.0: LinkedIn and X, four modes, a visual for every post, no browser step
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-10-20] change | `a11y-loop-film` (2:59) served from R2 (`/media/films/a11y-loop-179s.mp4` and `.jpg`) instead of the site's public/, as a film on /films only; its unused README film-wall thumbnail removed
data/profile/46-films.yaml, dist/films.json, dist/profile.json, scripts/readme-art/assets/films/a11y-loop-film.jpg

## [2026-10-20] change | a11y-loop launch film posted on LinkedIn by Chan, early (planned 2026-11-12): native 64 s upload, post 7518202494695493632; schedule row marked posted until linkedin-sync adds it to the register; X stays on 2026-11-12
distribution/plan.yaml, distribution/status.yaml, distribution/calendar.md

## [2026-10-20] posted | chan-meng-showreel on LinkedIn (7518257065660919809) and X (2112491529579425996), by Chan by hand; schedule rows marked posted until the registers are synced
distribution/plan.yaml, distribution/status.yaml, distribution/calendar.md

## [2026-10-20] ingest | LinkedIn (profile and ArchCanvas page) and X registers synced; the a11y-loop launch film and showreel posts moved from schedule to posted (the X showreel post carries the 112.5 s cut, not the scheduled 55 s); five profile posts, one page post and three X threads tagged
linkedin/, x/, distribution/plan.yaml, distribution/status.yaml, distribution/calendar.md

## [2026-10-21] change | LinkedIn followers raised from 6,452 to 6,502 (live profile, register sync 2026-10-20) under the historical-maximum rule; CVs rebuilt and chanmeng.org synced
data/profile/00-basics.yaml, cv/sections/header.typ, templates/brand-system.html.hbs

## [2026-10-31] add | `archlang-promo-threejs` and its 32 s one-take film (`archlang-one-take-film`, YouTube yxE-t9qwO8w): on /films from R2 as an alternative film; the 68 s film stays the one ArchLang shows; the blog post about it recorded; repo-new check found no other new repo of hers
data/profile/46-films.yaml, data/profile/45-showcase.yaml, data/profile/23-projects-oss-more.yaml, data/profile/30-recognition.yaml, docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-archcanvas.yaml, docs/film-masters.md, docs/STATE.md, distribution/plan.yaml

## [2026-10-31] change | YouTube: the one-take film's title and description set in Studio at Chan's request (public since 2026-10-24, already in Product films)
youtube/channel.yaml, youtube/videos.yaml

## [2026-10-31] ingest | LinkedIn (profile and ArchCanvas page) and X registers synced; 1 profile post and 23 X threads tagged; the film's LinkedIn and X posts moved to `posted`; X capture now finds its tabs by address, not label
linkedin/, x/, distribution/plan.yaml, distribution/status.yaml, distribution/calendar.md

## [2026-10-31] change | LinkedIn followers raised from 6,502 to 6,691 (live profile, register sync 2026-10-31) under the historical-maximum rule; CVs rebuilt and chanmeng.org synced
data/profile/00-basics.yaml, cv/sections/header.typ, templates/brand-system.html.hbs

## [2026-10-31] decide | Agent skills: 15 repos and their skills renamed to `chanmeng-<what-it-does>`; product skills keep the product's name; project ids unchanged
docs/STATE.md, data/profile/47-agent-skills.yaml (new), docs/ecosystem/lineage.yaml, data/profile/23-projects-oss-more.yaml, schema/profile.schema.json, scripts/check-ecosystem.mjs, scripts/lint-kb.mjs

## [2026-10-31] fix | archlang-promo-threejs: positioning, stage and showcase filled as proposals (delegated by Chan); studio-loft X post found never published and corrected in archcanvas-growth
docs/ecosystem/lineage.yaml

## [2026-10-31] decide | One marketing calendar: every date moves to the private `chanmeng-marketing` repo, a daily task opens `/today`, one message may approve several posts shown in full, no unattended posting; `build-master-calendar.mjs` removed, film drafts moved there
docs/STATE.md, CLAUDE.md, distribution/plan.yaml, distribution/README.md, package.json, scripts/build-distribution.mjs, docs/ecosystem/lineage.yaml

## [2026-10-31] decide | Film repos renamed: 26 repos to `film-`, `mv-` and `explainer-` names by the table Chan confirmed; project ids unchanged; `check:ecosystem` guards the rule; YouTube descriptions keep the old addresses, which redirect
docs/STATE.md, docs/ecosystem/lineage.yaml, docs/ecosystem/README.md, docs/film-masters.md, data/profile/, distribution/plan.yaml, scripts/check-ecosystem.mjs

## [2026-10-31] add | `chanmeng-svg-product-card`: the animated README card method as an installable skill in `chanmeng-svg-animation-studio`, installed by `/plugin marketplace add`; corrected that project's figures to 44 primitives and five skills
data/profile/23-projects-oss-more.yaml, data/profile/47-agent-skills.yaml, .claude/rules/readme-art.md

## [2026-10-31] decide | README credit line under "What I build" sends visitors to the `chanmeng-svg-animation-studio` page; worded "method and kit" because the cards build from this repo's own code
docs/STATE.md, templates/partials/featured-work.hbs, docs/ecosystem/lineage.yaml

## [2026-10-31] fix | The studio's one-line description no longer says it builds the README cover; the glyph code takes the font fix from the skill's kit
docs/ecosystem/lineage.yaml, scripts/lib/svg-card/glyphs.mjs

## [2026-10-31] decide | Film visual language: `motion.film` tokens, a film surface, Noto Sans SC Black for Chinese display, the film HUD and the second pass; the vignette and full-frame orange plates allowed in films only; no colour changed
data/brand.yaml, schema/brand.schema.json, scripts/build-brand.mjs, docs/brand/DESIGN.md, docs/STATE.md

## [2026-10-31] decide | The LinkedIn intro film is the first film in the new language; its music may be made in code from the sample libraries in `film-archlang-one-take` and `AI_MUSIC_CREATOR`
docs/STATE.md

## [2026-10-31] add | `chan-meng-motion-intro`, the 52.5 s motion intro: public repo `film-chan-meng-intro`, master in release v1.0.0; a tile on the README film wall, not yet on chanmeng.org/films or YouTube
data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/film-masters.md, docs/STATE.md, scripts/readme-art/assets/films/chan-meng-motion-intro.jpg, public/readme/films.svg

## [2026-10-31] decide | `chan-meng-motion-intro` is shown on YouTube and chanmeng.org/films, not on LinkedIn Featured and not embedded in its repo README; this replaces the slot named in the two entries above
data/profile/46-films.yaml, docs/STATE.md

## [2026-10-31] fix | `film-chan-meng-intro` keeps the standard `FILM` placeholder: Chan's decision was about this profile README, so the film repo's README carries the video like any public film repo; `chan-meng-motion-intro` added to the YouTube register
data/profile/46-films.yaml, docs/STATE.md, youtube/channel.yaml, youtube/videos.yaml

## [2026-11-01] fix | Typst pitfall notes corrected after measuring on 0.14.2 and 0.15.1: §2 cause, §10(a) symptom, /H1 rule
cv/TYPST_PITFALLS.md, cv/README.md, .claude/rules/cv.md, comments in cv/*.typ and cv/variants/*.typ

## [2026-11-01] fix | github-readme-suno-cards entry matched to its repo (commits, Action inputs, toggles, runtime, Action type and tag, roadmap, trending timeline); explore-feed and echook summaries updated
data/profile/21-projects-oss-primary.yaml, data/profile/30-recognition.yaml

## [2026-11-01] change | Review of 12 overdue entries delegated by Chan to Claude, checked against the live articles and repos by keyword match; lastUpdated set on that basis
data/profile/21-projects-oss-primary.yaml, data/profile/30-recognition.yaml

## [2026-11-01] change | 10 published articles moved off recency active: they are finished work (8 recent, 2 historical)
data/profile/30-recognition.yaml

## [2026-11-01] fix | Suno cards: Action pinned to the new v0.3.0 tag; "GitHub Marketplace" dropped because no listing was found; FemTech summary says video link and one IBM representative
data/profile/21-projects-oss-primary.yaml, data/profile/30-recognition.yaml

## [2026-11-01] change | chanmeng-typst entry matched to v0.6.0 and the renamed paths; recency back to recent after the release; publication recency rule recorded
data/profile/23-projects-oss-more.yaml, docs/STATE.md, docs/operations/README.md, docs/ecosystem/lineage.yaml, .claude/rules/recognition-linkedin.md, .claude/rules/projects.md

## [2026-11-01] add | ArchLang in ChatGPT film: public repo, release v1.0.0, YouTube, /films; the plugin link and film repo added to ArchLang's extra links
data/profile/46-films.yaml, data/profile/45-showcase.yaml, data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-archcanvas.yaml, docs/film-masters.md, docs/STATE.md, youtube/channel.yaml, distribution/plan.yaml

## [2026-11-02] change | ArchLang's film on show is now the ArchLang in ChatGPT film (82 s), delegated by Chan to Claude; the 68 s film stays on /films; two a11y-loop listing forks catalogued; registers synced after the posts of 2026-11-01
data/profile/45-showcase.yaml, data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, distribution/plan.yaml, x/posts.yaml, linkedin/curation.yaml, linkedin/account.yaml

## [2026-11-02] change | LinkedIn followers raised from 6,691 to 6,697 (live profile, register sync 2026-11-02) under the historical-maximum rule; ArchLang tests raised from 4,338 to 12,882 passing (2 skipped, 445 files, `npx vitest run` on main at 18127701); CVs rebuilt and chanmeng.org synced
data/profile/00-basics.yaml, data/profile/10-career.yaml, data/profile/23-projects-oss-more.yaml, data/profile/70-linkedin.yaml, cv/sections/header.typ, templates/brand-system.html.hbs, docs/stories/archlang.md

## [2026-11-02] add | `digital-avatar` (private talking-head video pipeline, recorded only: no bucket, no repoUrl) to the projects; `digital-avatar` and `technest-anniversary-video` to the repo catalog
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-11-02] add | TechNest second-anniversary film (`technest-anniversary-message`, YouTube OhJmWsi1l4Y) on chanmeng.org/films and the README film wall; repo `technest-anniversary-video` renamed `film-technest-anniversary` and kept private
data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md, docs/film-masters.md, scripts/readme-art/assets/films/technest-anniversary-message.jpg, public/readme/films.svg

## [2026-11-02] change | YouTube OhJmWsi1l4Y titled and described (text approved by Chan in chat) and added to Brand films; local working folder of film-archlang-one-take deleted after its film and code were checked against GitHub
youtube/channel.yaml, youtube/videos.yaml

## [2026-11-02] add | `a11y-loop-archive` (private repository of a11y-loop working material) to the projects, recorded only and shown nowhere, and to the repo catalog
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md

## [2026-11-03] add | YouTube: four ArchCanvas vertical cuts published as Shorts in Product shorts (the 92-second film, Talk to your plan, The check, «Zoom Out»), text approved by Chan in chat; its 4:5 and 1:1 cuts kept private
youtube/channel.yaml, youtube/videos.yaml

## [2026-11-04] fix | JSON-LD sameAs takes identity profiles only: mail, CV download, Discord invite, newsletter anchor, booking and tip links are dropped (shared rule in scripts/lib/same-as.mjs)
scripts/lib/same-as.mjs, scripts/build.mjs, cv/build-jsonld.mjs, public/cv.jsonld

## [2026-11-04] change | `serpdata-api-test` recorded as not archived (matches GitHub), stays private
docs/ecosystem/lineage.yaml

## [2026-11-04] add | `chanmeng-chat-story-video`: private chat-story video template, new lineage family `marketing-tools`; recorded, shown nowhere
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-11-04] change | `digital-avatar` moves to lineage family `marketing-tools`
docs/ecosystem/lineage.yaml

## [2026-11-04] add | `archlang-lab` and `archcanvas-lab` in lineage family `archlang-archcanvas` (private, shown nowhere)
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-archcanvas.yaml, docs/ecosystem/archlang-archcanvas.md

## [2026-11-04] fix | ArchLang paper status: arXiv declined the preprint on 2026-10-06 and the two conference cuts were never submitted; "submitted to arXiv" removed
data/profile/10-career.yaml, data/profile/30-recognition.yaml, data/voice.yaml

## [2026-11-04] change | ArchCanvas status: live and maintained, thinned over time; development centres on ArchLang; no planned-launch wording
data/profile/10-career.yaml, cv/variants/*.typ, docs/STATE.md

## [2026-11-06] remove | Vitex site recorded as retired (no live url, status archived); GHCR packages `easy-resume/web` and `sunostats/web` deleted
data/profile/23-projects-oss-more.yaml, docs/operations/README.md, docs/ecosystem/lineage.yaml

## [2026-11-06] fix | ArchLang: stale snapshot counts (versions, tests, commits, ADRs) dropped or dated; canonical tagline; hosted MCP and skills.sh links; wiki lists external links
data/profile/10-career.yaml, data/profile/23-projects-oss-more.yaml, data/profile/70-linkedin.yaml, scripts/build-wiki.mjs, scripts/build-video-data.mjs

## [2026-11-06] add | `film-archlang-explainer-and-shorts`: public ArchLang explainer (91 s plus cutdowns), recorded in lineage family `archlang-archcanvas`; not yet on chanmeng.org/films or YouTube
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-archcanvas.yaml, docs/ecosystem/archlang-archcanvas.md, data/profile/46-films.yaml, docs/film-masters.md, docs/STATE.md

## [2026-11-06] change | Every public skill installs with `npx skills add ChanMeng666/<repo>` first (the install that lists it on skills.sh); repo-only skills here and in chanmeng-svg-animation-studio marked `metadata.internal`
data/profile/47-agent-skills.yaml, .claude/skills/*/SKILL.md

## [2026-11-07] add | Two public ArchLang film repos recorded: `film-archlang-drawing-stands-up` (renamed from `archlang-cinematic` under the film repo naming rule) and `film-archlang-2d-3d`; five listing-submission forks of 2026-11-06 recorded as not her projects; not yet on chanmeng.org/films or YouTube
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-archcanvas.yaml, docs/ecosystem/archlang-archcanvas.md, data/profile/46-films.yaml, docs/film-masters.md, docs/STATE.md

## [2026-11-07] display | Three ArchLang films on chanmeng.org/films: `archlang-explainer-film`, `archlang-drawing-stands-up`, `archlang-plan-to-3d` (720p MP4 on R2); not on YouTube yet. Fork `awesome-ai-plugins` deleted after its PR merged
data/profile/46-films.yaml, docs/ecosystem/lineage.yaml

## [2026-11-07] remove | Listing forks `Awesome-AECO` and `awesome-accessibility` deleted after their PRs merged; STATE and operations notes on listing forks corrected
docs/ecosystem/lineage.yaml, docs/STATE.md, docs/operations/README.md

## [2026-11-07] display | Three ArchLang films and their 9:16 cuts on YouTube (Product films, Product shorts): youtubeId and shortYoutubeId recorded; titles, descriptions, thumbnails and subtitles set in Studio with the text Chan approved
data/profile/46-films.yaml, youtube/channel.yaml, youtube/videos.yaml, distribution/

## [2026-11-07] display | ArchLang narrated demo (HVRRvgif8cQ) public on YouTube (Chan); still off chanmeng.org/films. Chat-story Short S1iHLvz4V_Q recorded in the channel register
data/profile/46-films.yaml, docs/STATE.md, youtube/channel.yaml, youtube/videos.yaml

## [2026-11-08] display | ArchLang shows `ArchLang, from plan to 3D` (film-archlang-2d-3d) instead of the ChatGPT film: productFilms, README pill and film wall, chanmeng.org tools stage (30 s cut), archlang.uk, archlang README, YouTube playlist order
data/profile/45-showcase.yaml, data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/STATE.md, public/readme/films.svg

## [2026-11-08] display | ArchLang narrated demo (`archlang-demo`) on chanmeng.org/films (Chan): 720p MP4 on R2; its repo stays private
data/profile/46-films.yaml, docs/STATE.md

## [2026-11-10] add | Guest episode of Women of the Island (小岛的女人们, YouTube Zxd1W4E0SUk) in publications[], first in the README hero line, now six names (Chan); project women-of-the-island-episode-kit for the two private repos made for it; new uploads to her channel recorded in the private YouTube register
data/profile/30-recognition.yaml, data/profile/23-projects-oss-more.yaml, templates/partials/hero.hbs, scripts/build.mjs, .claude/rules/data-profile.md, docs/STATE.md

## [2026-11-10] display | Women of the Island episode: blog post on chanmeng.org (2d-portfolio 30a4b43), posted on X with the text Chan approved that day. On LinkedIn Claude first posted it as text with the link in a first comment; Chan replaced that by hand with a share from the YouTube video (link card, same text without the link line)
docs/STATE.md

## [2026-11-10] fact | LinkedIn followers raised to 6,735 (live, register sync), historical-maximum rule: shard, two-page CV header, brand-system page, chanmeng.org showcase stat; CVs rebuilt and synced to the site (PREVIEW_V 28)
data/profile/00-basics.yaml, cv/sections/header.typ, templates/brand-system.html.hbs

## [2026-11-12] display | README Writing opens with the 3 newest chanmeng.org posts, picked by date (`meta.x_brand.latestArticleCount`), ahead of the five curated picks; `npm run capture:blog` reads the site's RSS into blog/capture/latest.json in the daily CI build, so a post published on the site needs no hand edit here; a post with no publications[] entry is filled in from the feed (count 55 → 62)
scripts/capture-blog.mjs, scripts/build.mjs, templates/partials/writing.hbs, data/profile/90-meta.yaml, .github/workflows/build-readme.yml, package.json

## [2026-11-13] change | ArchLang leads the public line: basics summary, LinkedIn About and the ArchCanvas experience, LinkedIn Featured cut to CV / GitHub / Cal
data/profile/00-basics.yaml, data/profile/70-linkedin.yaml, data/profile/23-projects-oss-more.yaml, x/account.yaml

## [2026-11-13] build | ArchLang README card adds the 3D preview: the same gallery plan, raised by @chanmeng666/archlang-3d, is the still frame
scripts/cards/archlang.mjs, scripts/cards/archlang-preview.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-11-13] fix | ArchLang README card's 3D preview uses the archlang-3d end camera (45°, lens 30°) and turns through a full circle, last frame held; roof stays hidden, as in the preview
scripts/cards/archlang-preview.mjs, scripts/cards/archlang.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-11-13] build | ArchLang README card redesigned: a Plan | 3D switch opens a scene of frames from @chanmeng666/archlang-3d's own viewer (the plan rises, then turns a full circle) beside `archlang3d build` writing the GLB and its four checks; the vector projector is removed; loop 35 s
scripts/cards/archlang-3d-frames.mjs, scripts/cards/assets/archlang-3d/, scripts/cards/archlang.mjs, scripts/cards/archlang-preview.mjs (removed), public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-11-13] fix | ArchLang README card's 3D frames re-rendered from the current archlang-3d build (door and window outlines only round the reveal, ground plane, opening trim); the turn is a frame every 10°, eased in and out, with the rise scaled into its first frame; loop 37 s
scripts/cards/archlang-3d-frames.mjs, scripts/cards/assets/archlang-3d/, scripts/cards/archlang.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-11-13] build | ArchLang README card's 3D turn plays as the GAVIGO card's phone does: 72 frames 5° apart at low WebP quality, cut hard as one filmstrip, under a slow eased push-in; card 608 KB
scripts/cards/archlang-3d-frames.mjs, scripts/cards/assets/archlang-3d/, scripts/cards/archlang.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-11-15] add | x-sync and linkedin-sync gain an optional read-only reconcile step against her private interaction ledger (ids and counts only; nothing is written or copied into this repo)
.claude/skills/x-sync/SKILL.md, .claude/skills/linkedin-sync/SKILL.md, x/README.md, linkedin/README.md

## [2026-11-15] add | chanmeng-video-podcast-editor (private skill repo, created 2026-11-13) recorded as a project and an agent skill, shown nowhere; listing forks awesome-remote-mcp-servers and awesome-cad catalogued as listing submissions for ArchLang
data/profile/23-projects-oss-more.yaml, data/profile/47-agent-skills.yaml, docs/ecosystem/lineage.yaml

## [2026-11-15] decide | chanmeng-video-podcast-editor is a private skill for her own use: stays private, on no visitor-facing surface; positioning, stage and showcase delegated and set (stage maintained, showcase hidden)
docs/STATE.md, data/profile/23-projects-oss-more.yaml, data/profile/47-agent-skills.yaml, docs/ecosystem/lineage.yaml

## [2026-11-15] build | docs/ecosystem/archlang-context.md: the ArchLang repo graph for agents (rules, mermaid, local paths, GitHub repos, workspaces, npm consumers, every edge), generated from lineage.yaml and the local checkouts; two stale localFolder values cleared
scripts/build-archlang-context.mjs, package.json, docs/ecosystem/archlang-context.md, docs/ecosystem/lineage.yaml, data/profile/47-agent-skills.yaml, docs/ecosystem/archlang-archcanvas.md, docs/ecosystem/README.md, scripts/build-kb-index.mjs

## [2026-11-15] remove | docs/ecosystem/archlang-archcanvas.md and archlang-archcanvas.yaml retired; their rules, traps, path coupling and licences moved into the generated archlang-context.md, now the family's detail file
docs/ecosystem/lineage.yaml, docs/ecosystem/README.md, scripts/build-archlang-context.mjs, scripts/build-kb-index.mjs, docs/ecosystem/archlang-context.md

## [2026-11-16] change | X and LinkedIn registers are generated from the private repo chanmeng-social-ledger by a gated export (canary test, allowlist, privacy scan, manifest); captures, curation files and the two register builders moved there; `npm run check:export` replaces `check:x` and `check:linkedin-register`; the x-sync and linkedin-sync skills moved there and leave stubs here
x/posts.yaml, x/account.yaml, linkedin/account.yaml, linkedin/posts.yaml, linkedin/posts/, linkedin/company/archcanvas/, export-manifest.json, export-allowlist.json, scripts/check-export.mjs, package.json, .claude/hooks/guard-generated.mjs, .claude/rules/registers.md, .claude/skills/x-sync/SKILL.md, .claude/skills/linkedin-sync/SKILL.md, x/README.md, linkedin/README.md, docs/STATE.md, CLAUDE.md

## [2026-11-16] remove | other people's text from the current version: the opening lines of 69 reshared third-party LinkedIn posts (`original.opens`; author and link stay) and the Reddit quotes in docs/stories/echook.md (paraphrased, links kept); git history is not rewritten
linkedin/posts.yaml, linkedin/posts/, docs/stories/echook.md

## [2026-11-17] change | ArchCanvas development restarted (2026-11-16): plan quality, keeping up with the ArchLang core, the 3D preview, renderings made from it, sign-up attribution; ArchLang development continues; no copy says a launch is planned. The archcanvas → archlang edge cites ^1.62.0 and archlang-3d ^0.8.1
docs/STATE.md, scripts/build-archlang-context.mjs, docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md

## [2026-11-17] archive | Seismophone (`sunostats`) shut down: site, Worker, R2 cache and database deleted, repo archived; shard set to status archived, recency deprecated, no live url; README-cards companion link removed
data/profile/21-projects-oss-primary.yaml, data/profile/22-projects-oss-webapps.yaml, docs/STATE.md, docs/operations/README.md, docs/ecosystem/lineage.yaml, cv/assets/extended/SHOT-LIST.md

## [2026-11-17] change | ArchLang 1.63.0 and archlang-3d 0.9.0 released; ArchCanvas depends on archlang-3d ^0.9.0 (its "Download GLB") and keeps archlang ^1.62.0
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md

## [2026-11-17] add | chanmeng-social-ledger in the repo lineage (private data-export repo, three relations); x-sync and linkedin-sync skills point at it; three film folders get their localFolder
docs/ecosystem/lineage.yaml, data/profile/47-agent-skills.yaml

## [2026-11-17] decide | Claude fills positioning, stage and showcase for every repo without asking (q55); filled for 107 rows that lacked them; chanmeng-social-ledger stays private
docs/STATE.md, docs/ecosystem/README.md, docs/ecosystem/lineage.yaml, CLAUDE.md

## [2026-11-17] fix | ArchLang/ArchCanvas family map: two successor-of edges between ArchCanvas film repos removed (q31: they coexist); ten missing edges added (films on /films, README cards, marketing, SERP study); family summary corrected
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md

## [2026-11-17] remove | Listing fork awesome-mcp-servers deleted after its PRs merged (ArchLang #14383, Google News #163); the other nine forks wait for their PRs, no deadline
docs/ecosystem/lineage.yaml, docs/STATE.md

## [2026-11-17] change | suno-research-private paused (Chan): no further development; its five workflows disabled, stage maintained → paused
docs/ecosystem/lineage.yaml

## [2026-11-17] archive | suno-research-private archived read-only (Chan); stage paused → done
docs/ecosystem/lineage.yaml

## [2026-11-18] fix | suno-research-private archive checklist completed: two bot PRs closed, last Actions cache deleted, re-archived; STATE no longer says the Suno probe keeps running
docs/ecosystem/lineage.yaml, docs/STATE.md

## [2026-11-18] decide | GitHub Actions spending capped by a monthly Actions budget that stops usage at its limit; no self-hosted runner for now; ArchCanvas CI cut to three billed jobs with drafts running none (archcanvas PR #323)
docs/operations/README.md, docs/STATE.md

## [2026-11-18] change | ArchCanvas CI: prose-only PRs run one small leg (~1.7 min vs ~18), docs/tests-only merges start no deploy, node_modules cache seeded from main, one CI run per PR (archcanvas PRs #331-#333)
docs/operations/README.md

## [2026-11-19] change | ArchCanvas on ArchLang 1.64.0 (1.65.0 not yet consumed) and its state read from the newest archcanvas-lab handoff; CI heavy legs on arm64 (~10.3 min per code PR), dependency PRs on x64, guard-tests before push, November's included minutes used up 2026-11-18, deploys now the largest lever (archcanvas PRs #337, #339, #343)
docs/operations/README.md, docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md, scripts/build-archlang-context.mjs

## [2026-11-19] decide | Positioning sentence is "I build AI products and the checks that keep them honest." (Chan, with the chanmeng.org redesign): canonical tagline, LinkedIn headline and About opening, twin intros, FAQ specialty answer, ATS summary and cv-llms positioning carry it; "survive production" and "not demos" framings retired
data/profile/90-meta.yaml, data/profile/00-basics.yaml, data/profile/70-linkedin.yaml, data/voice.yaml, cv/chan-meng-cv-ats.typ, cv/build-llms-txt.mjs, scripts/build-llms-twin.mjs, templates/brand-system.html.hbs

## [2026-11-19] decide | Availability reads "Open to founding-team and senior AI engineering roles, client projects, and AI-tooling advice." (Chan, with the chanmeng.org redesign); the engagement roles, scopes and proof projects are unchanged
data/profile/90-meta.yaml, data/profile/70-linkedin.yaml, data/voice.yaml, scripts/build-llms-twin.mjs

## [2026-11-19] decide | CORDE Mobile is a commercial project in active use by CORDE's water and civil crews (Chan), superseding the films note to say no more about its use; no placement, coursework or student-project wording on any surface or generated file; the work title loses "(Lincoln University COMP693 Industry Placement)"; CORDE does not endorse the film and its names and places stay fictional
docs/STATE.md, data/profile/10-career.yaml, data/profile/23-projects-oss-more.yaml, data/profile/46-films.yaml, data/profile/60-network.yaml, data/profile/70-linkedin.yaml, data/profile/90-meta.yaml, data/voice.yaml, templates/partials/experience.hbs, cv/extended.typ, docs/stories/corde-mobile-application.md (front matter), docs/ecosystem/lineage.yaml (chanRole; end month 2024-10 to match work[corde])

## [2026-11-19] fix | GAVIGO ran Oct 2025 – Oct 2026 everywhere: the gavigo-ire role narrative said she "stepped down Sep 1 2026" (that was the notice; last working day 2026-10-05), the cover-letter evidence and two comments said Sep 2026
data/profile/20-projects-flagship.yaml, data/profile/23-projects-oss-more.yaml, cv/cover-letter/EVIDENCE.md, cv/chan-meng-cv-ats.typ

## [2026-11-19] fix | ArchCanvas copy law applied to the remaining sources: no "buildable" or "a plan you can actually build from"; it is an AI architectural designer that produces a dimensioned floor plan
cv/sections/experience.typ, cv/extended.typ, data/profile/10-career.yaml, data/profile/23-projects-oss-more.yaml

## [2026-11-19] fix | The engagement CTA email (engagementAvailability.cta.secondary, printed in llms.txt and llms-full.txt) is hello@chanmeng.org, the one public contact address; it was chanmeng.dev@gmail.com
data/profile/90-meta.yaml

## [2026-11-19] fix | LinkedIn CORDE copy checked against work[corde] and the ruling: the Lincoln University activities line gives the dates (Jun – Oct 2024) and says "a commercial ... app in active use"; the CORDE experience title is the full work title, Full Stack Developer & Lead Documenter
data/profile/70-linkedin.yaml

## [2026-11-19] decide | Visit attribution: the primary chanmeng.org link on each surface carries ?ref=github (README hero), ?ref=linkedin (LinkedIn website field), ?ref=x (X website field, pinned thread) or ?ref=youtube (channel description and links, new video Links blocks); CV PDFs, JSON-LD and llms files stay bare
docs/STATE.md, templates/partials/hero.hbs, data/profile/70-linkedin.yaml

## [2026-11-19] change | X copy and both banners carry the 2026-11-19 rulings: bio v4 and pinned thread v4 (positioning, availability, ArchCanvas as an AI architectural designer, ?ref=x), the pinned image says "a dimensioned floor plan", the X header and YouTube banner tagline is the positioning sentence; written and rendered, not yet applied on X or YouTube
x/x-profile.md, x/x-pinned-tweet.md, x/x-strategy.md, x/media/pinned-products.html, x/header/header.html, youtube/banner/banner.html

## [2026-11-19] change | YouTube staged for the 2026-11-19 rulings: channel link ?ref=youtube, contact email hello@chanmeng.org, new video Links blocks use ?ref=youtube; the CORDE film and all-in-one film descriptions to be edited in Studio (text in the apply sheet), then capture:youtube
youtube/channel.yaml, youtube/README.md

## [2026-11-19] decide | hello@chanmeng.org is the one public contact address, CVs excepted: new basics.publicEmail feeds the Email profile, README, llms files, dist/, twin, media kit and LinkedIn cover; basics.email (chanmeng.career@gmail.com) stays the CVs' own
data/profile/00-basics.yaml, schema/profile.schema.json, scripts/validate.mjs, scripts/build.mjs, scripts/build-llms-twin.mjs, templates/partials/jsonld-block.hbs, media-kit/chan-meng-media-kit.typ, linkedin/linkedin-services/cover.html, docs/STATE.md

## [2026-11-19] decide | No ?ref=youtube backfill on existing video descriptions (no API write access; new and edited descriptions only); the two ArchCanvas titles (rUZAiXgt9JY, 3GrW5o63p5I) staged as "your AI architectural designer", to be applied in Studio by hand
youtube/README.md, youtube/channel.yaml

## [2026-11-19] change | Copy rulings applied live by hand: YouTube (channel description, link, email, banner, two video descriptions, two ArchCanvas titles), LinkedIn (headline, About, website `?ref=linkedin`, Services overview, CORDE title, Lincoln activities line, cover), X (website `?ref=x`, header); X bio and pinned post left as they are; LinkedIn CORDE project description left as is (live text newer: known drift); CORDE end date on LinkedIn (Jun–Nov 2024 vs `work[corde]` 2024-10) an open question
youtube/channel.yaml, youtube/videos.yaml, docs/STATE.md

## [2026-11-19] add | 15 public YouTube videos registered from the day's capture (Chan): the ArchLang chat-story Short dPNgGUzUA0U and fourteen Women of the Island uploads (the AI-edited fast cut, the pre-interview highlights, twelve Shorts); public count 114 (84 videos + 30 Shorts); none added to films
youtube/channel.yaml, docs/STATE.md

## [2026-11-19] change | CORDE follows the live LinkedIn text (Chan): LinkedIn project and Experience descriptions copied verbatim from the live forms; commit share 227 of 539 in the production repository (42%), Luke Shi 28.6%, Xue Zheng 25.8%, superseding the original-repository basis (236 of 413, kept in the metric note); the fork on React Native 0.83 today (0.74 at handover kept); story follow-up says the app is in active use; CORDE end date 2024-10 confirmed and both CORDE open items closed
data/profile/70-linkedin.yaml, data/profile/23-projects-oss-more.yaml, data/profile/10-career.yaml, data/profile/90-meta.yaml, cv/sections/experience.typ, docs/stories/corde-mobile-application.md, docs/STATE.md
## [2026-11-19] decide | X: bio replaced with the v4 text and the three-post v4 intro thread posted (root 2123278924406997084), deliberately not pinned; the ArchLang post 2121084644208869652 stays pinned (Chan); X sources call it the intro thread
x/x-pinned-tweet.md, x/x-profile.md, x/README.md, docs/STATE.md

## [2026-11-19] fix | CORDE ended in November 2024 (Chan, final; supersedes the same day's "October" and the 2026-10-15 October end): work[corde] endDate 2024-11, lineage chanRole, the ATS CV and six CV variants, the extended CV comment, the LinkedIn project range (Jun – Nov 2024) and experience duration (6 mos), the Barry Clark claim, the story period; the handover stays in October 2024
data/profile/10-career.yaml, docs/ecosystem/lineage.yaml, cv/chan-meng-cv-ats.typ, cv/variants/*.typ, cv/extended.typ, data/profile/70-linkedin.yaml, data/profile/90-meta.yaml, docs/stories/corde-mobile-application.md, docs/STATE.md

## [2026-11-19] fix | CORDE figures recounted from the repositories: commits 227 of 541 in the production repository (42%; Luke Shi 32.3%, Xue Zheng 25.7%), replacing LinkedIn's 539 and confirming the 2026-10-08 reading of 541; React Native 0.74.2 at handover, 0.83.1 in the fork today; API documents 14 on eight topics plus one priority list (15 files); LinkedIn copy corrected and waiting for Chan to apply
data/profile/23-projects-oss-more.yaml, data/profile/10-career.yaml, data/profile/70-linkedin.yaml, data/profile/90-meta.yaml, cv/sections/experience.typ, docs/stories/corde-mobile-application.md, docs/STATE.md

## [2026-11-19] fix | The 15 YouTube videos registered that day, confirmed signed out with yt-dlp: Auckland publish dates (dPNgGUzUA0U 2026-11-18, the other fourteen 2026-11-17), playlists (the two Women of the Island long cuts in Chan's public playlist "Chan Meng's Video Podcasts · Edited Entirely by AI", now registered; the thirteen Shorts in none), and the two long cuts given the new register kind podcast-cut; no "to be confirmed" left on them
youtube/channel.yaml, docs/STATE.md

## [2026-11-21] change | ArchCanvas state after the 2026-11-20 release: the rebuilt public site and first-run flow went live; the next stage is judged by time to a first design and the share of first designs passing the checks (no targets set); agent context now reads archcanvas main 976d284 and points at the archcanvas-lab handoff 2026-11-21-handoff-public-pages-and-first-run.md
scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-11-22] change | ArchCanvas card: the Render chapter is now a 3D preview chapter (a still of the product's own 3D preview of the demo townhouse replaces the AI rendering; step label "3D preview"; title and alt text say "shows it in a 3D preview")
scripts/cards/archcanvas.mjs, scripts/cards/assets/archcanvas/, public/cards/archcanvas.svg, docs/animated-svg-cards.md

## [2026-11-22] change | ArchCanvas copy true after the 2026-11-22 round: no AI renderings (the 3D preview is the only picture; the rendering chain told in the past tense), a first design before sign-up kept by a one-step account, users' images in Cloudflare R2, 8 agent tools, 18 tables, a generation is a plan plus a background critique, the git-repo export (retired 2026-08-22) dropped; STATE.md records her 2026-11-22 ruling and a LinkedIn by-hand item
data/profile/23-projects-oss-more.yaml, data/profile/10-career.yaml, data/profile/70-linkedin.yaml, cv/extended.typ, docs/stories/archcanvas.md, docs/STATE.md

## [2026-11-22] change | ArchCanvas studio film on chanmeng.org/films plays the 2026-11 re-cut (3D preview in place of the AI rendering) from the new R2 key `films/archcanvas-studio-120s-2026-11.mp4`; a note says the YouTube uploads are the September 2026 cut
data/profile/46-films.yaml

## [2026-11-23] change | The newsletter link is chanmeng.org/newsletter everywhere; the home-page anchor `/#newsletter` left the site on 2026-11-23
data/profile/00-basics.yaml, 23-projects-oss-more.yaml, 30-recognition.yaml, 70-linkedin.yaml, 90-meta.yaml, cv/extended.typ, x/x-strategy.md, docs/STATE.md; generated files rebuilt

## [2026-11-24] change | ArchCanvas copy: the free design is a person's first account's, given once per person and per browser since 2026-11-23; ecosystem context points to the 2026-11-24 handoff
data/profile/23-projects-oss-more.yaml, docs/ecosystem/archlang-context.md

## [2026-11-24] add | `chanmeng-video-podcast-episodes`: Chan's three AI-directed video-podcast productions, recorded only and shown nowhere; ecosystem catalog verified against GitHub and the local folders
data/profile/23-projects-oss-more.yaml, docs/ecosystem/lineage.yaml

## [2026-11-24] change | Staged film copies: finals of the film repos removed from the local workspace kept in `_staging`; staged copies of fully posted films dropped; every staged file named in `assets`
distribution/plan.yaml

## [2026-11-24] change | Review queue 2026-11 (#35): server-google-jobs 26 stars; latest-commit dates for github-readme-suno-cards and gradient-svg-generator; withdrawn google-news listings kept as records without a link
data/profile/20-projects-flagship.yaml, data/profile/21-projects-oss-primary.yaml

## [2026-11-27] change | serpdata-api-test: its ArchLang/ArchCanvas SERP studies keep reports and data in archcanvas-growth (research/<date>-serp-study/, data/serp-rankings-history.csv); stage maintained
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md

## [2026-11-27] fix | archlang-context.md is generated again: the hand edits of 2026-11-23/24 moved into lineage.yaml (two data-for edges, the archcanvas pin) and the generator (priorities, release date from the archlang CHANGELOG, editor-extension note); four film checkouts recorded as not cloned
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-11-29] add | STAR resume variant (OfferHunter method): highlight + intro summary, four lead roles as Background / My responsibilities / Action / Result; base ATS summary rewritten to highlight + intro and the "five concurrent roles" line dropped; designed CV header gains a one-line highlight
cv/variants/star.typ, cv/variants/README.md, cv/chan-meng-cv-ats.typ, cv/sections/header.typ

## [2026-11-29] change | ArchLang figures refreshed from the published 1.69.0 package: 279 diagnostic codes (170 errors, 109 warnings), 91 npm versions, 35 ADRs; ArchCanvas narrative gains the diagnostics-to-compiler feedback loop (since 2026-11-23)
data/profile/23-projects-oss-more.yaml, data/profile/10-career.yaml, data/profile/70-linkedin.yaml, cv/sections/experience.typ, cv/chan-meng-cv-ats.typ, cv/variants/*.typ, cv/cover-letter/EVIDENCE.md, docs/stories/archlang.md, docs/stories/narrative.md, docs/STATE.md

## [2026-11-29] decide | Designed two-page CV: the motto line leaves the header now that the highlight line is there; the CV keeps its own form (two columns, outcome-first summaries) rather than OfferHunter's labelled STAR, which lives in the ATS STAR variant
cv/sections/header.typ, cv/sections/experience.typ

## [2026-11-29] decide | One rule for which CV to send: `cv/catalog.yaml` (eight CVs; channel, then format, then role), gated by `npm run check:cv-catalog`; `build.ps1` now builds every role variant
cv/catalog.yaml, scripts/check-cv-catalog.mjs, package.json, cv/build.ps1, cv/README.md, cv/exports/README.md, cv/variants/README.md, CLAUDE.md, .claude/rules/cv.md

## [2026-11-29] remove | CV variants `product-owner-web` (product-owner roles not targeted) and `star` (same target as `product-engineer`); unused `cv/assets/thumbs/`, the no-op `footer.typ` and `recognition.typ` stubs and the empty `endorsements()` section
cv/variants/, cv/assets/thumbs/, cv/sections/, cv/chan-meng-cv.typ

## [2026-11-30] change | LinkedIn followers raised from 6,735 to 7,246 (live profile, register sync 2026-11-30) under the historical-maximum rule: shard, two-page CV header, brand-system page; CVs rebuilt and synced to chanmeng.org (CV PDFs, llms.txt and cv-llms.txt follower lines)
data/profile/00-basics.yaml, cv/sections/header.typ, templates/brand-system.html.hbs

## [2026-11-30] change | X and LinkedIn registers re-published from the ledger (`c59e2ce`, tags `7f39358`; 27 X threads and 16 LinkedIn posts tagged); the LinkedIn pause note in STATE corrected. `npm run reviewed` was not run for the follower change above: one metric row changed and no section was re-read
docs/STATE.md, x/, linkedin/, export-manifest.json

## [2026-12-01] change | LinkedIn followers raised from 7,246 to 7,265 (live profile, register sync 2026-12-01) under the historical-maximum rule: shard, two-page CV header, brand-system page; CVs rebuilt and synced to chanmeng.org (CV PDFs, llms.txt and cv-llms.txt follower lines)
data/profile/00-basics.yaml, cv/sections/header.typ, templates/brand-system.html.hbs

## [2026-12-01] change | X and LinkedIn registers re-published from the ledger (`d321c92`, tags `fa422a7`; 3 X threads tagged: workplace story 5 and two 2026-11-30 replies); Short `J0tIUXGjzd8` ("Drawing Dad's childhood home from memory", ArchLang chat-story, 2026-11-25) registered in channel.yaml (public 120 -> 121) and videos.yaml recaptured
youtube/channel.yaml, youtube/videos.yaml, x/, linkedin/, export-manifest.json

## [2026-12-01] add | ArchLang and ArchCanvas tutorial films (private repos `film-archlang-guide`, `film-archcanvas-guide`, masters in release `masters-2026-12`): 18 `films[]` rows (`archlang-tutorial`, `archlang-tutorial-promo`, eight `archlang-how-to-*`; `archcanvas-tutorial`, `archcanvas-tutorial-promo`, six `archcanvas-how-to-*`) and two collections (`archlang-how-to-shorts`, `archcanvas-how-to-shorts`), none primary, off /films (no site media); the films on show do not change (Chan). Twenty YouTube uploads recorded as `pendingUpload`; distribution overrides add YouTube, and LinkedIn and X for the 30 s promos and 16:9 shorts; staged files registered in `plan.yaml` assets. Private `promo-audio-bank` added to the catalog only (asset-archive, hidden)
data/profile/46-films.yaml, docs/ecosystem/lineage.yaml, docs/film-masters.md, docs/STATE.md, youtube/channel.yaml, distribution/plan.yaml

## [2026-12-01] add | The 20 ArchLang and ArchCanvas guide films are public on YouTube and registered: both tutorials, each product's promo (16:9 film and 9:16 Short) and the 14 how-to Shorts; two new public playlists ("ArchLang & ArchCanvas tutorials", "How-to shorts"); Product films switched to a manual sort (the two promos at the bottom, `oCg3tBTlVvI` first, order otherwise unchanged); Product shorts gained the two promo Shorts; `youtubeId` and `shortYoutubeId` set on the 18 `films[]` rows (a how-to short carries the Short id only); `pendingUpload` emptied; public count 121 -> 141
youtube/channel.yaml, data/profile/46-films.yaml, youtube/videos.yaml

## [2026-12-01] decide | Brand system v3 "Atelier" replaces Caldera: paper, panel, ink and graphite, signal orange, ember/moss/sand duos, Geist on every surface; README art, CVs, X/LinkedIn/YouTube banners, OG template and card frame redrawn. Interaction layer added the same day: frosted-glass nav with a sliding ink thumb, word reveal (orange settling to ink), selection handles (the v2 crop marks kept), closing reveal over the v2 ordered dither, 75% button hover, 25%-ink link rule; the README hero's segmented control now inverts its labels under the thumb mid-slide
data/brand.yaml, schema/brand.schema.json, scripts/build-brand.mjs, templates/brand-system.html.hbs, scripts/readme-art/*, scripts/lib/svg-card/shell.mjs, cv/*.typ, cv/fonts/, x/header/, youtube/banner/, linkedin/linkedin-services/, og-covers/, docs/brand/DESIGN.md, docs/STATE.md

## [2026-12-01] decide | Orange as text, delegated to Claude by Chan: display size only (32 px bold and up, 24 px bold numerals), icons, markers and the quote mark; small links are ink with an orange underline, small labels graphite with an orange tick. Replaces the 2026-09-20 site rule. Same day: poster covers (oxblood poster, orange headline, numbered hexagon tag, selection handles) for every blog share card and the site card, corner-morph post cards, glass-chip recommendation cards, split section heads
data/brand.yaml, docs/STATE.md, docs/LOG.md; 2d-portfolio CLAUDE.md, tailwind.config.ts, scripts/blog/build-og.tsx, public/og/blog/, public/og-image.png

## [2026-12-02] change | Button hover on a coloured ground changes fill instead of fading (ink deepens to oxblood, tinted buttons darken); the blog hub crops each cover to its poster and shows only the topic, date, summary and reading time beside it (the title is on the poster)
data/brand.yaml; 2d-portfolio src/app/page.tsx, src/components/blog/blog-hub.tsx

## [2026-12-02] decide | Cyber Violet #524AE9 and Pixel Glare #F5F28E kept as the play palette (the monkey's props, its confetti, diagram series; never a surface, text or a button), added to color.raw; the home page's closing reveal gets the live monkey (wake take, gaze, hop, confetti, love) and a pointer lamp and click ring in the dither
data/brand.yaml, scripts/build-brand.mjs, docs/STATE.md; 2d-portfolio tailwind.config.ts, src/components/closing-reveal.tsx, src/app/globals.css

## [2026-12-02] change | Derived assets brought to the current Atelier rules: media kit redrawn (Geist Bold display, panels, graphite labels, oxblood closing page, the mark in selection handles; reach read from 00-basics; the hosted-podcasts line removed under the Podcasts rule, a guest appearance added to the press row); X pinned-products image redrawn; X, YouTube and LinkedIn banners and the three LinkedIn featured cards now carry the closing-reveal card (oxblood, the mark or glyph in selection handles, the v2 ordered dither); product OG template gains selection handles, initials on the no-logo panel and a byline flag (FemTech Weekend re-rendered without the byline, pushed); CVs: no small orange text (stat-pill numbers ink, chapter and card labels graphite with the orange tick, page numbers ink); CV PDFs synced, PREVIEW_V 38
media-kit/, public/chan-meng-media-kit.pdf, x/media/, x/header/, youtube/banner/, linkedin/linkedin-services/, og-covers/, cv/components.typ, cv/extended*.typ, cv/chan-meng-cv-extended.typ, cv/README.md, public/chan-meng-cv*.pdf

## [2026-12-02] change | chanmeng.org newsletter in Atelier: numbered archive (No. 1 = first issue), oxblood subscribe poster (also after every issue), issue masthead with number, chartreuse 30-second card, sand "Why it matters", oxblood From the Blog card, previous/next issue cards; emails with a paper cover, oxblood footer, fill-only cards, graphite labels after an orange tick, ink links with orange underlines; the site page end is a panel card
2d-portfolio src/app/newsletter/, src/components/newsletter/, src/emails/, src/components/page-end.tsx, src/lib/newsletter/issues.ts

## [2026-12-02] decide | Product OG covers: Chan will not have the other 20 product repos cloned to refresh their cards (only FemTech Weekend was re-rendered). Docs brought to the current state: DESIGN.md § 3 and § 8 (orange-as-text, play palette, signatures 8.12–8.16), STATE.md rows for the derived assets and product OG covers plus open items, CLAUDE.md § Brand, og-covers/README.md and scripts/dither-svg.mjs (new), the X, YouTube, LinkedIn and media-kit READMEs, the readme-art rule
docs/brand/DESIGN.md, docs/STATE.md, CLAUDE.md, og-covers/README.md, scripts/dither-svg.mjs, x/README.md, youtube/README.md, linkedin/README.md, media-kit/README.md, .claude/rules/readme-art.md

## [2026-12-02] change | ArchCanvas README card: the plan is the showcase two-storey townhouse with its brief, edited by "Widen the kitchen-diner 600 mm into the WC and utility."; Review lists the two findings lint() returns; drafting lines are the studio's current ones; @chanmeng666/archlang 1.69.0
scripts/cards/archcanvas.mjs, scripts/cards/assets/archcanvas/, public/cards/archcanvas.svg, package.json

## [2026-12-10] change | ArchLang card shows preliminary electrical and plumbing sheets from bytesCaleb’s independent community package archlang-mep. ArchLang’s maintainers have not reviewed it, and it is not a compliance check.
scripts/cards/archlang.mjs, public/cards/archlang.svg, README.md, docs/animated-svg-cards.md

## [2026-12-11] decide | The ArchLang card is also ArchLang's README hero (byte copy); a rebuild of the card is copied there
docs/animated-svg-cards.md

## [2026-12-12] change | ArchLang context: parallel lanes since 2026-12-11 and the unreleased net-area labels and overlap totals on main
scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-12-13] fix | Route ArchLang and ArchCanvas work to current roadmap, SVG evidence and version checks
scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-12-13] fix | Route ArchLang and ArchCanvas agents to current topic handoffs, owner decisions and proposal evidence
scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md, docs/INDEX.md

## [2026-12-13] change | echook entry reviewed against the repo at v7.2.5: 93 stars, 199 commits, 68 releases, 43 CLI subcommands, 895 tests; film length 89 s; marketplace link anchor #try-it; lastUpdated 2026-12-13
data/profile/21-projects-oss-primary.yaml

## [2026-12-13] add | Topic homes for ArchLang / ArchCanvas knowledge (one home per kind of knowledge), rendered as archlang-context.md section 2 and checked by check:ecosystem; entry-file rule in CLAUDE.md
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, scripts/check-ecosystem.mjs, docs/ecosystem/archlang-context.md, docs/ecosystem/README.md, docs/INDEX.md, CLAUDE.md, docs/LOG.md

## [2026-12-14] change | Separate public YouTube metadata, transcript research and evidence for public claims
CLAUDE.md, docs/STATE.md, youtube/README.md, .claude/rules/registers.md, scripts/build-kb-index.mjs, docs/INDEX.md

## [2026-12-15] change | LinkedIn followers raised from 7,265 to 7,341 (live profile, register sync 2026-12-15) under the historical-maximum rule: shard, two-page CV header; CVs rebuilt and synced to chanmeng.org (CV PDFs). X registers show 124 followers; registers re-published from the ledger (`1c020eb`)
data/profile/00-basics.yaml, cv/sections/header.typ, x/, linkedin/, export-manifest.json

## [2026-12-16] add | ArchLang agent authoring, extension checks and BIM handoff in the topic index
docs/ecosystem/lineage.yaml, docs/ecosystem/archlang-context.md, docs/INDEX.md

## [2026-12-17] fix | Confine film staging and wiki outputs and preserve unrelated draft assets
scripts/stage-distribution.mjs, scripts/build-wiki.mjs, scripts/lib/resolve-contained-path.mjs, schema/profile.schema.json, distribution/plan.yaml, distribution/README.md

## [2026-12-17] fix | Review four awards, ten certificates, four recommendations, three merged contributions and the CopilotKit role. Align reviewer handles, contribution descriptions and a recommendation link with the source records
data/profile/{10-career,25-contributions,30-recognition,50-references,90-meta}.yaml

## [2026-12-17] fix | Report the merge month of upstream pull requests in the digital twin
scripts/build-llms-twin.mjs, dist/llms-twin.txt, tests/contribution-dates.test.mjs

## [2026-12-18] change | Route ArchLang work by repository and topic, check the shared rules against upstream manuals and list catalogued consumers only
docs/ecosystem/{lineage.yaml,archlang-context.md}, scripts/{build-archlang-context.mjs,lib/archlang-rules.mjs,README.md}, tests/archlang-context.test.mjs, .claude/hooks/guard-generated.mjs, .github/workflows/validate-data.yml, docs/{INDEX,LOG}.md

## [2026-12-18] fix | Classify the published Suno, npm trusted publishing and Vercel Blob articles as recent work. Keep the existing review dates.
data/profile/30-recognition.yaml, docs/{INDEX,LOG}.md, dist/{profile,video-data}.json, README.md, llms.txt, llms-full.txt

## [2026-12-18] change | Route social refreshes through the current ledger procedures. Recognize feedback and generation-time queries and distinguish skipped steps from verified CI coverage.
.claude/skills/{linkedin-sync,x-sync}/SKILL.md, docs/ecosystem/{lineage.yaml,archlang-context.md}, scripts/{build-archlang-context.mjs,lib/archlang-rules.mjs}, tests/archlang-context.test.mjs, docs/LOG.md

## [2026-12-18] change | Explain how to load trusted local Claude Code permissions in a separate worktree.
scripts/lib/archlang-rules.mjs, tests/archlang-context.test.mjs, docs/ecosystem/archlang-context.md, docs/{INDEX,LOG}.md

## [2026-12-18] change | Public phone number on every CV is now +64 29 0453 7013
cv/sections/header.typ, cv/chan-meng-cv-ats.typ, cv/variants/*.typ, cv/exports/*

## [2026-12-18] add | ArchLang traction (434 stars, 42 forks, Show HN 274 points, App Developer Magazine App of the Day, AI directory listings, 12 outside projects, outside contributors, npm downloads) recorded and written onto the CVs and LinkedIn
data/profile/{23-projects-oss-more,00-basics,70-linkedin}.yaml, cv/sections/{experience,header}.typ, cv/chan-meng-cv-ats.typ, cv/variants/*.typ, cv/extended.typ

## [2026-12-18] add | OpenAI Codex for Open Source selection (2026-12-04, as ArchLang's maintainer): award, CV recognition, LinkedIn Experience under OpenAI worded as a programme selection
data/profile/{30-recognition,70-linkedin}.yaml, evidence/src/recognition/openai-codex-for-open-source-2026-12-04.png, cv/sections/sidebar.typ, cv/chan-meng-cv-ats.typ, cv/variants/*.typ, cv/extended.typ

## [2026-12-18] add | Google Jobs MCP Server listed on Tencent Cloud's MCP Plaza; 码农姐妹 episode reception (1,658 plays, 41 comments)
data/profile/{21-projects-oss-primary,30-recognition}.yaml

## [2026-12-18] change | LinkedIn headline: "Anthropic Partner Network" replaced by "Maintainer in OpenAI's Codex for Open Source"; About rewritten shorter around a sourced Highlights list (Tam-AI-Ti, AI Agent Engineering and Full-Stack sections dropped). Live on LinkedIn (Chan, approved in chat)
data/profile/{00-basics,70-linkedin}.yaml

## [2026-12-19] change | ArchLang card: the story fills the frame (the identity panel is gone; the wordmark signs the sheet's foot), no text below 16 px so it reads at the README's width, and the 3D scene shows archlang-3d's own line that the preview is checked against the plan instead of four check ids
scripts/cards/archlang.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-12-19] change | ArchLang card rebuilt from ArchLang main: the current studio pair (its model, file, lines and areas), the examples and the compiler all read from that checkout, the 3D strip re-rendered from archlang-3d 0.12.0, the services scene from archlang-mep 0.2.2; the 3D scene sets the plan beside the preview with the package's label and limits lines; the still frame's foot carries the tagline and licence
scripts/cards/{archlang,archlang-3d-frames}.mjs, scripts/cards/assets/archlang-3d/*, scripts/lib/svg-card/glyphs.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-12-19] change | ArchLang card: the still frame (and reduced motion) switches back to Plan and shows the studio's drawing, so the 3D view appears only beside its plan and both lines; the services scenes' foot credits archlang-mep's author and says it is not a compliance check, read from ArchLang's community.json; the guide states RM-D312 as a delegated ruling and names the typed strings
scripts/cards/archlang.mjs, public/cards/archlang.svg, docs/animated-svg-cards.md

## [2026-12-19] decision | ArchLang card keeps its layout without an identity panel: the owner delegated the decision in chat, ArchLang's delegated ruling RM-D319 records it, for this card only; every other card keeps its panel
docs/animated-svg-cards.md

## [2026-12-20] add | Route AI-native ArchLang product strategy and delegated revisions
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md, docs/INDEX.md

## [2026-12-20] add | Route community extension and completed card questions
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md, docs/INDEX.md

## [2026-12-22] change | ArchLang graph: 13 new listing forks, 2 deleted forks removed, showcase described as historic and original buildings, showcase sync and paper-merge edges, tsdraft clone noted
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-12-22] add | Catalog complete again: chanmeng-repo-context-cleanup (skill row too) and ehr-rehearsal added, three private overlay repos, AIAnytime listing fork deleted; ArchLang shared rules tightened (same safeguards, procedures left to each repo manual); CLAUDE.md lists twin.md
docs/ecosystem/lineage.yaml, data/profile/47-agent-skills.yaml, scripts/lib/archlang-rules.mjs, docs/ecosystem/archlang-context.md, CLAUDE.md, .claude/rules/cv.md, .claude/rules/projects.md

## [2026-12-22] remove | x-sync and linkedin-sync skill rows and stubs retired: only Grok Bot syncs X (X API) and LinkedIn (its virtual-computer browser) into the private ledger (Chan, 2026-12-22)
data/profile/47-agent-skills.yaml, .claude/skills/x-sync/, .claude/skills/linkedin-sync/, x/README.md, linkedin/README.md, docs/STATE.md, distribution/README.md, distribution/plan.yaml, CLAUDE.md

## [2026-12-22] add | plan-handoff-bench catalogued (public research prototype, archlang-archcanvas); tsdraft note dropped after its local clone was deleted
docs/ecosystem/lineage.yaml, scripts/build-archlang-context.mjs, docs/ecosystem/archlang-context.md

## [2026-12-22] change | Film `posted` rows in distribution/plan.yaml are exported from the private marketing calendar with `schedule` (no hand-kept rows; plan `asOf` dropped; 2 missing ArchLang film posts added, 6 bookkeeping notes dropped); cadence and weekday rhythm point at the marketing resources map; LinkedIn follower count checked against the generated register
distribution/plan.yaml, distribution/README.md, distribution/status.yaml, distribution/calendar.md, scripts/build-distribution.mjs, scripts/check-linkedin-sync.mjs, data/profile/00-basics.yaml, x/x-strategy.md, docs/STATE.md, .claude/rules/registers.md, CLAUDE.md

## [2026-12-22] change | Private files move to the private companion repo (same paths); scripts resolve them and sibling repos through scripts/lib/workspace.mjs (CHANMENG_PRIVATE_ROOT, CHANMENG_ROOT), read GitHub over REST when a sibling is absent, and run on Linux (cloud-setup.sh; CV and media-kit builds in Node; shared Chromium lookup); two private overlay repos catalogued (personal-workspaces privateRepoCount 11); machine-path references removed from docs
CLAUDE.md, .claude/rules/*.md, .claude/skills/, docs/STATE.md, docs/ecosystem/{README.md,lineage.yaml,archlang-context.md}, docs/operations/README.md, docs/answers/README.md, docs/stories/README.md, youtube/README.md, cv/, media-kit/, og-covers/, distribution/plan.yaml, data/profile/{23-projects-oss-more,40-skills,80-events}.yaml (comments), scripts/, package.json

## [2026-12-22] decide | Root AGENTS.md holds the shared agent instructions and CLAUDE.md only imports it (`@AGENTS.md`), overriding the 2026-10 single-CLAUDE.md decision: agent work runs in cloud sessions across several tools (Claude Code, Codex, Grok), and Codex and Grok read AGENTS.md (owner, 2026-12-22); the shared ArchLang family rules are rewritten for cloud work (sessions, attached repos, setup scripts, branch prefixes per platform) without the retired shared-clone, worktree-script, memory and kept-folder rules
AGENTS.md (from CLAUDE.md), CLAUDE.md, .claude/rules/*.md, .claude/skills/career-copy/SKILL.md, scripts/lib/archlang-rules.mjs, scripts/build-kb-index.mjs, scripts/build-wiki.mjs, scripts/check-cv-sync.mjs, scripts/build-video-data.mjs, tests/archlang-context.test.mjs, docs/ecosystem/archlang-context.md, docs/INDEX.md

## [2026-12-28] add | Rising Tide (潮生), two public music video editions on YouTube and /films
youtube/channel.yaml, youtube/videos.yaml, data/profile/46-films.yaml, docs/STATE.md, schema/profile.schema.json, scripts/, dist/

## [2026-12-28] change | Reviewed Tam-AI-Ti and eight showcase entries. Removed the retired workflow link and authorship wording from Chan's AI Weekly (2026-12-22 decision).
data/profile/20-projects-flagship.yaml, data/profile/45-showcase.yaml

## [2026-12-28] fix | Film distribution omits unknown YouTube views. Both Rising Tide watch pages reported one view each at 07:21 UTC (WatchAction userInteractionCount).
scripts/build-distribution.mjs, scripts/capture-youtube.mjs, youtube/README.md, youtube/videos.yaml, distribution/status.yaml, distribution/calendar.md, .claude/rules/data-profile.md

## [2026-12-28] change | Both independent Rising Tide editions use first-party HLS and posters on /films and keep their YouTube watch links
data/profile/46-films.yaml, schema/profile.schema.json, scripts/, docs/STATE.md, .claude/rules/data-profile.md, tests/films.test.mjs, dist/

## [2026-12-30] add | Brand as Code (用代码定义品牌), a design system and AI tutorial for Femtech Weekend, and seven Shorts, public on YouTube
youtube/channel.yaml, youtube/videos.yaml

## [2026-12-30] add | Brand as Code goes on chanmeng.org/films, and its eight videos get their own YouTube playlist (Chan)
data/profile/46-films.yaml, docs/STATE.md, docs/film-masters.md, docs/ecosystem/lineage.yaml, youtube/channel.yaml, youtube/videos.yaml, dist/

## [2027-01-01] change | ArchLang card (ArchLang RM9.878): the loop is 27 s instead of 43 s and opens with one story in ten seconds (a short text file, its floor plan, one number changed, a room with no way in found and put right), under one line in large type; the first, last and still frames are one picture with ArchLang's headline, the text file, its plan, the tagline and the licence; the community services scene and the 3D scene stay, shorter; 3D strip re-rendered from archlang-3d 0.20.3
scripts/cards/archlang.mjs, scripts/cards/assets/archlang-3d/*, public/cards/archlang.svg, README.md, docs/animated-svg-cards.md, docs/STATE.md
