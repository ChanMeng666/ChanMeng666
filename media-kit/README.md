# Speaker & Media Kit

A landscape PDF for event organisers and journalists: `public/chan-meng-media-kit.pdf`
(A4 landscape), built by `pwsh media-kit/build.ps1` (needs typst; fonts are vendored in
`cv/fonts` and `media-kit/fonts`, so no system font is needed).

- **Every fact comes from `data/profile/*.yaml`**, and the look is locked to the CV through
  `../cv/theme.typ` (generated from `data/brand.yaml`).
- **Reach is read at compile time** from `data/profile/00-basics.yaml › basics.reach` (the
  same historical maxima as the CV header), and the footer prints the newest `asOf`. The
  public address is `basics.publicEmail`. Everything else (bio, topics, proof cards, quotes,
  press) is written in the `.typ` file: when the profile changes, rebuild and re-check those
  pages against the shards.
- **Display rules it obeys** (`docs/STATE.md`): her own podcasts appear nowhere (the
  "Hosts 4 podcasts" line was removed 2026-12-02); guest appearances may (Women of the
  Island is in the press row). Two proof cards still carry commit figures; see the open item
  in `docs/STATE.md`.
- **Design (brand v3 Atelier, 2026-12-02):** Geist Bold display, mixed case, ending in the
  orange full stop; panels, no outlines; labels are graphite mono after an orange tick
  (`mk-eyebrow`); orange only at display size, as numerals of 20pt+ bold, icons and ticks;
  the lead stage photo in selection handles (`handles()`); the closing page is oxblood with
  the mark recoloured by `mark()` inside handles. Components: `components.typ`; scale and
  geometry: `theme.typ`.
- **Photos** are set in the "Shared asset paths" block at the top of
  `chan-meng-media-kit.typ`; swap a path and rebuild.
- The stage photos were orientation-baked (EXIF transpose) so they never render sideways. Do
  the same to any replacement.
- `public/photos/chan-celebrate.jpg` is a kit-only crop of `chan-by-the-sea.jpg` with the
  "OPEN TO WORK" banner cropped out (the top ~560px). Regenerate it if the source changes.
