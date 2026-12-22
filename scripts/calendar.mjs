#!/usr/bin/env node
// npm run calendar: rebuild the film distribution plan, then print today's run
// from the one marketing calendar in the private sibling repo chanmeng-marketing
// (<workspace root>/chanmeng-marketing, see lib/workspace.mjs).
//
//   node scripts/calendar.mjs [cal.mjs arguments ...]   default: today
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { repoRoot, siblingDir } from "./lib/workspace.mjs";

const run = (file, args) => {
  const r = spawnSync(process.execPath, [file, ...args], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

run(path.join(repoRoot, "scripts", "build-distribution.mjs"), []);
const cal = path.join(siblingDir("chanmeng-marketing"), "scripts", "cal.mjs");
if (!fs.existsSync(cal)) {
  console.error(`calendar: ${cal} not found. Clone chanmeng-marketing into the workspace root (scripts/cloud-setup.sh does it) or set CHANMENG_ROOT.`);
  process.exit(1);
}
const args = process.argv.slice(2);
run(cal, args.length ? args : ["today"]);
