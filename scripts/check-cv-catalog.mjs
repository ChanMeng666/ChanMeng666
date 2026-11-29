#!/usr/bin/env node
// Gate for cv/catalog.yaml, the one file that says which CV to send.
//
// Fails when:
//   - a listed file, alt format or source is missing;
//   - a listed PDF's page count differs from its `pages`;
//   - a CV source exists that the catalogue does not list (a .typ in
//     cv/variants/, or a PDF in cv/variants/exports/), the way a forgotten
//     variant used to linger and confuse whoever picked a file;
//   - `default` names no entry, or two entries share an id.
//
// Page counts are read from the PDF page tree (/Type /Pages … /Count N),
// which Typst writes uncompressed. Usage: node scripts/check-cv-catalog.mjs

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cat = yaml.load(readFileSync(join(root, "cv/catalog.yaml"), "utf8"));
const errors = [];
const at = (p) => join(root, p);

function pdfPages(path) {
  const bytes = readFileSync(path, "latin1");
  const counts = [...bytes.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)/g)].map((m) => Number(m[1]));
  return counts.length ? Math.max(...counts) : null;
}

const ids = new Set();
for (const cv of cat.cvs ?? []) {
  if (ids.has(cv.id)) errors.push(`duplicate id "${cv.id}"`);
  ids.add(cv.id);
  for (const key of ["file", "source"]) {
    if (!cv[key] || !existsSync(at(cv[key]))) errors.push(`${cv.id}: ${key} ${cv[key]} not found`);
  }
  for (const [fmt, p] of Object.entries(cv.alt ?? {})) {
    if (!existsSync(at(p))) errors.push(`${cv.id}: ${fmt} ${p} not found`);
  }
  if (!cv.match || !cv.channel) errors.push(`${cv.id}: needs both "match" and "channel"`);
  if (cv.file && existsSync(at(cv.file)) && cv.pages) {
    const n = pdfPages(at(cv.file));
    if (n !== cv.pages) errors.push(`${cv.id}: ${cv.file} has ${n} page(s), catalogue says ${cv.pages}`);
  }
}
if (!ids.has(cat.default)) errors.push(`default "${cat.default}" is not an id in cvs`);

const listed = new Set((cat.cvs ?? []).flatMap((c) => [c.file, c.source]));
for (const f of readdirSync(at("cv/variants"))) {
  if (f.endsWith(".typ") && !listed.has(`cv/variants/${f}`)) errors.push(`cv/variants/${f} is not in cv/catalog.yaml: list it or delete it`);
}
for (const f of readdirSync(at("cv/variants/exports"))) {
  if (f.endsWith(".pdf") && !listed.has(`cv/variants/exports/${f}`)) errors.push(`cv/variants/exports/${f} is not in cv/catalog.yaml: list it or delete it`);
}

if (errors.length) {
  console.error(`✗ cv/catalog.yaml: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ cv/catalog.yaml: ${ids.size} CVs, default "${cat.default}", every file present at its declared page count, no unlisted variant`);
