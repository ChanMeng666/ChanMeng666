// The README's banners, drawn in the Atelier system (data/brand.yaml v3): warm
// paper under the drafting grid, Geist Bold display set tight, one orange full
// stop, and the tonal duos for the two bands. Every plate is 1300 wide with
// 24px corners, so the set reads as one series.
//
//   hero       the top of the README: a mono eyebrow, the name ending in an
//              orange full stop that lands, the tagline in graphite, and the
//              segmented control walking through what she makes
//   footer     an ember band: an oxblood card on orange holding the line, a
//              panel card holding the mark
//   cover      the closing moss band: the motto on a chartreuse card, its full
//              stop landing, the mark and signature on the moss
//   strip      a section header on paper: an orange tick, the title, and a
//              small motif for what follows
import { C, n, pct, prng, sheet, furniture, ditherField } from "./kit.mjs";

const W = 1300;
const R = 24;
const EASE = "cubic-bezier(.16,1,.3,1)";
// data/brand.yaml › motion.easing.reveal: the word reveal's curve (rayon.design).
const REVEAL = "cubic-bezier(.21,.88,.38,1)";

// Selection handles (data/brand.yaml › signatures.selectionHandles): four
// small squares at the corners of a box, as a design tool marks a selection.
// They are the v2 crop marks drawn the Atelier way. They arrive from `spread`
// px further out and close in on the box, hold, and open again at the end.
export function handles({ x, y, w, h, size = 10, fill, loop, spread = 22, delay = 0.3, name = "hd" }) {
  const at = (t) => pct(t, loop);
  const corners = [[x, y, -1, -1], [x + w, y, 1, -1], [x, y + h, -1, 1], [x + w, y + h, 1, 1]];
  const css = corners.map(([, , dx, dy], i) =>
    `@keyframes ${name}${i}{0%,${at(delay)}{transform:translate(${dx * spread}px,${dy * spread}px);opacity:0}${at(delay + 0.9)}{transform:none;opacity:1}${at(loop - 0.5)}{transform:none;opacity:1}100%{transform:translate(${dx * spread}px,${dy * spread}px);opacity:0}}` +
    `.${name}${i}{animation:${name}${i} ${loop}s ${REVEAL} infinite}`).join("");
  const svg = corners.map(([cx, cy], i) =>
    `<rect class="${name}${i}" x="${n(cx - size / 2)}" y="${n(cy - size / 2)}" width="${size}" height="${size}" fill="${fill}"/>`).join("");
  return { css, svg };
}

// The full stop of a display line: an orange square-ish dot that arrives a
// little too large and settles, then holds for the rest of the loop.
function landingStop({ x, baseline, size, fill, loop, delay = 0.2, name = "stop" }) {
  const d = Math.round(size * 0.17);
  const at = (t) => pct(t, loop);
  const css =
    `@keyframes ${name}{0%,${at(delay)}{transform:scale(2.2);opacity:0}${at(delay + 0.5)}{transform:none;opacity:1}${at(loop - 0.4)}{transform:none;opacity:1}100%{transform:none;opacity:0}}` +
    `.${name}{transform-box:fill-box;transform-origin:50% 100%;animation:${name} ${loop}s ${EASE} infinite}`;
  return { css, svg: `<rect class="${name}" x="${n(x)}" y="${n(baseline - d)}" width="${d}" height="${d}" rx="${n(d * 0.12)}" fill="${fill}"/>`, w: d };
}

