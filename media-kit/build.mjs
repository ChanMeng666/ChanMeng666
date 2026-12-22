#!/usr/bin/env node
// Rebuild Chan Meng's Speaker & Media Kit PDF. Runs on Windows, macOS and Linux;
// needs `typst` on PATH, or TYPST=<path> (scripts/cloud-setup.sh --typst).
//
// Usage (from anywhere):
//   node media-kit/build.mjs        (or: npm run build:media-kit)
//
// Inputs:
//   - media-kit/chan-meng-media-kit.typ  (Typst source — all 5 landscape pages)
//   - media-kit/theme.typ, components.typ (brand-locked to ../cv via brand.yaml)
//   - data/profile/*.yaml (source of truth for every fact on the page)
//   - public/photos/*, public/brands/*, public/brand/* (imagery)
//
// Output (written to public/ so it ships with the repo and resolves from a
// stable URL):
//   - public/chan-meng-media-kit.pdf
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TYPST = process.env.TYPST || "typst";
const SRC = "media-kit/chan-meng-media-kit.typ";
const OUT = "public/chan-meng-media-kit.pdf";

console.log(`→ Compiling ${SRC} → ${OUT}`);
// --root . lets the doc reference /public/... absolute asset paths.
// --font-path cv/fonts vendors the OFL brand fonts (Geist, Geist Mono; brand v3
// Atelier); media-kit/fonts vendors Font Awesome 6 Free Solid for the icons.
const since = Date.now();
const r = spawnSync(TYPST, ["compile", "--root", ".", "--font-path", "cv/fonts", "--font-path", "media-kit/fonts", SRC, OUT], { cwd: repoRoot, stdio: "inherit" });
if (r.error) throw new Error(`could not start ${TYPST} (${r.error.code ?? r.error.message}). Install typst or set TYPST=<path>; scripts/cloud-setup.sh --typst installs it on Linux.`);
if (r.status !== 0) throw new Error(`typst compile failed (exit ${r.status}), so ${OUT} was NOT regenerated.`);
const st = fs.statSync(path.join(repoRoot, OUT));
if (!st.size || st.mtimeMs + 2000 < since) throw new Error(`typst left an empty or stale ${OUT}.`);
console.log(`\n✓ Build complete\n   ${OUT}   ${st.size.toLocaleString("en-US")} bytes`);
