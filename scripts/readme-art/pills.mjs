// The README's link pills, drawn as Atelier buttons: a rounded rectangle
// (radius.button, 12px), a Geist Medium label and an arrow that nudges.
// `index` staggers the nudge so a row of buttons does not move in unison.
import { C, n, sheet } from "./kit.mjs";

const H = 40;
const PAD = 16;
const GAP = 10;
const ARROW = 12;
const LOOP = 7;

// fill, label, and the hairline that keeps the button visible on the GitHub
// canvas nearest its own colour
const VARIANTS = {
  ink: { plate: C.ink, label: C.paper, edge: "rgba(248,247,242,.22)" },
  panel: { plate: C.panel, label: C.ink, edge: "rgba(3,3,3,.12)" },
  orange: { plate: C.orange, label: C.ink, edge: "rgba(3,3,3,.14)" },
};

export function pill({ glyphs, label, variant, index = 0 }) {
  const v = VARIANTS[variant];
  if (!v) throw new Error(`readme-art: unknown pill variant "${variant}" for "${label}"`);
  const font = { font: "sansMedium", size: 15 };
  const tw = glyphs.measure(label, font);
  const w = Math.ceil(PAD + tw + GAP + ARROW + PAD);
  const ax = PAD + tw + GAP;
  const delay = `animation-delay:${n(-index * 0.9)}s`;
  const css =
    "@keyframes a{0%,78%,100%{transform:none}84%{transform:translateX(4px)}90%{transform:none}95%{transform:translateX(2.5px)}}" +
    `.a{animation:a ${LOOP}s cubic-bezier(.3,0,.2,1) infinite}`;
  const body =
    `<rect width="${w}" height="${H}" fill="${v.plate}"/>` +
    glyphs.text(label, { ...font, x: PAD, y: 25.3, fill: v.label }) +
    `<path class="a" style="${delay}" d="M${n(ax)} 20h${ARROW - 1}m-4.5 -4.5l4.5 4.5l-4.5 4.5" fill="none" stroke="${v.label}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  return sheet({ w, h: H, title: label, css, defs: glyphs.defs(), body, radius: 12, edge: v.edge });
}
