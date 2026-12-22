// Assert the YouTube banner keeps every visible element inside the
// all-device safe area. YouTube crops one uploaded banner differently per
// surface (TV / desktop / tablet / mobile); the only region every crop has
// in common is the mobile/all-device safe area — 773×211.5 CSS px of the
// full 1280×720 surface. Anything outside that rect is cropped away on some
// device, so this check gates every edit to banner.html before re-render.
//
// Usage:  node scripts/check-youtube-banner-safe.mjs
//         → exits 0 if all five elements sit inside the safe area AND the
//           text→composition gutter stays above 60px; exits 1 otherwise.
//
// Tooling: playwright-core from this repo's devDependencies, with the Chromium
// that scripts/lib/chromium.mjs picks (works on Windows, macOS and Linux).

import { createRequire } from "node:module";
import { chromium, chromeExecutable } from "./lib/chromium.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

const repoRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const dir = path.join(repoRoot, "youtube", "banner");

// Browser: scripts/lib/chromium.mjs (CHROME_PATH, else the newest cached chromium-* build, else Playwright's own).
const fs = require("node:fs");
const CHROME = chromeExecutable();
const browser = await chromium.launch({ executablePath: CHROME });
const context = await browser.newContext({ deviceScaleFactor: 2 });
const page = await context.newPage();

const abs = path.join(dir, "banner.html");
const url = "file:///" + abs.replace(/\\/g, "/");
await page.goto(url, { waitUntil: "networkidle" });
// Wait for web fonts (Geist / Geist Mono) to load before measuring.
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(350);

// Safe-area edges in CSS px (see youtube/README.md "YouTube crop zones").
const SAFE = { l: 253.5, t: 254.25, r: 1026.5, b: 465.75 };
const GUTTER_MIN = 60;

const report = await page.evaluate(
  (S) =>
    [".eyebrow", ".name", ".tagline", ".ember", ".ember .mark-svg"].map(
      (sel) => {
        const b = document.querySelector(sel).getBoundingClientRect();
        return {
          sel,
          l: +b.left.toFixed(2),
          t: +b.top.toFixed(2),
          r: +b.right.toFixed(2),
          b: +b.bottom.toFixed(2),
          ok: b.left >= S.l && b.top >= S.t && b.right <= S.r && b.bottom <= S.b,
        };
      },
    ),
  SAFE,
);

console.table(report);

const gutter = await page.evaluate(() => {
  const widths = [".eyebrow", ".tagline", ".name"].map(
    (sel) => document.querySelector(sel).getBoundingClientRect().right,
  );
  const widest = Math.max(...widths);
  const orangeLeft = document
    .querySelector(".ember")
    .getBoundingClientRect().left;
  return {
    widest: +widest.toFixed(2),
    orangeLeft: +orangeLeft.toFixed(2),
    gutter: +(orangeLeft - widest).toFixed(2),
  };
});
console.log("Gutter:", gutter);

await context.close();
await browser.close();

const allSafe = report.every((row) => row.ok);
const gutterOk = gutter.gutter > GUTTER_MIN;

if (allSafe && gutterOk) {
  console.log(
    `\nPASS — all five elements inside the safe area, gutter ${gutter.gutter}px > ${GUTTER_MIN}px.`,
  );
} else {
  if (!allSafe) {
    console.log(
      "\nFAIL — one or more elements fall outside the safe area (see `ok` column above).",
    );
  }
  if (!gutterOk) {
    console.log(
      `\nFAIL — text→composition gutter ${gutter.gutter}px is at or below the ${GUTTER_MIN}px minimum.`,
    );
  }
  process.exitCode = 1;
}
