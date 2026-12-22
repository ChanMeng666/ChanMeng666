import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { checkSources, rules, sourceChecks } from "../scripts/lib/archlang-rules.mjs";

const cwd = fileURLToPath(new URL("../", import.meta.url));
const graph = new URL("../docs/ecosystem/archlang-context.md", import.meta.url);
function cli(...args) {
  return spawnSync(process.execPath, ["scripts/build-archlang-context.mjs", ...args], { cwd, encoding: "utf8" });
}

test("the checked-in instructions and routing table reproduce without sibling repos", () => {
  const res = cli("--check-rules");
  assert.equal(res.status, 0, res.stderr);
  const all = rules().join("\n");
  // Protect the non-transferable decisions and safeguards even if the graph is regenerated.
  for (const boundary of [
    "AskUserQuestion", "each release", "each paid evaluation", "upgrade-specific waiver", "customer",
    "hard rules", "ADRs", "budget", "size", "file limit", "baseline", "DNS", "Workers plan", "cpu_ms",
    "new public repos", "packages", "new syntax", "spec bytes", "Report in Chinese", "cloud session",
    "cloud-setup.sh", "CLOUD_SIBLINGS", "CHANMENG_ROOT", "`claude/`", "`codex/`", "`grok/`", "draft PR",
    "Never use git stash", "never force-push", "briefs repeat the repo's hook rules", "Never commit local settings",
    "private overlays or secrets", "Push before the session ends",
    "new issue and external PR", "Sonnet", "Opus", "never Fable", "Two rounds", "green CI", "Skipped legs", "identical tree",
    "latest main push", "train/*", "reviewed <full SHA>", "--match-head-commit", "sync:main", "rev-parse",
    "npm run build", "check:quick", "docs:build",
    "npm run typecheck && npm run lint", "named test files", "--guard-tests", "One CI run", "mark it ready",
    "AI architectural designer", "3D preview", "docs/plans/", "machine paths", "private repositories",
  ]) assert.ok(all.includes(boundary), boundary);
  // The owner's-machine rules retired with the move to cloud work (2026-12-22) stay gone.
  for (const retired of ["new-worktree.ps1", "remove-worktree.ps1", "junction", "4 GB", "two executors", "ListAgents", "claude-kept", "primary clones"]) {
    assert.ok(!all.includes(retired), retired);
  }
});

test("startup is scoped, routing returns local names and private visibility", () => {
  const start = cli("--start", "archlang");
  assert.equal(start.status, 0, start.stderr);
  assert.equal(start.stdout.trim(), rules(["archlang"]).join("\n"));
  assert.match(start.stdout, /risk-tier.*origin\/main/);
  assert.doesNotMatch(start.stdout, /guard-tests|calendar\.yaml/);
  const both = rules(["archlang", "archcanvas"]).join("\n");
  assert.match(both, /guard-tests/);
  assert.equal(both.split("### Shared").length, 2);
  assert.doesNotMatch(rules(["archcanvas-growth"]).join("\n"), /risk-tier/);
  const query = cli("--find", "FEEDBACK", "receipts");
  assert.equal(query.status, 0, query.stderr);
  const homes = query.stdout.trim().split("\n").flatMap((row) => JSON.parse(row).homes);
  assert.ok(homes.some((h) => h.localFolder === "chanmeng-social-ledger" && h.visibility === "private"));
});

test("translated terms preserve topic routing and failed searches keep stdout clean", () => {
  for (const [term, folder] of [
    ["生成耗时", "archcanvas-lab"], ["生成时间", "archcanvas-lab"], ["LATENCY", "archcanvas-lab"],
    ["网友反馈", "chanmeng-social-ledger"], ["用户反馈", "chanmeng-social-ledger"], ["反馈", "chanmeng-social-ledger"],
  ]) {
    const result = cli("--find", term);
    assert.equal(result.status, 0, result.stderr);
    const rows = result.stdout.trim().split("\n").map((line) => JSON.parse(line));
    assert.ok(rows.some((r) => r.homes.some((h) => h.localFolder === folder)), term);
  }
  const missing = cli("--find", "反馈", "zzz-no-topic");
  assert.equal(missing.status, 1);
  assert.equal(missing.stdout, "");
  assert.match(missing.stderr, /--start FOLDER/);
});

test("bad and empty queries fail without rewriting the graph", () => {
  const before = readFileSync(graph);
  for (const args of [["--find"], ["--find", "zzz-no-topic"], ["--start"], ["--start", "archlang-typo"], ["--chekc"]]) {
    assert.equal(cli(...args).status, 1, args.join(" "));
  }
  assert.deepEqual(readFileSync(graph), before);
});

test("all source anchors accept the spelling in the merge manual", () => {
  const fixture = (repo, file) => ["content", ...sourceChecks[repo][file]].join("\n").replace("<full SHA>", "<full sha>");
  assert.doesNotThrow(() => checkSources(fixture));
  assert.throws(() => checkSources((repo, file) => fixture(repo, file).replace("--match-head-commit", "")), /commands\.md/);
});

test("absent checkouts are optional, missing anchors fail without disclosing content", () => {
  assert.doesNotThrow(() => checkSources(() => undefined));
  for (const bad of [null, "private fixture"]) {
    assert.throws(() => checkSources((repo, file) => repo === "archcanvas" && file === "REVIEW.md" ? bad : undefined),
      (e) => /archcanvas\/REVIEW.md/.test(e.message) && !e.message.includes("private fixture"));
  }
});
