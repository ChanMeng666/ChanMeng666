#!/usr/bin/env node
// Rebuild Chan Meng's CV PDFs + GEO sibling artifacts. Runs on Windows, macOS
// and Linux (a cloud session); needs `typst` on PATH, or TYPST=<path>
// (scripts/cloud-setup.sh --typst installs the Linux binary).
//
// Usage (from anywhere):
//   node cv/build.mjs        (or: npm run build:cv)
//
// Inputs:
//   - cv/*.typ, cv/variants/*.typ (Typst sources)
//   - data/profile/*.yaml (source of truth for JSON-LD + llms.txt)
//
// Outputs. Most land in public/ so they ship with the GitHub repo and the
// README "Resume" pill keeps resolving to the same URL:
//   - public/chan-meng-cv.pdf          (canonical 2-page CV — README/site link here)
//   - public/chan-meng-cv-extended.pdf (multi-page, single-column, AI-native companion)
//   - public/cv.jsonld                 (schema.org Person + WorkExperience JSON-LD)
//   - public/cv-llms.txt               (agent-readable plain-text summary)
//
// Three outputs deliberately do NOT go to public/ — they are tracked for
// archival but must never be web-served or crawled as a competing "current CV":
//   - cv/exports/chan-meng-cv-ats.pdf  (THE PRIMARY UPLOAD ARTIFACT — Typst)
//   - cv/exports/chan-meng-cv-ats.docx (same resume as Word; fallback for
//                                       portals that refuse the PDF)
//   - cv/exports/chan-meng-cv-ats.txt  ("paste your resume" fields)
// All three are the same content: the .docx and .txt are PARSED out of
// cv/chan-meng-cv-ats.typ, so there is no second copy of the resume text.
// Plus every role variant in cv/variants/ → cv/variants/exports/.
//
// Every step is checked: a failed `typst compile` leaves the PREVIOUS PDF in
// place, and a generator that dies can leave an empty or stale file, so each
// output must exist, be non-trivial and be newer than the start of its step.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TYPST = process.env.TYPST || "typst";
const isWin = process.platform === "win32";

function run(cmd, args, step) {
  const r = spawnSync(cmd, args, { cwd: repoRoot, stdio: "inherit", shell: isWin && cmd === "npm" });
  if (r.error) throw new Error(`${step}: could not start ${cmd} (${r.error.code ?? r.error.message})${cmd === TYPST ? ". Install typst or set TYPST=<path>; scripts/cloud-setup.sh --typst installs it on Linux." : ""}`);
  if (r.status !== 0) throw new Error(`${step} failed (exit ${r.status}), so its output was NOT regenerated.`);
}

function assertWritten(rel, step, since, minBytes = 1) {
  const p = path.join(repoRoot, rel);
  if (!fs.existsSync(p)) throw new Error(`${step} did not write ${rel}.`);
  const st = fs.statSync(p);
  if (st.size < minBytes) throw new Error(`${step} wrote a ${st.size}-byte ${rel} (expected at least ${minBytes}). If dependencies are missing, run 'npm ci' first.`);
  if (st.mtimeMs + 2000 < since) throw new Error(`${step} left a stale ${rel} (not rewritten by this run).`);
}

// --font-path vendors the OFL brand fonts (Geist, Geist Mono; Anton and DM Sans
// kept for older builds) from cv/fonts, so the PDF renders the same on any machine.
function compile(src, out) {
  console.log(`→ Compiling ${src} → ${out}`);
  const since = Date.now();
  fs.mkdirSync(path.join(repoRoot, path.dirname(out)), { recursive: true });
  run(TYPST, ["compile", "--root", ".", "--font-path", "cv/fonts", src, out], `typst compile ${src}`);
  assertWritten(out, `typst compile ${src}`, since);
}

compile("cv/chan-meng-cv.typ", "public/chan-meng-cv.pdf");
compile("cv/chan-meng-cv-extended.typ", "public/chan-meng-cv-extended.pdf");
// Plain single-column, photo-free, machine-parseable resume. Tracked in git but
// deliberately OUTSIDE public/ so it is never web-served (cv/exports/README.md).
compile("cv/chan-meng-cv-ats.typ", "cv/exports/chan-meng-cv-ats.pdf");

console.log("→ Emitting cv/exports/chan-meng-cv-ats.{docx,txt} (parsed from cv/chan-meng-cv-ats.typ)");
// The generator writes its own files; both are byte-reproducible.
let since = Date.now();
run(process.execPath, ["cv/build-ats-exports.mjs", "cv/chan-meng-cv-ats.typ", "--docx", "cv/exports/chan-meng-cv-ats.docx", "--txt", "cv/exports/chan-meng-cv-ats.txt"], "cv/build-ats-exports.mjs");
assertWritten("cv/exports/chan-meng-cv-ats.docx", "cv/build-ats-exports.mjs", since, 4096);
assertWritten("cv/exports/chan-meng-cv-ats.txt", "cv/build-ats-exports.mjs", since, 4096);

// The role variants listed in cv/catalog.yaml. Built here, not by hand, so an
// upload never picks up a PDF older than its source; `npm run check:cv-catalog`
// then checks every file and page count.
for (const name of fs.readdirSync(path.join(repoRoot, "cv", "variants")).filter((f) => f.endsWith(".typ")).sort()) {
  compile(`cv/variants/${name}`, `cv/variants/exports/chan-meng-cv-${name.slice(0, -4)}.pdf`);
}

console.log("→ Emitting public/cv-llms.txt + public/cv.jsonld (npm run build:cv-geo)");
// One code path: `npm run build` runs the same command, and CI gates the committed outputs against it.
since = Date.now();
run("npm", ["run", "build:cv-geo"], "npm run build:cv-geo");
assertWritten("public/cv-llms.txt", "npm run build:cv-geo", since);
assertWritten("public/cv.jsonld", "npm run build:cv-geo", since);

const size = (rel) => fs.statSync(path.join(repoRoot, rel)).size.toLocaleString("en-US").padStart(10);
console.log("\n✓ Build complete");
for (const [rel, note] of [
  ["public/chan-meng-cv.pdf", ""],
  ["public/chan-meng-cv-extended.pdf", ""],
  ["cv/exports/chan-meng-cv-ats.pdf", "  ← upload this one"],
  ["cv/exports/chan-meng-cv-ats.docx", "  (fallback if a portal refuses the PDF)"],
  ["cv/exports/chan-meng-cv-ats.txt", ""],
  ["public/cv.jsonld", ""],
  ["public/cv-llms.txt", ""],
]) console.log(`   ${rel.padEnd(34)} ${size(rel)} bytes${note}`);
