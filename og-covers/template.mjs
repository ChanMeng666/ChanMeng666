// Pure HTML template for a project's OG / social-share cover (1200×630, the
// platform-standard 1.91:1). One parametric layout, themed per project by its
// own brand color + logo + name/tagline, with a subtle "by Chan Meng" monkey
// mark in the corner. Rendered to PNG by render.mjs via Playwright (the same
// fixed-surface + `data-out` screenshot pattern as
// scripts/export-linkedin-cards.mjs).
//
// renderHtml() is pure: it receives already-encoded data URIs for the logo and
// the monkey mark, so it touches no filesystem.

/** Relative luminance (WCAG) of a #rrggbb color, 0 (black) … 1 (white). */
export function relLum(hex) {
  const c = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const lin = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** True when a #rrggbb background is dark enough to want light foreground text. */
export function isDark(hex) {
  return relLum(hex) < 0.4;
}

/**
 * @param {object} e
 *   e.name        display name (Geist Bold headline)
 *   e.tagline     one-line description (Geist)
 *   e.eyebrow     small uppercase kicker (e.g. "OPEN SOURCE")
 *   e.bg          page background hex (the project's brand color)
 *   e.accent      accent color hex, OR a CSS color/gradient string for the bar
 *   e.logoDataUri data: URI for the project logo (svg/png)
 *   e.markDataUri data: URI for the monkey mark (variant chosen for contrast)
 *   e.ink         optional text color override (else auto from bg luminance)
 *   e.tileBg      optional logo-tile backing color (else auto)
 *   e.byline      false drops the "by Chan Meng" mark (an organisation's card)
 *   e.monogram    optional initials for the no-logo panel (else from the name)
 *   e.out         output filename (default "og-cover.png")
 */
export function renderHtml(e) {
  const dark = isDark(e.bg);
  const ink = e.ink || (dark ? "#FFFFFF" : "#030303");
  const sub = dark ? "rgba(255,255,255,0.78)" : "rgba(3,3,3,0.62)";
  // Logo tile backing: on dark pages a near-black tile with a light hairline
  // reads as a distinct panel; on light pages a clean ash tile.
  const tileBg = e.tileBg || (dark ? "#0E0E18" : "#F1F1EE");
  const tileBorder = dark ? "rgba(255,255,255,0.16)" : "rgba(3,3,3,0.08)";
  const accentBar = e.accent || "#FC5000";
  const hasLogo = !!e.logoDataUri;
  // With a logo we keep a narrower text column (logo tile sits on the right);
  // without one, the text spans wider and a solid accent panel anchors the right.
  const contentW = hasLogo ? 660 : 720;

  // Without a logo, the accent panel carries the project's initials in Geist
  // Bold (two letters from its words or its CamelCase), set in the page colour.
  const initials = (e.monogram || (e.name.match(/[A-Z0-9]/g) || [e.name[0]]).slice(0, 2).join("") || e.name.slice(0, 2)).toUpperCase();
  // signatures.selectionHandles: four squares on the corners of the right block.
  const handles = `<i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i>`;
  const right = hasLogo
    ? `  <div class="tile${e.logoPad ? " pad" : ""}">
    <img src="${e.logoDataUri}" alt="">
  </div>
  <div class="sel tile-sel">${handles}</div>`
    : `  <div class="panel"><span class="mono">${initials}</span></div>
  <div class="sel panel-sel">${handles}</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e.name} — OG cover</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  *,*::before,*::after{ box-sizing:border-box; }
  html,body{ margin:0; padding:0; background:#888; font-family:'Geist',-apple-system,'Segoe UI',sans-serif; -webkit-font-smoothing:antialiased; }

  .cover{
    width:1200px; height:630px; position:relative; overflow:hidden;
    background-color:${e.bg}; color:${ink};
    /* signatures.draftingGrid, in the page's own ink */
    background-image:
      linear-gradient(to right, ${dark ? "rgba(255,255,255,.05)" : "rgba(3,3,3,.045)"} 1px, transparent 1px),
      linear-gradient(to bottom, ${dark ? "rgba(255,255,255,.05)" : "rgba(3,3,3,.045)"} 1px, transparent 1px);
    background-size:24px 24px;
  }

  /* ── Left content column ── */
  .content{ position:absolute; left:88px; top:0; bottom:0; width:${contentW}px;
    display:flex; flex-direction:column; justify-content:center; }
  .eyebrow{ font-family:'Geist Mono',monospace; font-size:18px; font-weight:500; letter-spacing:0.06em;
    text-transform:uppercase; color:${sub}; display:flex; align-items:center; gap:12px; }
  .bar{ width:16px; height:3px; background:${accentBar}; }
  .name{ font-weight:700; line-height:1; letter-spacing:-0.04em; color:${ink}; font-size:88px; margin:22px 0 0; }
  .tagline{ margin-top:22px; font-size:28px; line-height:1.35; font-weight:400; letter-spacing:-0.01em;
    color:${sub}; max-width:600px; }

  /* ── Right logo tile ── */
  .tile{ position:absolute; right:88px; top:50%; transform:translateY(-50%);
    width:300px; height:300px; border-radius:32px; background:${tileBg};
    border:1px solid ${tileBorder}; overflow:hidden;
    display:flex; align-items:center; justify-content:center; }
  .tile img{ width:100%; height:100%; object-fit:contain; }
  .tile.pad img{ width:74%; height:74%; }

  /* ── Right accent panel (used when a project has no logo asset) ── */
  .panel{ position:absolute; right:56px; top:56px; width:304px; height:518px;
    border-radius:32px; background:${accentBar}; overflow:hidden; }
  .panel .mono{ position:absolute; left:28px; bottom:14px; font-weight:700; font-size:168px; line-height:1;
    letter-spacing:-0.05em; color:${e.bg}; }

  /* ── Selection handles on the right block ── */
  .sel{ position:absolute; pointer-events:none; }
  .tile-sel{ right:88px; top:165px; width:300px; height:300px; }
  .panel-sel{ right:56px; top:56px; width:304px; height:518px; }
  .sel .h{ position:absolute; width:12px; height:12px; background:${dark ? "#F8F7F2" : "#030303"}; }
  .sel .tl{ left:-6px; top:-6px; } .sel .tr{ right:-6px; top:-6px; }
  .sel .bl{ left:-6px; bottom:-6px; } .sel .br{ right:-6px; bottom:-6px; }

  /* ── Personal mark (bottom-left corner) ── */
  .mark{ position:absolute; left:88px; bottom:46px;
    display:flex; align-items:center; gap:12px; opacity:0.92; }
  .mark img{ width:40px; height:40px; }
  .mark span{ font-size:20px; font-weight:500; color:${sub}; letter-spacing:-0.01em; }
</style>
</head>
<body>

<div class="cover" data-out="${e.out || "og-cover.png"}">
  <div class="content">
    <div class="eyebrow"><span class="bar"></span>${e.eyebrow || "Open Source"}</div>
    <h1 class="name">${e.name}</h1>
    <p class="tagline">${e.tagline}</p>
  </div>

${right}

${e.byline === false ? "" : `  <div class="mark">
    <img src="${e.markDataUri}" alt="">
    <span>by Chan Meng</span>
  </div>`}
</div>

</body>
</html>`;
}
