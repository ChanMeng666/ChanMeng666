// The v2 ordered dither (Bayer 8×8) as a static SVG texture, for banners and
// cards that are HTML pages rather than readme-art drawings
// (data/brand.yaml › signatures.closingReveal: "the v2 ordered dither").
//
// Square pixels, thick at the edges of the box and thinning toward its centre,
// so whatever sits in the middle (the mark, a glyph) stays clear. The X header,
// the YouTube banner, the LinkedIn cover and the LinkedIn featured cards embed
// its output as a CSS background data URI (2026-12-02).
//
// Usage:
//   node scripts/dither-svg.mjs <width> <height> <cell> [color] [alpha] [quiet]
//     → prints a `data:image/svg+xml,…` URI for `background:url("…")`
//   width/height  the box in CSS px          cell   pixel pitch in px (pixel = 70% of it)
//   color         default #FC5000            alpha  default 0.24
//   quiet         radial distance (0…1) kept clear in the middle, default 0.5
//
// Values in use: oxblood mark cards 300×300 cell 12 (X header, LinkedIn cover),
// 160×160 cell 8 (YouTube); featured cards 420×564 cell 14 (orange on oxblood,
// paper at 0.12 on ink, chartreuse at 0.22 on moss); the LinkedIn moss card
// 140×300 cell 12 chartreuse 0.32 quiet 0.2.
//
// The README's animated dither is a different tool: scripts/readme-art/kit.mjs
// › ditherField (banded, it rises and falls). This one is still.

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

export function ditherSvg({ width, height, cell, color = "#FC5000", alpha = 0.24, quiet = 0.5 }) {
  const px = cell * 0.7;
  const off = (cell - px) / 2;
  const cols = Math.floor(width / cell);
  const rows = Math.floor(height / cell);
  const d = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const r = Math.hypot((x + 0.5 - cols / 2) / (cols / 2), (y + 0.5 - rows / 2) / (rows / 2));
      if (r - quiet > (BAYER[y % 8][x % 8] + 0.5) / 64) {
        d.push(`M${(x * cell + off).toFixed(1)} ${(y * cell + off).toFixed(1)}h${px.toFixed(1)}v${px.toFixed(1)}h-${px.toFixed(1)}z`);
      }
    }
  }
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'><path fill='${color}' fill-opacity='${alpha}' d='${d.join("")}'/></svg>`;
}

export function ditherUri(opts) {
  return "data:image/svg+xml," + encodeURIComponent(ditherSvg(opts)).replace(/%20/g, " ").replace(/%27/g, "'").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/");
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("dither-svg.mjs")) {
  const [w, h, cell, color, alpha, quiet] = process.argv.slice(2);
  if (!w || !h || !cell) {
    console.error("usage: node scripts/dither-svg.mjs <width> <height> <cell> [color] [alpha] [quiet]");
    process.exit(1);
  }
  console.log(ditherUri({ width: +w, height: +h, cell: +cell, color: color || undefined, alpha: alpha ? +alpha : undefined, quiet: quiet ? +quiet : undefined }));
}
