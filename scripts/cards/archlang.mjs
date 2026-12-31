// ArchLang card, drawn in ArchLang's own design system ("The Compile Boundary",
// archlang/brand/README.md): ONE LIGHT WORLD split by a solid plum seam. Left of
// it is the cool SOURCE world (a line in large type over the editor), right of it the
// warm SHEET world (drafting paper + the compiled drawing). The wordmark signs the
// sheet's foot, small, and no text is set below 16 px, so that it reads at the README's
// width. No dark surface, no pills. Amber is the playground's advisory colour and
// appears only on a lint finding; redline is not used because nothing here is an error.
//
// One 27 s loop (ArchLang RM9.878). The first ten seconds are one story a person who
// does not write code can follow; the two richer scenes the owner asked for by name
// (RM-D187) come after it:
//   open      ArchLang's headline, a short text file and its floor plan. The loop starts
//             and ends on this frame, and it is the still frame, so a paused animation, a
//             reduced-motion reader and a renderer without animation all get the same picture
//   write     the text file is typed and its floor plan is drawn, with its dimensions
//   change    one number changes; every step of it is its own compile
//   problem   ArchLang's own lint names the room with no way in, and it is marked on the plan
//   fixed     the missing door line is typed, the door is drawn, the finding is gone
//   mep       two preliminary services sheets from bytesCaleb's community package
//   model     the studio rises in @chanmeng666/archlang-3d's own viewer and turns a full
//             circle beside its plan, with the package's own label and limits lines; the
//             build runs the package's CLI on the same file and fails unless the checks the
//             label names pass
//   close     the opening frame again, with the tagline and licence in the foot (RM-D319)
//
// The 3D picture is the only raster on the card, because a rendered building is a
// picture by nature: frames the package's viewer drew (archlang-3d-frames.mjs). The
// rise dissolves frame into frame; the turn, a frame every 5°, is a filmstrip cut from
// frame to frame under one slow eased push-in. They are moved and scaled, never redrawn: the viewer's
// orbit pivots off the building's centre, so each turn frame is shifted to hold it
// still, and the rise is scaled to the turn's first frame (one press of the viewer's
// zoom out) so the one runs into the other. Each frame's edges fade into the paper.
//
// Nothing on the sheet is drawn by hand. The story's file is the plan on the first screen
// of ArchLang's docs home (docs/lessons/jobs/home-plan.arch); the two later scenes use the
// studio of its agent gallery (docs/gallery/studio.arch). Both are read from the one
// ArchLang checkout and compiled by that checkout's built compiler at build time, and the
// build fails if a state reports an error, if a state without the door does not raise
// exactly the finding shown, or if the finished plan raises any.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { WORKSPACE } from "../lib/workspace.mjs";

import { outlineTextElements } from "../lib/svg-card/glyphs.mjs";
import { extentOf, splitLayers } from "../lib/svg-card/plan.mjs";
import { card, pct } from "../lib/svg-card/shell.mjs";
import { FRAMES_DIR, sha, VIEW } from "./archlang-3d-frames.mjs";

export const ARCHLANG_FONTS = {
  displayMid: "scripts/cards/fonts/archlang/Archivo-600.ttf",
  displayReg: "scripts/cards/fonts/archlang/Archivo-400.ttf",
  mono: "scripts/cards/fonts/archlang/IBMPlexMono-400.ttf",
  symbols: "cv/fonts/JetBrainsMono-Regular.ttf", // only for a glyph the others lack (→, the lint tick)
};

// The story's plan: the one a visitor changes on the first screen of the docs home. `room` is
// the line whose width changes, `door` the line that is missing until the finding is put right.
// The finished state is the file exactly as ArchLang keeps it.
const STORY = {
  file: "home-plan.arch",
  room: /^( {2}room id=living [^\n]*?\bsize )(\d+)(?=x)/m,
  door: /^ {2}door between living and bedroom\b[^\n]*\n/m,
  from: 2600,
  step: 200,
  code: "W_ROOM_DISCONNECTED",
};
// The later scenes' plan, from the agent gallery in the same checkout.
const PAIR = "studio";
const ARCH = process.env.ARCHLANG_ROOT ?? `${WORKSPACE}/archlang`;
const GALLERY = `${ARCH}/docs/gallery`;
const MEP = process.env.ARCHLANG_MEP_ROOT ?? `${WORKSPACE}/archlang-mep`;
// The community package's release the services scene is drawn with (its own package.json says so).
const MEP_VERSION = "0.2.2";
// Everything the card prints comes from the one ArchLang checkout: the two plans and the
// compiler that draws and measures them (its built dist, not this repo's copy).
export const ARCHLANG_INPUTS = {
  core: `${ARCH}/dist/index.js`,
  story: `${ARCH}/docs/lessons/jobs/${STORY.file}`,
  doors: `${ARCH}/site-shared/doors.json`, // the headline every ArchLang surface reads
  plan: `${GALLERY}/${PAIR}.arch`,
  cli3d: `${ARCH}/packages/archlang-3d/dist/cli.js`,
  pkg3d: `${ARCH}/packages/archlang-3d/package.json`,
  preview3d: `${ARCH}/packages/archlang-3d/dist/browser.js`, // the package's "./browser" entry: its PREVIEW_* lines
  community: `${ARCH}/site-shared/community.json`, // the community package's author and ArchLang's note on it
  mep: `${MEP}/src/index.js`,
  mepPackage: `${MEP}/package.json`,
};

// What PREVIEW_LABEL's "checked against the plan" means, as archlang-3d's payload.ts says it:
// every 3D element comes from the plan's elements (V-SCH-01), every solid is closed (V-GEO-02).
// The build runs these checks; their ids stay off the card.
const SENTENCE_CHECKS = ["V-SCH-01", "V-GEO-02"];

// Scene windows, in seconds of the loop. `open` and `close` are one frame: the loop's seam.
const SC = { open: [0, 1.2], write: [1.2, 4.2], change: [4.2, 6], problem: [6, 8], fixed: [8, 10], mep: [10, 16], model: [16, 24], close: [24, 27] };
const ORDER = Object.keys(SC);
const T = SC.close[1];
// Inside `model`: the rise plays to here, one press of the viewer's zoom out, then the turn.
const RISEN = SC.model[0] + 2.2;
const TURN_FROM = SC.model[0] + 2.4;

// Compiler layers a card draws. The schedule, legend, axis grid, title block,
// north arrow and scale bar belong to the issued sheet and cannot be read here.
const DRAWN = new Set(["A-FLOR", "L-SITE", "C-PROP", "A-FURN", "A-FLOR-STRS", "A-FLOR-EVTR", "A-WALL", "A-DOOR", "A-GLAZ", "L-PLNT", "A-ANNO-TEXT", "A-ANNO-DIMS"]);
const EXTENT = new Set(["A-FLOR", "L-SITE", "C-PROP", "A-WALL", "A-ANNO-DIMS"]);