// A line of display type centred on cx, with its full stop drawn as the dot.
// Each word rises .6em into place, fading in and settling from orange to ink
// (data/brand.yaml › signatures.wordReveal), one after the other; the stop
// lands after the last word. The finished frame is the base state.
function centredLine({ glyphs, text, size, cx, baseline, fill, stopFill, loop, name }) {
  const gap = size * 0.04;
  const tw = glyphs.measure(text, { font: "display", size });
  const dotW = Math.round(size * 0.17);
  const x0 = cx - (tw + gap + dotW) / 2;
  const words = text.split(" ");
  const stagger = 0.12;
  const start = 0.15;
  const stop = landingStop({ x: x0 + tw + gap, baseline, size, fill: stopFill, loop, name, delay: start + stagger * words.length + 0.35 });
  const at = (t) => pct(t, loop);
  const css = [stop.css];
  let svg = "";
  words.forEach((w, i) => {
    const before = words.slice(0, i).join(" ");
    const wx = x0 + (i ? glyphs.measure(before + " ", { font: "display", size }) : 0);
    const t0 = start + i * stagger;
    css.push(
      `@keyframes ${name}m${i}{0%,${at(t0)}{transform:translateY(${n(size * 0.6)}px);opacity:0}${at(t0 + 0.6)}{opacity:1}${at(t0 + 0.9)}{transform:none;opacity:1}${at(loop - 0.4)}{transform:none;opacity:1}100%{transform:none;opacity:0}}` +
      `.${name}m${i}{animation:${name}m${i} ${loop}s ${REVEAL} infinite}` +
      `@keyframes ${name}t${i}{0%,${at(t0 + 0.2)}{fill:${stopFill}}${at(t0 + 1.2)}{fill:${fill}}100%{fill:${fill}}}` +
      `.${name}t${i}{animation:${name}t${i} ${loop}s ${REVEAL} infinite}`);
    svg += `<g class="${name}m${i}">${glyphs.text(w, { font: "display", size, x: wx, y: baseline, fill, attrs: `class="${name}t${i}"` })}</g>`;
  });
  return { css: css.join(""), svg: svg + stop.svg };
}

function eyebrow({ glyphs, text, x, y, anchor = "start", fill = C.graphite }) {
  const font = { font: "mono", size: 13, tracking: 0.06 };
  const label = text.toUpperCase();
  const tw = glyphs.measure(label, font);
  const total = 12 + 10 + tw;
  const left = anchor === "middle" ? x - total / 2 : x;
  return `<rect x="${n(left)}" y="${y - 6}" width="12" height="2" fill="${C.orange}"/>` +
    glyphs.text(label, { ...font, x: left + 22, y, fill });
}

// ── Hero ────────────────────────────────────────────────────────────────────
// The segmented control: a dark track with a sheet thumb that steps from one
// label to the next. Each label is drawn twice: paper on the track, and ink in
// a layer clipped to the thumb's own shape. The clip rides on the thumb's group
// while the ink layer inside runs the opposite translation, so the ink stays
// put and only the window moves: a label turns ink exactly where the thumb
// covers it, mid-slide included, and never washes out white on white. (Two
// counter-running transforms, not an animated <clipPath> child, which some
// renderers freeze inside an <img>.)
function segmented({ glyphs, labels, cx, cy, loop }) {
  const font = { font: "sansMedium", size: 16 };
  const padX = 20;
  const segW = Math.ceil(Math.max(...labels.map((l) => glyphs.measure(l, font))) + padX * 2);
  const inset = 8;
  const h = 54;
  const tw = segW * labels.length + inset * 2;
  const x0 = Math.round(cx - tw / 2);
  const y0 = Math.round(cy - h / 2);
  const per = loop / labels.length;
  const slide = 0.5;
  // hold on each label, then slide to the next in `slide` seconds
  const frames = (sign) => labels.map((_, i) => {
    const x = sign * i * segW;
    return `${pct(i * per, loop)}{transform:translateX(${x}px)}${pct(i * per + per - slide, loop)}{transform:translateX(${x}px)}`;
  }).join("") + "100%{transform:translateX(0)}";
  const css =
    `@keyframes th{${frames(1)}}.th{animation:th ${loop}s ${EASE} infinite}` +
    `@keyframes tc{${frames(-1)}}.tc{animation:tc ${loop}s ${EASE} infinite}`;
  const thumbH = h - inset * 2;
  const tx = x0 + inset;
  const ty = y0 + inset;
  const ly = cy + 5.5;
  const lx = (i) => tx + i * segW + segW / 2;
  const paperLabels = labels.map((l, i) =>
    glyphs.text(l, { ...font, x: lx(i), y: ly, fill: C.paper, anchor: "middle", attrs: 'fill-opacity=".85"' })).join("");
  const inkLabels = labels.map((l, i) =>
    glyphs.text(l, { ...font, x: lx(i), y: ly, fill: C.ink, anchor: "middle" })).join("");
  const defs = `<clipPath id="thc"><rect x="${tx}" y="${ty}" width="${segW}" height="${thumbH}" rx="12"/></clipPath>`;
  const svg =
    `<rect x="${x0}" y="${y0}" width="${tw}" height="${h}" rx="20" fill="${C.ink}" fill-opacity=".86"/>` +
    paperLabels +
    `<g class="th"><rect x="${tx}" y="${ty}" width="${segW}" height="${thumbH}" rx="12" fill="${C.sheet}"/>` +
    `<g clip-path="url(#thc)"><g class="tc">${inkLabels}</g></g></g>`;
  return { svg, css, defs };
}

