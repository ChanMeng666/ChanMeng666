# `youtube/` — Channel register, transcripts and banner

[@ChanMeng666](https://www.youtube.com/@ChanMeng666). `banner/banner.html` is the source of
the rendered `banner/youtube-banner.png` and the review crops in `banner/crops/`.

## Which record answers the question?

| Question | Where to look |
|---|---|
| What is published and how is it presented? | `channel.yaml` for curation, playlists and decisions. `videos.yaml` for captured public titles, descriptions and UTC dates. Its view counts are historical maxima. |
| What was said and when? | Follow the archive guide in the private `docs/STATE.private.md` (transcripts: the private `youtube/_private/`). Verify the speaker, cut and timestamp against the recording before quoting. |
| Who engaged, recommended or adopted something? | Use the interaction ledger and independently verifiable public sources. A transcript, upload or view count alone cannot answer this. |

`npm run capture:youtube` refreshes public metadata only. It does not refresh
the owner inventory, download recordings or index captions. Absence from a
public list cannot establish deletion or silence. Keep non-public IDs, titles,
links, text and local evidence out of public files, search indexes and build inputs.

### Adding verified public uploads offline

When the public channel is unreachable, first add only uploads confirmed Public
in Studio and on playback to `channel.yaml`, including playlist membership and
the public register count. Run `npm run capture:youtube -- --import-public`
with a JSON object on stdin. Supply `asOf` (verification date, YYYY-MM-DD) and
`videos`, a list of new regular uploads with `visibility` set to `Public`, `id`,
`title`, `uploadedUtc` (YYYY-MM-DD), rounded `seconds` and the exact public
`description`. Supply `views` only for an observed count (a non-negative safe
integer, including zero). Only these additions are dated anew. The generator preserves
the previous full capture date and existing rows, rejects replacements and
omits unobserved views. A full capture supersedes this update history.

## The channel register

[`channel.yaml`](./channel.yaml) records what the channel publicly shows: description, links,
home-tab layout, every public video with its title and playlists, the public playlists, and
the films approved for upload with their titles and descriptions. Read it before answering any
question about the channel.

- **The curated register is hand-maintained.** After any change on YouTube,
  update the file and its `asOf`.
- **Unlisted and private videos are not in it.** This repo is public, and an
  unlisted video is open to anyone who has its id. Their ids, titles and the
  client playlists belong in the private `channel.private.yaml` (companion repo, same path; gitignored here). Treat it as a
  curated register. Check current visibility in Studio when completeness matters.
  Other people may hold handover and course links. Do not change visibility
  or delete videos without Chan's word.
- **Chan decides visibility, titles and playlists.** For a batch, build a triage
  page and let her choose per row; suggestions are hints only.
- **Private means unlinkable.** When a video goes private, remove its link from
  `data/profile/`, the CVs, LinkedIn copy and chanmeng.org, then `npm run check`.
- **Copy rules.** Titles: `Product — what it does | Product film` (or `| Demo`),
  100 characters at most. Descriptions: what the product is, in plain words; one
  line saying the film is a coded replica where that is true; a one-line
  sign-off. Facts come from `data/profile/`. No commit counts, no pricing, and
  no personal claim for a result that belongs to a client.
- **Links in descriptions** (Chan, 2026-10-09, after YouTube's verification):
  every description ends in a `Links` block, one `Label: URL` per line. In
  order: the product's own links (the `url`, `repoUrl` and `extraLinks` of its
  entry in `data/profile/`), `More films: https://chanmeng.org/films` on a
  film, then `Portfolio and CV: https://chanmeng.org/?ref=youtube` (the `?ref` since 2026-11-19, `docs/STATE.md` Visit attribution; descriptions written before keep the bare link until edited) and
  `GitHub: https://github.com/ChanMeng666`. No backfill (decided 2026-11-19):
  the `?ref=youtube` link goes into new descriptions and into a description
  when it is edited for another reason; the other public videos keep the bare
  link. This repo has no YouTube Data API write access (`capture:youtube` reads
  with yt-dlp and no credentials; no OAuth client or token is kept), and a
  bulk edit by hand in Studio is not worth one visit a week. A Short's block starts with the
  full film. For the earlier Suno songs, a music video's block has the song on Suno and its album's anchor
  on chanmeng.org/films, and its credits link the style library; it carries no
  lyrics, because the Suno link has the song and its lyrics. Rising Tide credits
  the published track and links each edition to the other. Hashtags stay
  on the last line. Never a private repo, a private or unlisted video, or a
  link the profile does not already carry; check that a URL resolves first.
- **Reading the channel without Studio.** `npm run capture:youtube` (needs
  yt-dlp) writes [`videos.yaml`](./videos.yaml): the published title and full
  description of every public video and Short. Run it after any change in
  Studio; it also lists public ids missing from `channel.yaml` and
  descriptions with no link.
- **Reading and editing Studio with browser automation** (worked on 2026-10-07):
  the content table is `ytcp-video-row`; a video's edit page is
  `studio.youtube.com/video/<id>/edit`, where title and description are the two
  `#textbox` elements (select the node contents, then
  `document.execCommand('insertText')`), visibility is the `#select-button`
  inside `ytcp-video-metadata-visibility` followed by the
  `tp-yt-paper-radio-button[name=PRIVATE|UNLISTED|PUBLIC]`, and a playlist is
  ticked through `ytcp-checkbox-lit[test-id="<playlist id>"]`. Save with `#save`
  and confirm it goes back to `aria-disabled="true"`. Keep batches to three or
  four videos, or the call times out. The playlist dialog can take several
  seconds to fill: wait for the checkbox instead of sleeping a fixed time.
  A custom thumbnail goes into the hidden `input#file-loader` inside
  `ytcp-thumbnail-uploader` on the same edit page (JPEG or PNG, 16:9, under
  2 MB), then `#save`. A playlist is reordered on youtube.com, not in Studio:
  each row's menu has "Move to top" and "Move to bottom", and using either
  switches the playlist's sort to Manual.
- **Publishing a draft.** A fresh upload is a draft. Fill it on its normal edit
  page first (title, description, "not made for kids", save and wait for `#save`
  to disable, then the playlist as a separate step), and only then press
  "Edit draft", go to the Visibility step, choose Public and Publish. In that
  order a film never goes public under its file name. The playlist picker
  ignores a click made while a save is still pending.
- **Uploading is manual.** Browser automation cannot attach files over 10 MB and
  uploads through an unverified API project are locked private. YouTube also
  caps uploads per day (the cap hit after 10 files on 2026-10-07). Chan drags the
  files into Studio; titles, descriptions, playlists and visibility are then set
  as above.

## The banner

After any edit to `banner.html`, run in this order (by hand; they need network for the fonts
and an on-disk Chromium, so they are not in `package.json`):

```
node scripts/export-youtube-banner.mjs        # 1280×720 CSS at 2× → 2560×1440 PNG
node scripts/check-youtube-banner-safe.mjs    # five elements inside the safe area, gutter > 60px
node scripts/export-youtube-crops.mjs         # what desktop, tablet and mobile show
```

### YouTube crop zones

YouTube crops one banner four ways. Only the mobile zone is visible everywhere.

| Zone | Device px (in the 2560×1440 PNG) | CSS px (in the 1280×720 surface) |
|---|---|---|
| TV / full frame | `0, 0, 2560×1440` | `0, 0, 1280×720` |
| Desktop band | `0, 508.5, 2560×423` | `0, 254.25, 1280×211.5` |
| Tablet | `352.5, 508.5, 1855×423` | `176.25, 254.25, 927.5×211.5` |
| **Mobile / all-device SAFE** | `507, 508.5, 1546×423` | **`253.5, 254.25, 773×211.5`** |

Safe-area edges in CSS: **L 253.5 · T 254.25 · R 1026.5 · B 465.75**, centre (640, 360).

### Rules

1. **Everything visible stays inside the safe area.** The wings carry ground only (paper and
   the drafting grid): content there vanishes on some device.
2. **Don't copy the X header's type scale.** The X header's name does not fit the 211.5px
   band; the banner sets its own, smaller Geist Bold size.
3. **Width, not height, is the binding constraint.** The text stack must keep at least 60px
   from the mark card. `node scripts/check-youtube-banner-safe.mjs` measures it on the live
   render and is the gate (127.28px on 2026-12-02, brand v3 Atelier: `.ember`, the oxblood
   card with the mark in selection handles). The mark sits on the closing-reveal card (2026-12-02, `docs/brand/DESIGN.md` § 8.14): one oxblood card, the orange monkey inside orange selection handles, the v2 ordered dither at its edges as a CSS background data URI from `node scripts/dither-svg.mjs`.
4. **Copy is identical to the X header** (`x/header/header.html`). Change both or neither.
5. **Mobile carries the name and the mark only.** The mobile crop scales 773 CSS px to about
   390 (×0.505): the name lands near 46px, the eyebrow (~6px) and tagline (~7px) are not
   readable. That is deliberate; they are desktop and TV payload.
6. Never render with `class="show-guides"` on `<body>` (the crop overlay). Upload limit 6 MB;
   the PNG is 75 KB.

Upload in Studio → Customisation → Branding. Studio's own TV / Desktop / Mobile preview is the
ground truth and supersedes every number here. If it clips something, pull the element toward
`x 288→992`; never shrink the safe rect.