// The Compile Boundary tokens (archlang/playground/src/styles/tokens.css).
const SRC = { bg: "#eceef2", surface: "#fbfbfc", fg: "#1a1d23", muted: "#5a616e", border: "rgba(0,0,0,.12)", rule: "#7f858f" };
const SHEET_T = { paper: "#f5f2ea", panel: "#fbfaf5", ink: "#1c2430", muted: "#5b6470", hairline: "#cfc9bb", grid: "rgba(28,36,48,.07)" };
const PLUM = "#8052ff"; // graphics only
const PLUM_LIGHT_SURFACE = "#6a3df0"; // the mark on a light ground
const OK = "#2e7d32";
const WARN = "#7a6000"; // advisory amber: the playground's lint row
const SYN = { keyword: "#6b3ae0", property: "#14602a", atom: "#0b57d0", number: "#0f6f7a", string: "#8a5a00", comment: "#5a616e", operator: "#464d59", name: SRC.fg };
const PROPERTIES = new Set(["at", "size", "label", "width", "thickness", "offset", "close", "x", "in", "on", "rotate", "radius", "against", "as", "mirror", "uses", "circle", "polygon", "arc", "material", "scale", "angle", "street", "hemisphere", "dir", "wall", "hinge", "swing", "slide", "gap", "into", "diameter", "anchor", "inset", "flush", "sill", "right-of", "between"]);
const ATOMS = new Set(["exterior", "partition", "north", "south", "east", "west", "landscape", "portrait", "auto", "all", "rooms", "concrete", "brick", "insulation", "tile", "none", "up", "down", "left", "right", "garage", "sliding", "pocket", "bath", "bedroom", "office", "hall", "living", "kitchen", "entry", "mm", "overall", "near", "start", "end", "bottom-left", "bottom-right"]);

// Interface strings, each from an ArchLang surface that already says it.
const COPY = {
  // The still frame's line is doors.json's `headline`. The story's lines say the canonical line
  // beside it in steps ("turns a short text file into a floor plan with exact sizes, and points out
  // problems such as a room with no way in. Change one number and it redraws.").
  write: ["A short text file becomes", "a floor plan with exact sizes."],
  change: ["Change one number", "and it redraws."],
  problem: ["ArchLang points out", "a room with no way in."],
  fixed: ["Add the missing door", "and the problem is gone."],
  mep: ["Community add-on: electrical", "and plumbing sheets."],
  model: ["The same text file", "also gives a 3D preview."],
  clear: "No problems found.", // docs home hero, the verdict (CompileSeam.vue)
  identity: "Floor plans as code.", // the category label (README heading, <title>), the still frame's foot
  licence: "MIT License",
  // The 3D scene's words are the package's own PREVIEW_LABEL and PREVIEW_LIMITS, read at build time.
  views: ["Plan", "3D"], // playground index.html, the stage's Plan | 3D switch
};

function tokenize(line) {
  const out = [];
  let col = 0;
  let first = true;
  for (const [text] of line.matchAll(/\s+|"[^"]*"|#.*$|\d+(?:\.\d+)?%?|[A-Za-z_][\w-]*|./g)) {
    if (text.trim()) {
      let kind = "operator";
      if (text[0] === "#") kind = "comment";
      else if (text[0] === '"') kind = "string";
      else if (/^\d/.test(text)) kind = "number";
      else if (/^[A-Za-z_]/.test(text)) kind = first ? "keyword" : PROPERTIES.has(text) ? "property" : ATOMS.has(text) ? "atom" : "name";
      out.push({ text, col, kind });
      first = false;
    }
    col += text.length;
  }
  return out;
}

const statement = (l) => l.trim() && !l.trim().startsWith("#");

// The checkout's own compiler (ARCHLANG_INPUTS.core), loaded when the card is built.
let compile, describe, lint;

function compiled(source, what) {
  const res = compile(source);
  if (res.errors.length) throw new Error(`archlang card: ${what} does not compile: ${JSON.stringify(res.errors[0])}`);
  return res.svg;
}

// The playground's count and area (playground/src/room-facts.ts `factsLine`, `areaText`).
const factsLine = (totals) => `${totals.rooms} room${totals.rooms === 1 ? "" : "s"} · ${totals.net_floor_area_m2} m² (net)`;

// A drawing at card size: one model unit is a twentieth of a pixel or less, so the
// compiler's decimals are dropped from geometry (a text's size is kept).
const GEOM = /\b(points|d|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|stroke-width|transform)="([^"]*)"/g;
const whole = (s) => s.replace(/-?\d*\.\d+/g, (v) => String(Math.round(Number(v)) || 0));
function coarse(el) {
  if (el.startsWith("<text")) return el.replace(/^<text\b[^>]*>/, (open) => open.replace(/ (x|y)="([^"]*)"/g, (_, k, v) => ` ${k}="${whole(v)}"`));
  return el.replace(GEOM, (_, k, v) => `${k}="${whole(v)}"`);
}

// A group of compiler elements, re-encoded without touching the geometry: a
// paint attribute every element carries is written once on the group with its
// commonest value, neighbours painted alike share a wrapper, a run of bare
// <line>s becomes one path, and path data loses its optional spaces.
const PAINT = / (?:fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|fill-opacity|stroke-opacity|opacity)="[^"]*"/g;
const LINE = /^<line x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"\/>$/;
function group(attrs, elements) {
  let own = "";
  let els = elements;
  for (const name of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"]) {
    const re = new RegExp(` ${name}="([^"]*)"`);
    const values = els.map((el) => (el.match(re) || [])[1]);
    if (!els.length || values.includes(undefined)) continue;
    const tally = new Map();
    for (const v of values) tally.set(v, (tally.get(v) || 0) + 1);
    const [top] = [...tally].sort((a, b) => b[1] - a[1])[0];
    own += ` ${name}="${top}"`;
    els = els.map((el, n) => (values[n] === top ? el.replace(re, "") : el));
  }
  const paint = (el) => (el.match(PAINT) || []).join("");
  let body = "";
  for (let i = 0, j; i < els.length; i = j) {
    const sig = paint(els[i]);
    for (j = i + 1; j < els.length && paint(els[j]) === sig; j++);
    const shared = sig && j - i > 1;
    const run = shared ? els.slice(i, j).map((el) => el.replace(PAINT, "")) : els.slice(i, j);
    let out = "";
    for (let a = 0, b; a < run.length; a = b) {
      for (b = a; b < run.length && LINE.test(run[b]); b++);
      if (b - a < 2) {
        b = a + 1;
        out += run[a];
        continue;
      }
      const d = run.slice(a, b).map((el) => el.match(LINE)).map(([, x1, y1, x2, y2]) => `M${x1} ${y1}${y1 === y2 ? `H${x2}` : x1 === x2 ? `V${y2}` : `L${x2} ${y2}`}`);
      out += `<path fill="none" d="${d.join("")}"/>`;
    }
    body += shared ? `<g${sig}>${out}</g>` : out;
  }
  body = body.replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/\s*([A-Za-z])\s*/g, "$1").replace(/ ?, ?/g, ",")}"`);
  return `<g${attrs ? ` ${attrs}` : ""}${own}>${body}</g>`;
}

// Glyph outlines rewritten with relative commands: the same points, about a third
// fewer bytes. GlyphSet writes absolute integer M/L/Q/C/Z in font units.
function relativeGlyphs(defs) {
  const num = (v) => String(v);
  const join = (vs) => vs.map(num).reduce((s, v, i) => s + (i && !v.startsWith("-") ? " " : "") + v, "");
  return defs.replace(/ d="([^"]*)"/g, (_, d) => {
    let x = 0, y = 0, sx = 0, sy = 0, out = "", last = "";
    for (const [, cmd, args] of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) {
      const v = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
      let op, vals;
      if (cmd === "Z") {
        op = "z"; vals = []; x = sx; y = sy;
      } else if (cmd === "M") {
        op = "m"; vals = [v[0] - x, v[1] - y]; x = sx = v[0]; y = sy = v[1];
      } else if (cmd === "L") {
        if (v[1] === y) { op = "h"; vals = [v[0] - x]; }
        else if (v[0] === x) { op = "v"; vals = [v[1] - y]; }
        else { op = "l"; vals = [v[0] - x, v[1] - y]; }
        x = v[0]; y = v[1];
      } else {
        op = cmd.toLowerCase();
        vals = v.map((n, i) => n - (i % 2 ? y : x));
        x = v[v.length - 2]; y = v[v.length - 1];
      }
      const body = join(vals);
      // a repeated command letter may be left out (never after z, never for m)
      if (op === last && op !== "z" && op !== "m") out += (body.startsWith("-") ? "" : " ") + body;
      else out += op + body;
      last = op;
    }
    return ` d="${out}"`;
  });
}

