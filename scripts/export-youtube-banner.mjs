// Render the YouTube channel banner to PNG. The source HTML carries a
// `data-out` attribute naming its output file; this script screenshots that
// element at 2× so text stays crisp when YouTube scales the 1280×720 surface.
//
// Usage:  node scripts/export-youtube-banner.mjs
//         → writes youtube/banner/youtube-banner.png (2× = 2560×1440 from a
//           1280×720 CSS surface — YouTube's recommended upload size)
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

const SOURCES = ["banner.html"];

// Browser: scripts/lib/chromium.mjs (CHROME_PATH, else the newest cached chromium-* build, else Playwright's own).
const fs = require("node:fs");
const CHROME = chromeExecutable();
const browser = await chromium.launch({ executablePath: CHROME });
const context = await browser.newContext({ deviceScaleFactor: 2 });
const page = await context.newPage();

let total = 0;
for (const file of SOURCES) {
  const abs = path.join(dir, file);
  const url = "file:///" + abs.replace(/\\/g, "/");
  await page.goto(url, { waitUntil: "networkidle" });
  // Wait for web fonts (Geist / Geist Mono) to load before capture.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);

  const cards = await page.$$("[data-out]");
  for (const card of cards) {
    const out = await card.getAttribute("data-out");
    await card.screenshot({ path: path.join(dir, out) });
    console.log("  ✓", out);
    total += 1;
  }
}

await context.close();
await browser.close();
console.log(`\nExported ${total} image(s) to youtube/banner/`);
