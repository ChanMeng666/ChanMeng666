import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveContainedPath } from "../scripts/lib/resolve-contained-path.mjs";
import { stageDistribution } from "../scripts/stage-distribution.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const film = "film-archlang-guide";
const src = film + "/out/clip.mp4";

function fixture(t) {
  const parent = fs.mkdtempSync(path.join(here, ".staging-test-"));
  t.after(() => {
    assert.equal(path.dirname(parent), here);
    assert.ok(path.basename(parent).startsWith(".staging-test-"));
    fs.rmSync(parent, { recursive: true, force: true });
  });
  const root = path.join(parent, "profile");
  const staging = path.join(root, "distribution", "_staging");
  const catalog = path.join(root, "docs", "film-masters.md");
  fs.mkdirSync(path.dirname(catalog), { recursive: true });
  fs.mkdirSync(path.dirname(path.join(parent, src)), { recursive: true });
  fs.mkdirSync(staging, { recursive: true });
  fs.writeFileSync(catalog, "## ChanMeng666/" + film + " (public)\n");
  fs.writeFileSync(path.join(parent, src), "video");
  const plan = assets => fs.writeFileSync(path.join(root, "distribution", "plan.yaml"), JSON.stringify({ assets }));
  plan({ "draft/clip.mp4": src });
  return { root, staging, catalog, plan };
}

test("paths use portable filenames and stay within the requested directory", () => {
  assert.equal(resolveContainedPath(here, "team/clip.mp4"), path.join(here, "team", "clip.mp4"));
  for (const value of [null, "", "../a", "a\\..\\b", "C:a", "D:\\a", "/a", "\\\\host\\share",
    "bad//name", "a/./b", "aux.txt", "COM1", "a:stream", "file.", "file ", "a\0b"]) {
    assert.throws(() => resolveContainedPath(here, value), /segment|relative/);
  }
});

test("preflight checks all assets before any copy", t => {
  const { root, staging, plan } = fixture(t);
  for (const extra of [
    { "../other.mp4": src }, { "other.mp4": "../other.mp4" },
    { "other.mp4": "unlisted/out.mp4" }, { "draft/CLIP.mp4": src }, { "clip.exe": src },
  ]) {
    plan({ "draft/clip.mp4": src, ...extra });
    assert.throws(() => stageDistribution(root), /invalid|unapproved|duplicate|unexpected/);
    assert.deepEqual(fs.readdirSync(staging), []);
  }
});

test("staging leaves unrelated draft files untouched, even after a plan change", t => {
  const { root, staging, plan } = fixture(t);
  const card = path.join(staging, "card.png");
  const clip = path.join(staging, "draft", "clip.mp4");
  fs.writeFileSync(card, "other draft");
  assert.equal(stageDistribution(root, { dry: true }).copied, 1);
  assert.ok(!fs.existsSync(clip));
  assert.equal(stageDistribution(root).copied, 1);
  assert.equal(stageDistribution(root).kept, 1);
  plan({});
  stageDistribution(root);
  assert.equal(fs.readFileSync(card, "utf8"), "other draft");
  assert.equal(fs.readFileSync(clip, "utf8"), "video");
});

test("reject linked directories, root redirects and hard-linked output files", t => {
  const { root, staging } = fixture(t);
  const redirect = path.join(staging, "draft");
  fs.symlinkSync(path.join(root, "docs"), redirect, process.platform === "win32" ? "junction" : "dir");
  assert.throws(() => stageDistribution(root), /linked/);
  assert.throws(() => resolveContainedPath(redirect, "page.md"), /linked/);
  fs.linkSync(path.join(root, "docs", "film-masters.md"), path.join(staging, "linked.md"));
  assert.throws(() => resolveContainedPath(staging, "linked.md"), /linked/);
});

test("unapproved remote catalogs are rejected before local files are copied", t => {
  const { root, catalog, staging } = fixture(t);
  fs.writeFileSync(catalog, "## example-org/" + film + " (public)\n");
  assert.throws(() => stageDistribution(root), /unapproved/);
  assert.deepEqual(fs.readdirSync(staging), []);
});