export async function buildArchlangCard({ glyphs, root }) {
  const at = (f) => (path.isAbsolute(f) ? f : path.join(root, f));
  ({ compile, describe, lint } = await import(pathToFileURL(at(ARCHLANG_INPUTS.core)).href));
  const { headline } = JSON.parse(readFileSync(at(ARCHLANG_INPUTS.doors), "utf8"));

  // ── Timeline ───────────────────────────────────────────────────────────────
  const p = (t) => pct(t, T, 3);
  // one rule per distinct animation, however many elements share it
  const rules = new Map();
  const rule = (frames, base = "") => {
    const key = `${base}|${frames}`;
    if (!rules.has(key)) rules.set(key, { name: `k${rules.size.toString(36)}`, frames, base });
    return rules.get(key).name;
  };
  // shown only between a and b
  const span = (a, b, fadeIn = 0.2, fadeOut = 0.2) => `class="${rule(`0%,${p(a)}{opacity:0}${p(a + fadeIn)},${p(b)}{opacity:1}${p(b + fadeOut)},100%{opacity:0}`)}" opacity="0"`;
  // shown in each window [a, b, fade in, fade out], fading in after a and out before b.
  // Touching windows run together; a window that runs to the end of the loop is part of the
  // still frame, and one that starts at 0 is there on the first frame.
  const CUT = 0.01; // a frame of a compile is cut, not faded
  const shown = (wins, f = 0.25) => {
    const run = [];
    for (const [a, b, fi = f, fo = f] of wins) {
      const last = run[run.length - 1];
      if (last && a - last[1] < 1e-6) [last[1], last[3]] = [b, fo];
      else run.push([a, b, fi, fo]);
    }
    const pts = [];
    if (run[0][0] > 0) pts.push([0, 0]);
    for (const [a, b, fi, fo] of run) {
      pts.push(...(a > 0 ? [[a, 0], [a + fi, 1]] : [[0, 1]]));
      pts.push(...(b < T ? [[b - fo, 1], [b, 0]] : [[T, 1]]));
    }
    if (pts[pts.length - 1][0] < T) pts.push([T, 0]);
    const still = run[run.length - 1][1] >= T;
    return `class="${rule(pts.map(([t, o]) => `${p(t)}{opacity:${o}}`).join(""))}"${still ? "" : ' opacity="0"'}`;
  };

  // ── Layout ─────────────────────────────────────────────────────────────────
  // One line in large type over the editor on the left, the sheet on the right, and the
  // wordmark small in the sheet's foot. The README shows the card at about 823 px wide
  // (0.63 of its size), so no text is set below TEXT px: about 10 px on screen. The large
  // line is LINE px: still 11 px on a phone 390 px wide, where the editor cannot be read.
  const TEXT = 16;
  const LINE = 38;
  const E = { x: 16, y: 112, w: 624, h: 232, head: 34 };
  const SEAM = E.x + E.w + 14;
  const SHEET = { x: SEAM, y: 0, w: 1300 - SEAM, h: 360, foot: 34, margin: 12 };
  const footY = SHEET.h - SHEET.foot;
  const SIZE = TEXT;
  const ADV = (glyphs.font("mono").charToGlyph("0").advanceWidth / glyphs.font("mono").unitsPerEm) * SIZE;
  const COL = Number((SIZE / (glyphs.font("mono").unitsPerEm * ADV)).toFixed(7)); // font units → columns
  const LH = 26;
  const codeX = E.x + 14;
  const bodyY = E.y + E.head;
  const codeTop = bodyY + 25;
  const codeW = E.x + E.w - codeX;
  const FIT = Math.floor((codeW - 6) / ADV); // characters a row shows before the pane's edge
  // Code is most of the card's text. GlyphSet places a glyph in font units; the
  // face is monospaced, so each glyph is aliased once at one-column scale and a
  // character costs `<use href="#m4" x="12"/>`.
  const alias = new Map();
  const uses = (text, from = 0) => {
    let out = "";
    [...text].forEach((ch, col) => {
      if (ch === " ") return;
      if (!alias.has(ch)) alias.set(ch, { id: `m${alias.size.toString(36)}`, glyph: glyphs.text(ch, { font: "mono", size: SIZE }).match(/href="#([^"]+)"/)[1] });
      out += `<use href="#${alias.get(ch).id}"${col + from ? ` x="${col + from}"` : ""}/>`;
    });
    return out;
  };
  const at1 = (x, y) => `transform="translate(${Number(x.toFixed(2))} ${y}) scale(${ADV})"`;
  const mono = (text, x, y, fill) => `<g fill="${fill}" ${at1(x, y)}>${uses(text)}</g>`;
  const outline = (body) => outlineTextElements(body, glyphs, { regular: "displayReg", bold: "displayMid", fallback: "symbols" });
  const wrap = (text, width, style) => {
    const lines = [];
    for (const word of text.split(/\s+/)) {
      const next = lines.length && `${lines[lines.length - 1]} ${word}`;
      if (next && glyphs.measure(next, style) <= width) lines[lines.length - 1] = next;
      else lines.push(word);
    }
    return lines;
  };

  // One row of the editor at baseline y. `typed` = { at, dur }: a cover the colour of the
  // pane steps off the row a character at a time; it is off the row in the opening frame too.
  // `swap` = { col, svg }: the token at that column is drawn by the caller.
  const row = (text, y, { typed, swap } = {}) => {
    if (text.length > FIT) throw new Error(`archlang card: a line of ${STORY.file} no longer fits the pane: ${text}`);
    const runs = new Map();
    let own = "";
    for (const tok of tokenize(text)) {
      if (swap && tok.col === swap.col) own = swap.svg(codeX + tok.col * ADV, y);
      else runs.set(SYN[tok.kind], (runs.get(SYN[tok.kind]) || "") + uses(tok.text, tok.col));
    }
    if (swap && !own) throw new Error("archlang card: the changing number is no longer a token of its line");
    const w = (text.length * ADV).toFixed(1);
    const off = `transform:translateX(${w}px)`;
    const name = rule(`0%,${p(SC.open[1])}{${off}}${p(SC.open[1] + CUT)},${p(typed.at)}{transform:translateX(0);animation-timing-function:steps(${text.length},end)}${p(typed.at + typed.dur)},100%{${off}}`);
    return (
      own +
      `<g ${at1(codeX, y)}>${[...runs].map(([fill, u]) => `<g fill="${fill}">${u}</g>`).join("")}</g>` +
      // the cover's resting place is an attribute, not CSS: a renderer that reads no CSS transform
      // (resvg, behind many link previews) would leave it over the text
      `<rect class="${name}" transform="translate(${w})" x="${(codeX - 1).toFixed(1)}" y="${y - 18}" width="${codeW}" height="${LH}" fill="${SRC.surface}"/>`
    );
  };

  // Where a drawing sits on the sheet.
  const place = (box) => {
    const m = SHEET.margin;
    const availW = SHEET.w - m * 2;
    const availH = footY - m * 2;
    const k = Math.min(availW / box.w, availH / box.h);
    const tx = SHEET.x + m + (availW - box.w * k) / 2;
    const ty = SHEET.y + m + (availH - box.h * k) / 2;
    return { k, transform: `translate(${(tx - box.x * k).toFixed(1)} ${(ty - box.y * k).toFixed(1)}) scale(${k.toFixed(5)})` };
  };
  const sheetGroup = (attrs, box, inner) => `<g ${attrs}><g clip-path="url(#sheet)"><g transform="${place(box).transform}">${inner(place(box).k)}</g></g></g>`;
  const FOOT = { font: "mono", size: TEXT, x: SHEET.x + 18, y: footY + 23, fallback: "symbols" };
  let footWidth = 0; // the longest foot line, which must clear the wordmark
  const footText = (text, fill = SHEET_T.ink, face = {}) => {
    footWidth = Math.max(footWidth, glyphs.measure(text, { ...FOOT, ...face })); // the glyphs' own advances, borrowed ones too
    return glyphs.text(text, { ...FOOT, ...face, fill });
  };

  const defs = [
    `<clipPath id="ed"><rect x="${E.x + 1}" y="${E.y + E.head + 1}" width="${E.w - 2}" height="${E.h - E.head - 2}"/></clipPath>`,
    `<clipPath id="sheet"><rect x="${SHEET.x}" y="${SHEET.y}" width="${SHEET.w}" height="${footY}"/></clipPath>`,
  ];
  // `notes`: false drops the room labels and dimensions, where they would be set below TEXT px
  const kept = (svg, prefix, notes = true) => {
    const split = splitLayers(svg, prefix);
    return { defs: split.defs, layers: split.layers.filter((l) => DRAWN.has(l.id) && (notes || !l.id.startsWith("A-ANNO-"))).map((l) => ({ id: l.id, elements: l.elements.map(coarse) })) };
  };
  const boxOf = (layers) => extentOf(layers.filter((l) => EXTENT.has(l.id)).map((l) => ({ body: l.elements.join("") })));

  const sheets = [];
  const panes = [];
  const foots = [];
  const lines = [];
  const header = (text, attrs) => `<g ${attrs}>${glyphs.text(text, { font: "mono", size: TEXT, x: E.x + 14, y: E.y + 23, fill: SRC.muted })}</g>`;

  // ══ The large line over the editor: the headline, then what each scene shows ══
  const [WS, WE] = SC.write;
  const TYPE_TO = WS + 1.2; // the file is typed by here, and the headline stays up to read
  const headLines = headline.split(/(?<=,) /);
  if (headLines.length !== 2) throw new Error(`archlang card: the headline no longer breaks after its comma: ${headline}`);
  const big = (pair, wins) => {
    const face = { font: "displayMid", size: LINE, tracking: -0.015 };
    for (const l of pair) if (glyphs.measure(l, face) > E.w) throw new Error(`archlang card: "${l}" does not fit over the editor`);
    lines.push(`<g ${shown(wins, 0.2)}>${pair.map((l, n) => glyphs.text(l, { ...face, x: E.x, y: 50 + n * 44, fill: SHEET_T.ink })).join("")}</g>`);
  };
  big(headLines, [[0, TYPE_TO], SC.close]);
  big(COPY.write, [[TYPE_TO, WE]]);
  for (const s of ["change", "problem", "fixed", "mep", "model"]) big(COPY[s], [SC[s]]);

  // ══ The story: the text, its plan, one number, one problem, put right ══════
  const story = readFileSync(at(ARCHLANG_INPUTS.story), "utf8").replace(/\r\n/g, "\n");
  const asWritten = Number(story.match(STORY.room)?.[2]);
  if (!asWritten || !STORY.door.test(story)) throw new Error(`archlang card: ${STORY.file} lost its living room or its bedroom door`);
  const [CS, CE] = SC.change;
  const [PS, PE] = SC.problem;
  const [, FE] = SC.fixed;
  const FIX_AT = PE + 0.95; // the door line is typed by here, and the plan has its door
  const HOLD = [SC.open, SC.close]; // the opening frame and the closing one are the finished plan

  // every state is its own compile: the widths without the door, then the file as ArchLang keeps it
  const STEP_FROM = CS + 0.55;
  const STEP = 0.16;
  const frames = [];
  for (let v = STORY.from; v <= asWritten; v += STORY.step) frames.push({ value: v });
  if (frames[frames.length - 1].value !== asWritten) throw new Error(`archlang card: the widths no longer end on the ${asWritten} that ${STORY.file} writes`);
  frames.forEach((f, n) => {
    f.source = story.replace(STORY.room, `$1${f.value}`).replace(STORY.door, "");
    f.wins = [[n ? STEP_FROM + (n - 1) * STEP : WS, n === frames.length - 1 ? FIX_AT : STEP_FROM + n * STEP]];
  });
  frames.push({ value: asWritten, door: true, source: story, wins: [HOLD[0], [FIX_AT, FE], HOLD[1]] });
  let finding;
  for (const f of frames) {
    f.layers = kept(compiled(f.source, `${STORY.file} at ${f.value}`), "s1").layers;
    f.facts = factsLine(describe(f.source).totals);
    const found = lint(f.source);
    if (f.door ? found.length !== 0 : found.length !== 1 || found[0].code !== STORY.code)
      throw new Error(`archlang card: ${STORY.file} at ${f.value} ${f.door ? "should lint clean" : `should raise ${STORY.code} alone`}: ${JSON.stringify(found)}`);
    if (!f.door && f.value === asWritten) finding = found[0];
  }
  const draft = frames[frames.length - 2];
  const final = frames[frames.length - 1];
  defs.push(kept(compiled(story, STORY.file), "s1").defs);

  // ── the text: the statements of the plan, typed; the door's line waits for the finding ──
  const shownLines = story
    .split("\n")
    .filter((l) => statement(l) && /^ {2}(room|walls|door|window) /.test(l))
    .map((l) => l.slice(2));
  const doorRow = shownLines.findIndex((l) => STORY.door.test(`  ${l}\n`));
  const roomRow = shownLines.findIndex((l) => STORY.room.test(`  ${l}`));
  const TYPE = [WS + 0.1, TYPE_TO - 0.1];
  const chars = shownLines.reduce((a, l, n) => a + (n === doorRow ? 0 : l.length), 0);
  let ty = TYPE[0];
  const typing = shownLines.map((l, n) => {
    if (n === doorRow) return { at: PE + 0.3, dur: FIX_AT - PE - 0.35 };
    const slot = { at: ty, dur: (l.length / chars) * (TYPE[1] - TYPE[0]) };
    ty += slot.dur;
    return slot;
  });
  const numberCol = `  ${shownLines[roomRow]}`.match(STORY.room)[1].length - 2;
  const numberW = String(asWritten).length * ADV;
  const swap = {
    col: numberCol,
    svg: (x, y) =>
      `<rect ${span(CS + 0.1, CE - 0.1)} x="${(x - 4).toFixed(1)}" y="${y - 18}" width="${(numberW + 8).toFixed(1)}" height="25" rx="2" fill="${PLUM}" fill-opacity=".28"/>` +
      [...new Set(frames.map((f) => f.value))]
        .map((v) => {
          const wins = frames.filter((f) => f.value === v).flatMap((f) => f.wins).sort((a, b) => a[0] - b[0]);
          return `<g ${shown(wins, CUT)}>${mono(String(v), x, y, SYN.number)}</g>`;
        })
        .join(""),
  };
  // the rows under the door's line stand one row higher until it is typed
  const lifted = rule(
    `0%,${p(WS)}{transform:translateY(0)}${p(WS + CUT)},${p(PE + 0.05)}{transform:translateY(-${LH}px)}${p(PE + 0.3)},100%{transform:translateY(0)}`,
  );
  const rowSvg = shownLines.map((l, n) => row(l, codeTop + n * LH, { typed: typing[n], ...(n === roomRow ? { swap } : {}) }));
  const doorMark = `<rect ${span(PE + 0.25, FE - 0.25)} x="${E.x + 1}" y="${codeTop + doorRow * LH - 18}" width="${E.w - 2}" height="${LH}" fill="${PLUM}" fill-opacity=".12"/>`;
  const storyWins = [[0, FE], SC.close];
  panes.push(
    header(STORY.file, shown(storyWins)) +
      `<g ${shown(storyWins)}><g clip-path="url(#ed)">` +
      // the door's own row, then the rows that move over it
      rowSvg.slice(0, doorRow + 1).join("") +
      `<g class="${lifted}"><rect x="${E.x + 1}" y="${codeTop + (doorRow + 1) * LH - 18}" width="${E.w - 2}" height="${(shownLines.length - doorRow - 1) * LH}" fill="${SRC.surface}"/>${rowSvg.slice(doorRow + 1).join("")}</g>` +
      doorMark +
      "</g></g>",
  );

  // ── the sheet: what each state draws, an element at a time, in the compiler's order ──
  // The first state is drafted in beats, floors to dimensions; every later change is a cut.
  const BEATS = { "A-FLOR": 0, "A-WALL": 0.2, "A-DOOR": 0.45, "A-GLAZ": 0.65, "A-ANNO-TEXT": 0.85, "A-ANNO-DIMS": 1.05 };
  const DRAW_AT = TYPE_TO + 0.05;
  const layerIds = final.layers.map((l) => l.id);
  if (frames.some((f) => f.layers.map((l) => l.id).join() !== layerIds.join())) throw new Error(`archlang card: a state of ${STORY.file} changed the layer list`);
  const storyBody = layerIds
    .map((id, li) => {
      if (!(id in BEATS)) throw new Error(`archlang card: no beat for the ${id} layer of ${STORY.file}`);
      // each distinct element, with the windows of every state that draws it
      const all = new Map();
      frames.forEach((f, n) => {
        for (const el of new Set(f.layers[li].elements)) {
          const wins = f.wins.map(([a, b]) => (n === 0 ? [DRAW_AT + BEATS[id], b, 0.25, CUT] : [a, b, a ? CUT : 0, b === SC.open[1] || b === FE ? 0.25 : CUT]));
          all.set(el, [...(all.get(el) ?? []), ...wins]);
        }
      });
      const groups = new Map();
      for (const [el, wins] of all) {
        const attrs = shown(wins.sort((a, b) => a[0] - b[0]));
        groups.set(attrs, [...(groups.get(attrs) ?? []), el]);
      }
      return [...groups].map(([attrs, els]) => outline(group(attrs, els))).join("");
    })
    .join("");
  const boxes = frames.map((f) => boxOf(f.layers));
  const bx0 = Math.min(...boxes.map((b) => b.x)), by0 = Math.min(...boxes.map((b) => b.y));
  // extentOf reads straight geometry: the dimension figures stand a little outside it
  const FIG = 330;
  const storyBox = { x: bx0 - FIG, y: by0, w: Math.max(...boxes.map((b) => b.x + b.w)) - bx0 + FIG, h: Math.max(...boxes.map((b) => b.y + b.h)) - by0 + FIG };
  // the dimension that follows the number, marked while it changes
  const dimMarks = frames
    .filter((f) => !f.door)
    .map((f, n, list) => {
      const el = f.layers[layerIds.indexOf("A-ANNO-DIMS")].elements.find((e) => e.startsWith("<text") && e.includes(`>${f.value}<`));
      if (!el) throw new Error(`archlang card: the plan at ${f.value} does not print that dimension`);
      const [x, y, fs] = ["x", "y", "font-size"].map((k) => Number(el.match(new RegExp(` ${k}="([^"]+)"`))[1]));
      const from = n ? f.wins[0][0] : CS + 0.1;
      const to = n === list.length - 1 ? CE - 0.05 : f.wins[0][1];
      return `<rect ${shown([[from, to, n ? CUT : 0.2, n === list.length - 1 ? 0.2 : CUT]])} x="${Math.round(x - fs * 1.4)}" y="${Math.round(y - fs * 0.7)}" width="${Math.round(fs * 2.8)}" height="${Math.round(fs * 1.4)}" fill="${PLUM}" fill-opacity=".24"/>`;
    })
    .join("");
  // the room the finding names, by its span in the source, and the door that puts it right
  const flaggedId = (draft.source.slice(finding.span.start, finding.span.end).match(/\bid=(\w+)/) || [])[1];
  const flagged = describe(draft.source).rooms.find((r) => r.id === flaggedId);
  if (!flagged) throw new Error(`archlang card: the ${finding.code} finding no longer points at a room`);
  const doorLayer = layerIds.indexOf("A-DOOR");
  const doorBox = extentOf([{ body: final.layers[doorLayer].elements.filter((el) => !draft.layers[doorLayer].elements.includes(el)).join("") }]);
  sheets.push(
    sheetGroup(shown([[0, FE + 0.05]].concat([SC.close])), storyBox, (k) =>
      dimMarks +
      storyBody +
      `<rect ${span(PS + 0.2, FIX_AT, 0.25, 0.2)} x="${flagged.bbox.x}" y="${flagged.bbox.y}" width="${flagged.bbox.w}" height="${flagged.bbox.h}" fill="#f0c000" fill-opacity=".28" stroke="${WARN}" stroke-width="${Math.round(3 / k)}" stroke-dasharray="${Math.round(9 / k)} ${Math.round(5 / k)}"/>` +
      `<rect ${span(FIX_AT, FE - 0.3, 0.1, 0.25)} x="${doorBox.x - 90}" y="${doorBox.y - 90}" width="${doorBox.w + 180}" height="${doorBox.h + 180}" rx="60" fill="${PLUM}" fill-opacity=".16" stroke="${PLUM}" stroke-width="${Math.round(2 / k)}"/>`,
    ),
  );

  // ── the foot: the plan's facts, then ArchLang's own message, then its verdict ──
  const factWins = new Map();
  for (const f of frames.slice(0, -1)) {
    const [[a, b]] = f.wins;
    const win = [a === WS ? DRAW_AT + 1.2 : a, Math.min(b, PS + 0.2), a === WS ? 0.2 : CUT, b > PS ? 0.2 : CUT];
    factWins.set(f.facts, [...(factWins.get(f.facts) ?? []), win]);
  }
  for (const [text, wins] of factWins) foots.push(`<g ${shown(wins)}>${footText(text)}</g>`);
  foots.push(
    `<g ${span(PS + 0.2, FIX_AT, 0.25, 0.1)}>` +
      `<rect x="${SHEET.x}" y="${footY + 1}" width="${SHEET.w}" height="${SHEET.foot - 1}" fill="#f6ecc4"/><rect x="${SHEET.x}" y="${footY + 1}" width="6" height="${SHEET.foot - 1}" fill="${WARN}"/>` +
      footText(finding.message, SHEET_T.ink, { font: "displayMid", size: TEXT }) +
      "</g>",
  );
  foots.push(`<g ${span(FIX_AT + 0.1, FE - 0.25, 0.2, 0.2)}>${footText(`✓ ${COPY.clear}`, OK)}</g>`);

  // ══ The studio of the later scenes, without its labels and dimensions ══════
  const planSrc = readFileSync(at(ARCHLANG_INPUTS.plan), "utf8");
  const studio = kept(compiled(planSrc, `${PAIR}.arch`), "s0", false);
  defs.push(studio.defs);
  const studioFacts = describe(planSrc);
  const rooms = studioFacts.rooms;
  const studioBox = boxOf(studio.layers);
  // one copy of the walls and fixtures for the plan, the overlays and the detail
  defs.push(`<g id="studio">${studio.layers.map((l) => outline(group("", l.elements))).join("")}</g>`);

  // The package draws both sheets on the studio's existing model coordinates.
  // Drop its off-plan legend and schedule before compiling. Keep the service pens,
  // dashed links and fixture positions, including in the enlarged detail at left.
  const mepPackage = JSON.parse(readFileSync(at(ARCHLANG_INPUTS.mepPackage), "utf8"));
  if (mepPackage.name !== "archlang-mep" || mepPackage.version !== MEP_VERSION)
    throw new Error(`archlang card: the services sheets require archlang-mep ${MEP_VERSION}`);
  const { designServices, buildSheets } = await import(pathToFileURL(at(ARCHLANG_INPUTS.mep)));
  const design = designServices(planSrc);
  for (const name of ["electrical", "plumbing"]) design[name] = design[name].filter((s) => !s.startsWith("mepnote "));
  const services = buildSheets(planSrc, design);
  const [mepStart, mepEnd] = SC.mep;
  const half = (mepStart + mepEnd) / 2;
  panes.push(header(`${mepPackage.name} on ${PAIR}.arch`, shown([SC.mep])));
  sheets.push(sheetGroup(shown([SC.mep]), studioBox, () => '<use href="#studio" opacity=".38"/>'));
  const underlay = '<use href="#studio" opacity=".38"/>';
  // Two windows onto the same vectors, each the pane's shape and the plan's full width: the
  // top of the room the kitchen sink stands in (lights and switching), then the band through
  // the middle of the room the WC stands in (water and drainage). The rooms are describe()'s.
  const DETAIL = { x: E.x + 14, y: bodyY + 8, w: E.w - 28, h: 136 };
  const roomOf = (category) => {
    const id = studioFacts.furniture.find((f) => f.category === category)?.room;
    const rm = rooms.find((x) => x.id === id);
    if (!rm) throw new Error(`archlang card: ${PAIR}.arch has no room with a ${category} for the services detail`);
    return rm.bbox;
  };
  const x0 = Math.min(...rooms.map((rm) => rm.bbox.x)) - 350;
  const winW = Math.max(...rooms.map((rm) => rm.bbox.x + rm.bbox.w)) + 350 - x0;
  const winH = Math.round((winW * DETAIL.h) / DETAIL.w);
  const kitchen = roomOf("kitchen_sink");
  const bath = roomOf("wc");
  const windows = {
    electrical: `${x0} ${kitchen.y - 250} ${winW} ${winH}`,
    plumbing: `${x0} ${Math.round(bath.y + bath.h / 2 - winH / 2)} ${winW} ${winH}`,
  };
  for (const { name, result } of services) {
    const electrical = name === "electrical";
    const win = electrical ? [mepStart, half] : [half, mepEnd];
    const layers = splitLayers(result.svg, name).layers.filter((l) => /^(E-|M-|P-)/.test(l.id));
    if (!layers.length) throw new Error(`archlang card: empty ${name} overlay`);
    // its tags and pipe notes would be set at 3 to 8 px here, so only the symbols and runs are drawn
    const ink = layers.map((l) => group("", l.elements.filter((el) => !el.startsWith("<text")).map(coarse))).join("");
    const draw = rule(`0%,${p(win[0] + 0.2)}{clip-path:inset(0 100% 0 0) fill-box}${p(win[0] + 1.45)},100%{clip-path:inset(0) fill-box}`);
    defs.push(`<g id="${name}"><g class="${draw}">${ink}</g></g>`);
    const overlay = `<use href="#${name}"/>`;
    sheets.push(sheetGroup(shown([win]), studioBox, () => overlay));
    if (!windows[name]) throw new Error(`archlang card: archlang-mep drew a ${name} sheet the card has no window for`);
    panes.push(`<g ${shown([win])}>` +
      `<svg x="${DETAIL.x}" y="${DETAIL.y}" width="${DETAIL.w}" height="${DETAIL.h}" viewBox="${windows[name]}" overflow="hidden">${underlay}${overlay}</svg></g>`);
  }
  // Under both sheets, who made them and what they are not: ArchLang's own note on every entry of
  // its community list (site-shared/community.json), in full sentences beside the drawing.
  const community = JSON.parse(readFileSync(at(ARCHLANG_INPUTS.community), "utf8"));
  const mepEntry = community.community?.find((c) => c.name === mepPackage.name);
  const note = community.entryNote ?? "";
  if (!mepEntry?.author || !/^An independent project by another person\./.test(note) || !/ArchLang's maintainers have not reviewed it/.test(note) || !/it is not a compliance check/.test(note))
    throw new Error("archlang card: community.json no longer names archlang-mep's author, or no longer says it is independent, not reviewed and not a compliance check");
  const says = [`An independent community package by ${mepEntry.author}. ArchLang's maintainers`, "have not reviewed it, and it is not a compliance check."];
  if (says.some((l) => glyphs.measure(l, { font: "displayReg", size: 17 }) > E.w - 28)) throw new Error("archlang card: the community package's note no longer fits the pane");
  panes.push(`<g ${shown([SC.mep])}>${says.map((l, n) => glyphs.text(l, { font: "displayReg", size: 17, x: E.x + 14, y: E.y + E.h - 34 + n * 22, fill: SHEET_T.ink })).join("")}</g>`);
  for (const [n, { name }] of services.entries())
    foots.push(`<g ${shown([n ? [half, mepEnd] : [mepStart, half]])}>${footText(`${name} sheet, preliminary`, SHEET_T.muted)}</g>`);

  // ══ 6 · model: the same plan in archlang-3d's own viewer, and its GLB ═══════
  const [MS, ME] = SC.model;
  const manifest = JSON.parse(readFileSync(path.join(FRAMES_DIR, "manifest.json"), "utf8"));
  const pkg3d = JSON.parse(readFileSync(at(ARCHLANG_INPUTS.pkg3d), "utf8")).version;
  if (manifest.planSha !== sha(planSrc) || manifest.archlang3d !== pkg3d)
    throw new Error("archlang card: the 3D frames were rendered from another studio.arch or archlang-3d; run node scripts/cards/archlang-3d-frames.mjs");
  // Eight evenly spaced rise poses leave room for the services vectors.
  // Retain both endpoints and every frame of the turn.
  const allRise = manifest.frames.filter((f) => f.pass === "rise");
  const riseCount = Math.min(8, allRise.length);
  const rise = Array.from({ length: riseCount }, (_, i) => allRise[Math.round(i * (allRise.length - 1) / Math.max(1, riseCount - 1))]);
  const turn = manifest.frames.filter((f) => f.pass === "turn");
  const near = (a, b) => ["x", "y", "w", "h"].every((k) => Math.abs(a[k] - b[k]) <= 3);
  if (!rise.length || turn.length < 3 || !near(turn[0].box, turn[turn.length - 1].box))
    throw new Error("archlang card: the 3D turn no longer closes its circle");
  const frames3d = [...rise, ...turn];
  // When each rise frame starts to dissolve in, and when the turn cuts to each of its
  // frames: from rest and back to rest (half linear, half smoothstep) by the end of the scene.
  const ease = (u) => 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  const steps = turn.length - 1;
  const TURN_TO = ME - 0.5;
  const riseAt = rise.map((_, i) => MS + (i * (RISEN - MS)) / rise.length);
  const turnAt = turn.map((_, i) => (i ? TURN_FROM + ease((i - 1) / (steps - 1)) * (TURN_TO - TURN_FROM) : RISEN));
  const mid = (b) => [b.x + b.w / 2, b.y + b.h / 2];
  const [hx, hy] = mid(turn[0].box);
  // the rise's last frame and the turn's first are one view a zoom step apart
  const zoom = turn[0].box.w / rise[rise.length - 1].box.w;
  const [rx, ry] = mid(rise[rise.length - 1].box);
  // the frames are VIEW.w wide, at 1×, on their own ground
  // the 3D view takes the right of the sheet; its plan stands on the left (PLANBOX)
  const X3 = 1300 - VIEW.w - 4;
  const at3d = (f) => {
    const s = f.pass === "rise" ? zoom : 1;
    const [ax, ay] = f.pass === "rise" ? [rx, ry] : mid(f.box);
    // frame pixels → card: the anchor lands where turn-00's building centre is
    const x = X3 + (hx - ax * s) / VIEW.scale;
    const y = (hy - ay * s) / VIEW.scale;
    return { x, y, w: (VIEW.w * s), h: (VIEW.h * s) };
  };
  const image = (f, g, attrs = "") =>
    `<image${attrs} mask="url(#soft3d)" x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}" width="${g.w.toFixed(1)}" height="${g.h.toFixed(1)}" preserveAspectRatio="none" href="data:image/webp;base64,${readFileSync(path.join(FRAMES_DIR, f.file)).toString("base64")}"/>`;
  // The rise keeps one camera, so its frames dissolve one into the next; each is dropped
  // once the next covers it, the last as the turn's first frame (the same view) cuts in.
  const riseSvg = rise
    .map((f, i) => {
      const a = riseAt[i];
      const next = riseAt[i + 1] ?? RISEN;
      const fade = Math.min(0.28, (next - a) * 0.85);
      const drop = i === rise.length - 1 ? next + 0.05 : next + fade + 0.02;
      return image(f, at3d(f), ` class="${rule(`0%,${p(a)}{opacity:0}${p(a + fade)},${p(drop - 0.01)}{opacity:1}${p(drop)},100%{opacity:0}`)}" opacity="0"`);
    })
    .join("");
  // The turn is a filmstrip: every frame in one column, PITCH apart so no neighbour shows
  // through the sheet, the column cut from frame to frame (no dissolve, so no double image).
  const PITCH = VIEW.h + 80;
  const lift = (i) => `transform:translateY(${-i * PITCH}px)`;
  const stripBody =
    turnAt.map((t, i) => `${i ? p(t) : "0%"}{${lift(i)};animation-timing-function:step-end}`).join("") + `100%{${lift(steps)}}`;
  const turnSvg =
    `<g ${shown([[RISEN, ME, CUT, CUT]])}><g class="${rule(stripBody, `${lift(steps)};`)}">` +
    turn.map((f, i) => {
      const g = at3d(f);
      return image(f, { ...g, y: g.y + i * PITCH });
    }).join("") +
    "</g></g>";
  // Over the stepped turn, one continuous eased move, as the feed's swipes run over the
  // footage on the GAVIGO card: the camera closes in on the building while it turns.
  const PUSH = 1.06;
  const [ox, oy] = [X3 + hx / VIEW.scale, hy / VIEW.scale];
  const push = rule(
    `0%,${p(TURN_FROM - 0.2)}{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.4,1)}${p(TURN_TO + 0.3)},100%{transform:scale(${PUSH})}`,
    `transform-box:view-box;transform-origin:${ox.toFixed(1)}px ${oy.toFixed(1)}px;transform:scale(${PUSH});`,
  );
  const images = [`<g class="${push}">${riseSvg}${turnSvg}</g>`];
  // A frame's edges fade into the paper, so a shifted or scaled frame never shows its border.
  const EDGE = 0.07;
  defs.push(
    `<linearGradient id="soft3dx"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${EDGE}" stop-color="#fff"/><stop offset="${1 - EDGE}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
    `<linearGradient id="soft3dy" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${EDGE * 1.4}" stop-color="#fff"/><stop offset="${1 - EDGE * 1.4}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
    `<mask id="soft3dv" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#soft3dy)"/></mask>`,
    `<mask id="soft3d" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#soft3dx)" mask="url(#soft3dv)"/></mask>`,
  );
  // The playground's Plan | 3D switch over the stage (chrome.css .stage-switch), pressed to 3D.
  const SW_FONT = { font: "displayMid", size: TEXT, tracking: 0.07 };
  const btnW = COPY.views.map((v) => Math.max(60, Math.ceil(glyphs.measure(v.toUpperCase(), SW_FONT)) + 26));
  const SW = { x: SHEET.x + 12, y: 12, pad: 3, gap: 2, h: 34 };
  const swW = SW.pad * 2 + btnW.reduce((a, w) => a + w, 0) + SW.gap;
  const PRESS = MS + 0.3;
  let bx = SW.x + SW.pad;
  const switchSvg =
    `<rect x="${SW.x}" y="${SW.y + 1}" width="${swW}" height="${SW.h + SW.pad * 2}" rx="3" fill="#1c2430" fill-opacity=".06"/>` +
    `<rect x="${SW.x + 0.5}" y="${SW.y + 0.5}" width="${swW - 1}" height="${SW.h + SW.pad * 2 - 1}" rx="3" fill="${SHEET_T.panel}" fill-opacity=".92" stroke="${SHEET_T.hairline}"/>` +
    COPY.views
      .map((v, n) => {
        const w = btnW[n];
        const tx = bx + (w - glyphs.measure(v.toUpperCase(), SW_FONT)) / 2;
        const ty = SW.y + SW.pad + 23;
        const pressed = n === 0 ? shown([[MS, PRESS + 0.15]], 0.15) : shown([[PRESS, ME]], 0.15);
        const out =
          glyphs.text(v.toUpperCase(), { ...SW_FONT, x: tx, y: ty, fill: SHEET_T.ink }) +
          `<g ${pressed}><rect x="${bx}" y="${SW.y + SW.pad}" width="${w}" height="${SW.h}" rx="2" fill="${SHEET_T.ink}"/>` +
          glyphs.text(v.toUpperCase(), { ...SW_FONT, x: tx, y: ty, fill: "#f5f2ea" }) +
          "</g>";
        bx += w + SW.gap;
        return out;
      })
      .join("");
  // The 3D view is shown only beside its plan and the package's two lines, in this one scene.
  const PLANBOX = { x: SHEET.x + 16, y: 66, w: 168, h: footY - 66 - 14 };
  const pk = Math.min(PLANBOX.w / studioBox.w, PLANBOX.h / studioBox.h);
  const planInset = `<g transform="translate(${(PLANBOX.x + (PLANBOX.w - studioBox.w * pk) / 2 - studioBox.x * pk).toFixed(1)} ${(PLANBOX.y + (PLANBOX.h - studioBox.h * pk) / 2 - studioBox.y * pk).toFixed(1)}) scale(${pk.toFixed(5)})"><use href="#studio"/></g>`;
  sheets.push(
    `<g ${shown([SC.model])} clip-path="url(#sheet)"><rect x="${SHEET.x}" y="0" width="${SHEET.w}" height="${footY}" fill="${frames3d[0].box.ground}"/>${images.join("")}${planInset}${switchSvg}</g>`,
  );
  // The package's two lines for a surface that shows its preview (PREVIEW_LABEL, then
  // PREVIEW_LIMITS; ArchLang's .claude/rules/archlang-3d.md), read from the built package and
  // set once, in the pane. The foot keeps the plan's facts.
  const { PREVIEW_LABEL, PREVIEW_LIMITS } = await import(pathToFileURL(at(ARCHLANG_INPUTS.preview3d)).href);
  if (typeof PREVIEW_LABEL !== "string" || !PREVIEW_LABEL) throw new Error("archlang card: archlang-3d no longer exports PREVIEW_LABEL");
  if (typeof PREVIEW_LIMITS !== "string" || !PREVIEW_LIMITS) throw new Error("archlang card: archlang-3d no longer exports PREVIEW_LIMITS");
  foots.push(`<g ${shown([SC.model])}>${footText(factsLine(studioFacts.totals))}</g>`);
  // The still frame signs the sheet as the old identity panel did: the tagline and the licence (RM-D319).
  foots.push(`<g ${shown([SC.open, SC.close])}>${footText(`${COPY.identity}  ·  ${COPY.licence}`, SHEET_T.muted)}</g>`);

  // The sentence is true of this build: the package's CLI writes the GLB of the same file,
  // and the checks the sentence names (every element from the plan, every solid closed) pass.
  const glbName = `${PAIR}.glb`;
  const cliArgs = [at(ARCHLANG_INPUTS.cli3d), "build", at(ARCHLANG_INPUTS.plan), "-o", glbName];
  const report = JSON.parse(execFileSync(process.execPath, [...cliArgs, "--json"], { cwd: tmpdir(), encoding: "utf8" }));
  const results = report.verify?.results ?? [];
  if (!report.ok || report.verify.failed !== 0 || results.some((r) => !r.ok) || !SENTENCE_CHECKS.every((id) => results.some((r) => r.id === id && r.ok)))
    throw new Error(`archlang card: archlang3d build no longer passes the checks the pane's sentence states: ${JSON.stringify(report.verify)}`);
  const SAY = { font: "displayReg", size: TEXT };
  const sayLines = wrap(PREVIEW_LABEL, E.w - 28, SAY);
  const limitLines = wrap(PREVIEW_LIMITS, E.w - 28, SAY);
  const SAY_LH = 20;
  const sayY = (n) => bodyY + 23 + n * SAY_LH;
  const limitY = (n) => sayY(sayLines.length) + 8 + n * SAY_LH;
  if (limitY(limitLines.length - 1) > E.y + E.h - 8) throw new Error(`archlang card: the 3D preview's two lines no longer fit the pane (${sayLines.length} + ${limitLines.length})`);
  panes.push(header(`${PAIR}.arch`, shown([SC.model])));
  panes.push(
    `<g ${shown([SC.model])}>` +
      sayLines.map((l, n) => glyphs.text(l, { ...SAY, x: E.x + 14, y: sayY(n), fill: SHEET_T.ink })).join("") +
      limitLines.map((l, n) => glyphs.text(l, { ...SAY, x: E.x + 14, y: limitY(n), fill: SRC.muted })).join("") +
      "</g>",
  );

  // which scene is up: a row of ticks in the pane's header
  const tickX = (i) => E.x + E.w - 16 - (ORDER.length - 1 - i) * 14;
  const tickY = E.y + E.head / 2 - 2;
  const SCENES = ORDER.slice(1); // the opening frame is the closing one: the last tick stands for both
  const ticks =
    SCENES.map((_, i) => `<rect x="${tickX(i)}" y="${tickY}" width="10" height="4" fill="${SRC.rule}" opacity=".35"/>`).join("") +
    SCENES.map((s, i) => `<rect ${shown(s === "close" ? [SC.open, SC.close] : [SC[s]], 0.15)} x="${tickX(i)}" y="${tickY}" width="10" height="4" fill="${PLUM}"/>`).join("");

  // the fine drafting grid of the sheet world
  let grid = "";
  for (let x = SHEET.x + 24; x < 1300; x += 24) grid += `M${x} 0V${footY}`;
  for (let y = 24; y < footY; y += 24) grid += `M${SHEET.x} ${y}H1300`;

  // ── Identity: the wordmark, small, in the sheet's foot (a drawing signs its corner) ──
  // The wordmark is the brand lockup, recoloured only (the mark's geometry law).
  const lockup = readFileSync(`${root}/public/brands/archlang-wordmark-black.svg`, "utf8");
  const inner = lockup.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];
  const markEnd = inner.indexOf("</g></g>") + 8;
  if (markEnd < 8) throw new Error("archlang card: the wordmark lockup changed shape");
  const mark = inner.slice(0, markEnd).replace('fill="#111111"', `fill="${PLUM_LIGHT_SURFACE}"`);
  const word = inner.slice(markEnd).replace(/#111111/g, SHEET_T.ink);
  const [, , lockW, lockH] = lockup.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
  // at a tenth of the lockup; its box is empty right of the last letter, and the word's edge is set at the margin
  const WM = { k: 0.1, w: lockW * 0.1 - 35, h: lockH * 0.1 };
  if (FOOT.x + footWidth > 1300 - 14 - WM.w - 12) throw new Error("archlang card: a foot line runs into the wordmark");
  const identity = `<g transform="translate(${1300 - 14 - WM.w} ${(footY + (SHEET.foot - WM.h) / 2).toFixed(1)}) scale(${WM.k})">${mark}${word}</g>`;

  const body =
    `<rect width="${SEAM}" height="360" fill="${SRC.bg}"/>` +
    `<rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" rx="4" fill="${SRC.surface}" stroke="${SRC.border}"/>` +
    `<path d="M${E.x} ${E.y + E.head}h${E.w}" stroke="${SRC.border}"/>` +
    ticks +
    lines.join("") +
    panes.join("") +
    `<rect x="${SHEET.x}" y="0" width="${SHEET.w}" height="360" fill="${SHEET_T.panel}"/>` +
    `<rect x="${SHEET.x}" y="0" width="${SHEET.w}" height="${footY}" fill="${SHEET_T.paper}"/><path d="${grid}" stroke="${SHEET_T.grid}" fill="none"/>` +
    sheets.join("") +
    `<path d="M${SHEET.x} ${footY + 0.5}h${SHEET.w}" stroke="${SHEET_T.hairline}"/>` +
    foots.join("") +
    identity +
    // the compile seam: a solid plum rule, never a glow
    `<rect x="${SEAM - 1}" width="2" height="360" fill="${PLUM}"/>`;

  const css = `[class]{animation:${T}s linear infinite}` + [...rules.values()].map((x) => `@keyframes ${x.name}{${x.frames}}.${x.name}{${x.base}animation-name:${x.name}}`).join("");

  const svg = card({
    title:
      `${headline} A short text file for a two-room flat becomes a floor plan with its dimensions. One number changes and the plan redraws. ` +
      "ArchLang points out that the bedroom has no door, the missing line is added, and no problem is left. " +
      `Then electrical and plumbing sheets for a studio, drawn by archlang-mep, an independent community package by ${mepEntry.author} (MIT): ArchLang's maintainers have not reviewed it, and it is not a compliance check. ` +
      "Last, the studio's 3D preview turns beside its plan.",
    css,
    defs: `${relativeGlyphs(glyphs.defs())}${[...alias.values()].map((a) => `<use id="${a.id}" href="#${a.glyph}" transform="scale(${COL} ${-COL})"/>`).join("")}${defs.join("")}`,
    body,
    radius: 10,
  });
  if (Buffer.byteLength(svg) > 619 * 1024) throw new Error("archlang card exceeds the verified 619 KiB ceiling");
  return {
    svg,
    facts: { story: `${STORY.file}: ${frames.map((f) => `${f.value}${f.door ? " + door" : ""}`).join(", ")}`, finding: finding.message, frames3d: `${rise.length} rise + ${turn.length} turn (archlang-3d ${pkg3d})`, scenes: ORDER.map((s) => `${s} ${SC[s][0]}–${SC[s][1]}s`).join(", "), loop: `${T}s` },
  };
}