export function hero({ glyphs, name, eyebrow: eb, tagline, segments, title, loop = 12 }) {
  const h = 420;
  const cx = W / 2;
  const head = centredLine({ glyphs, text: name, size: 128, cx, baseline: 214, fill: C.ink, stopFill: C.orange, loop, name: "hs" });
  const seg = segmented({ glyphs, labels: segments, cx, cy: 340, loop });
  const body =
    `<rect width="${W}" height="${h}" fill="${C.paper}"/>` +
    furniture({ w: W, h, ink: C.ink }) +
    eyebrow({ glyphs, text: eb, x: cx, y: 86, anchor: "middle" }) +
    head.svg +
    glyphs.text(tagline, { font: "sans", size: 22, x: cx, y: 264, fill: C.graphite, anchor: "middle" }) +
    seg.svg;
  return sheet({ w: W, h, title, css: head.css + seg.css, defs: glyphs.defs() + seg.defs, body, radius: R, edge: "rgba(3,3,3,.08)" });
}

// ── Footer: the ember band ──────────────────────────────────────────────────
export function footer({ glyphs, text, mark, link, title, loop = 10 }) {
  const h = 260;
  const pad = 20;
  const cardW = 860;
  const size = 76;
  const line = text.replace(/\.$/, "");
  const tw = glyphs.measure(line, { font: "display", size });
  const baseline = 150;
  const x = 56;
  const stop = landingStop({ x: x + tw + size * 0.04, baseline, size, fill: C.orange, loop, name: "fs" });
  const markH = 96;
  const k = markH / mark.h;
  const right = { x: pad + cardW + 12, w: W - pad * 2 - cardW - 12 };
  // The v2 ordered-dither tide, kept: oxblood pixels on the orange, thick at
  // the band's foot and thinning upward, rising and falling under the mark.
  const mx = right.x + (right.w - mark.w * k) / 2;
  const my = (h - markH) / 2;
  const box = { x: mx - 22, y: my - 22, w: mark.w * k + 44, h: markH + 44 };
  // A quiet zone round the selection keeps the mark and its handles clear.
  const cell = 8;
  const cols = Math.floor(right.w / cell);
  const rows = Math.floor(h / cell);
  const fx = right.x + (right.w - cols * cell) / 2;
  const quiet = (c, r) => {
    const px = fx + c * cell + cell / 2;
    const py = r * cell + cell / 2;
    return px > box.x - 22 && px < box.x + box.w + 22 && py > box.y - 22 && py < box.y + box.h + 22;
  };
  const field = ditherField({ x: fx, y: 0, cols, rows, cell, px: 6, value: (c, r) => (quiet(c, r) ? -1 : Math.max(0, Math.hypot((c - cols / 2) / (cols / 2), (r - rows / 2) / (rows / 2)) - 0.55) * 1.1), fill: C.oxblood, loop, swing: 0.14, name: "fd" });
  const hd = handles({ ...box, size: 10, fill: C.oxblood, loop, name: "fh" });
  const body =
    `<rect width="${W}" height="${h}" fill="${C.orange}"/>` +
    `<rect x="${pad}" y="${pad}" width="${cardW}" height="${h - pad * 2}" rx="24" fill="${C.oxblood}"/>` +
    glyphs.text(line, { font: "display", size, x, y: baseline, fill: C.paper }) +
    stop.svg +
    glyphs.text(link.toUpperCase(), { font: "mono", size: 14, x, y: 196, fill: C.sand, tracking: 0.06 }) +
    field.svg +
    hd.svg +
    `<g transform="translate(${n(mx)} ${n(my)}) scale(${n(k, 4)})">${mark.svg}</g>`;
  return sheet({ w: W, h, title, css: stop.css + field.css + hd.css, defs: glyphs.defs(), body, radius: R, edge: "rgba(3,3,3,.12)" });
}

