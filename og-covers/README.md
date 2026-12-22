# og-covers — the share cards of Chan's deployed products

One 1200×630 Open Graph / social card per deployed product, drawn in the
product's **own** colours inside the Atelier frame (brand v3). Not the blog
covers (those are chanmeng.org's own poster covers, `2d-portfolio`
`scripts/blog/build-og.tsx`) and not the README project cards (`public/cards/`).

| File | Holds |
|---|---|
| `projects.mjs` | the manifest: one entry per product (22 on 2026-12-02), its repo path, brand colours, logo, where the card is served |
| `template.mjs` | `renderHtml(entry)`: the card as one HTML page |
| `render.mjs` | renders every entry (or `--only id,id`) into **the product's repo** |

```bash
node og-covers/render.mjs                    # every entry whose repo is on this machine
node og-covers/render.mjs --only fanfic-lab  # one
```

For each entry it writes `<repoDir>/og/og-cover.html` (the committed,
re-renderable source) and `<repoDir>/<publicDir>/og-cover.png` (2400×1260).
**Rendering changes another repo.** Commit and push there yourself; for most
products a push to `deployBranch` is a production deploy. Wiring the
`og:image` tag (`metaFile`) is a separate, manual step per repo.

## The card (template.mjs)

- Ground: the product's `bg` under a 24px drafting grid in the page's own ink;
  a Geist Mono eyebrow after a short bar in `accent`; the name in Geist Bold
  (−0.04em); the tagline; "by Chan Meng" with the monkey at the bottom left.
- Right block: the product's logo on a 300px tile (`logoPad` insets a
  transparent mark; `tileBg` overrides the tile colour), or, with `logo: null`,
  an `accent` panel carrying the project's initials in Geist Bold (`monogram`
  overrides them; else two capitals from the name).
- Selection handles (data/brand.yaml › signatures.selectionHandles) on the
  right block's corners, in paper on dark grounds and ink on light ones.

## Manifest flags that encode decisions

- **`byline: false`** drops the "by Chan Meng" mark. Set for
  `femtech-weekend-website`: the organisation's card carries only its own
  branding (that repo's commit `1ec2a05`, 2026-06-26). Without the flag a
  re-render would silently put the byline back. Add it for any organisation's
  site that asks for the same.
- `autoDeploy: false` marks a product deployed by hand (no push-to-deploy).

## Deploy gotchas (products deployed by hand)

- OpenNext Cloudflare apps: `deploy` often runs only `opennextjs-cloudflare deploy`.
  Run `npm run build:worker` first, or it ships the stale `.open-next`; `next build`
  alone is not enough.
- A stale `.next` can bake old metadata into prerendered HTML: delete `.next` and
  `.open-next` before rebuilding if the live `og:image` looks old.
- Wiring: App Router → `metadataBase` + `openGraph.images` + `twitter` in the
  `metadata` export; static `index.html` → `og:`/`twitter:` meta tags with absolute
  URLs. GitHub Pages subpath sites need an absolute `og:image`. A gulp site: edit
  `index.src.html`, never the built `index.html`.
- Geist has no CJK glyphs: use the English name and tagline (CJK inside a logo SVG
  is fine).
- After a deploy, re-scrape each link in LinkedIn Post Inspector; X caches link
  cards for days.

## State (2026-12-02)

- The template is the Atelier version (2026-12-01, handles and initials
  2026-12-02).
- **Re-rendered with it:** `femtech-weekend-website` only (pushed, `f7c18c3`).
- **Not re-rendered:** the other 20 entries. Their repos are not on this
  machine, and Chan decided on 2026-12-02 to skip cloning them. Their
  served cards keep the template they were last rendered with.
- **`archcanvas`:** has its own share images (`src/lib/seo/metadata.ts` in that
  repo, drawn in its own system) and never served `og-cover.png`. Do not add
  one unless that repo's metadata is switched to it.