// ── Cover: the closing moss band ────────────────────────────────────────────
// `lines` is the motto split in two; the second ends in a full stop, which is
// drawn as the landing dot. `mark` is the logo's artwork and its viewBox size.
export function cover({ glyphs, lines, signature, mark, title, loop = 12 }) {
  const h = 360;
  const pad = 20;
  const size = 64;
  const last = lines[1].replace(/\.$/, "");
  if (last === lines[1]) throw new Error("readme-art: the cover's second line must end in a full stop");
  const cardW = 900;
  const x = 56;
  const base1 = 168;
  const base2 = base1 + 70;
  const stop = landingStop({ x: x + glyphs.measure(last, { font: "display", size }) + size * 0.04, baseline: base2, size, fill: C.ink, loop, delay: 0.8, name: "cs" });
  const markH = 150;
  const k = markH / mark.h;
  const rx = pad + cardW;
  const rw = W - rx;
  const body =
    `<rect width="${W}" height="${h}" fill="${C.moss}"/>` +
    `<rect x="${pad}" y="${pad}" width="${cardW}" height="${h - pad * 2}" rx="24" fill="${C.chartreuse}"/>` +
    eyebrow({ glyphs, text: "Motto", x, y: 84, fill: C.ink }) +
    glyphs.text(lines[0], { font: "display", size, x, y: base1, fill: C.ink }) +
    glyphs.text(last, { font: "display", size, x, y: base2, fill: C.ink }) +
    stop.svg +
    `<g transform="translate(${n(rx + (rw - mark.w * k) / 2)} ${n(h / 2 - markH / 2 - 16)}) scale(${n(k, 4)})">${mark.svg}</g>` +
    glyphs.text(signature.toUpperCase(), { font: "mono", size: 13, x: rx + rw / 2, y: h / 2 + markH / 2 + 22, fill: C.chartreuse, tracking: 0.12, anchor: "middle" });
  return sheet({ w: W, h, title, css: stop.css, defs: glyphs.defs(), body, radius: R, edge: "rgba(3,3,3,.12)" });
}

// ── Section strips ──────────────────────────────────────────────────────────
const STRIP_H = 112;

// A level meter: columns of rounded blocks, each uncovered to a height that
// changes in steps, with an orange cap riding the top block.
function meter({ right, name }) {
  const colsN = 34;
  const block = 9;
  const pitch = 13;
  const levels = 6;
  const top = (STRIP_H - levels * pitch + (pitch - block)) / 2;
  const stepsN = 8;
  const loop = 3.2;
  const rand = prng(20261007);
  const css = [];
  const out = [];
  let blocks = "";
  for (let i = 0; i < colsN; i++) {
    const x = right - (colsN - i) * pitch;
    for (let l = 0; l < levels; l++) blocks += `M${x} ${n(top + l * pitch, 1)}h${block}v${block}h-${block}z`;
    const seq = Array.from({ length: stepsN }, (_, s) =>
      Math.max(1, Math.min(levels, Math.round(3.4 + 2.2 * Math.sin(i * 0.55 + s * 0.9) + (rand() - 0.5) * 2.4))));
    const cover = (lv) => `transform:scaleY(${n((levels - lv) / levels, 4)})`;
    const cap = (lv) => `transform:translateY(${(levels - lv) * pitch}px)`;
    const frames = (at) => seq.map((lv, s) => `${pct(s, stepsN)}{${at(lv)}}`).join("");
    css.push(
      `@keyframes ${name}${i}{${frames(cover)}}.${name}${i}{${cover(seq[0])};animation:${name}${i} ${loop}s step-end infinite}` +
      `@keyframes ${name}c${i}{${frames(cap)}}.${name}c${i}{${cap(seq[0])};animation:${name}c${i} ${loop}s step-end infinite}`);
    out.push(
      `<rect class="${name}${i} ${name}" x="${x - 2}" y="${n(top - 2, 1)}" width="${pitch}" height="${levels * pitch}" fill="${C.panel}"/>` +
      `<rect class="${name}c${i}" x="${x}" y="${n(top, 1)}" width="${block}" height="${block}" rx="2" fill="${C.orange}"/>`);
  }
  css.push(`.${name}{transform-box:fill-box;transform-origin:50% 0}`);
  return { svg: `<path fill="${C.ink}" fill-opacity=".85" d="${blocks}"/>` + out.join(""), css: css.join("") };
}

// A grid of dots with arrivals lighting up across it, one after another.
function arrivals({ right, name }) {
  const colsN = 38;
  const rowsN = 5;
  const px = 8;
  const pitch = 14;
  const top = (STRIP_H - rowsN * pitch + (pitch - px)) / 2;
  const left = right - colsN * pitch;
  const loop = 10;
  const rand = prng(8641);
  let grid = "";
  for (let r = 0; r < rowsN; r++) for (let c = 0; c < colsN; c++) grid += `M${left + c * pitch} ${n(top + r * pitch, 1)}h${px}v${px}h-${px}z`;
  const count = 12;
  const taken = new Set();
  const pings = [];
  while (pings.length < count) {
    const c = Math.floor(rand() * colsN);
    const r = Math.floor(rand() * rowsN);
    if (taken.has(`${c},${r}`)) continue;
    taken.add(`${c},${r}`);
    const i = pings.length;
    pings.push(`<rect class="${name}" style="animation-delay:${n((i * loop) / count - loop)}s" x="${left + c * pitch}" y="${n(top + r * pitch, 1)}" width="${px}" height="${px}" rx="2" fill="${C.orange}"${i % 3 ? ' opacity="0"' : ""}/>`);
  }
  const css =
    `@keyframes ${name}{0%{opacity:0;transform:scale(1)}1%{opacity:1;transform:scale(2.4)}7%{opacity:1;transform:scale(1)}42%{opacity:1}50%,100%{opacity:0}}` +
    `.${name}{transform-box:fill-box;transform-origin:center;animation:${name} ${loop}s ${EASE} infinite}`;
  return { svg: `<path fill="${C.soft}" d="${grid}"/>` + pings.join(""), css };
}

const MOTIFS = { meter, arrivals };

export function strip({ glyphs, text, motif }) {
  const make = MOTIFS[motif];
  if (!make) throw new Error(`readme-art: unknown strip motif "${motif}"`);
  const m = make({ right: W - 56, name: "m" });
  const size = 44;
  const baseline = Math.round(STRIP_H / 2 + size * 0.36);
  const body =
    `<rect width="${W}" height="${STRIP_H}" fill="${C.paper}"/>` +
    furniture({ w: W, h: STRIP_H, ink: C.ink }) +
    m.svg +
    `<rect x="56" y="${STRIP_H / 2 - 1.5}" width="16" height="3" fill="${C.orange}"/>` +
    glyphs.text(text, { font: "display", size, x: 88, y: baseline, fill: C.ink });
  return sheet({ w: W, h: STRIP_H, title: text, css: m.css, defs: glyphs.defs(), body, radius: R, edge: "rgba(3,3,3,.08)" });
}
