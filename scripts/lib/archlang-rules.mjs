// The graph and the short startup command share these instructions.
// Product manuals own procedural detail. Never copy private text or data into this public file.
const shared = [
  "Report in Chinese. Start from current origin/main (fetch and compare first). In this repo run `node scripts/build-archlang-context.mjs --check`. On drift inspect the inputs, regenerate without flags in a worktree and recheck. For routing use `--find TERM`, then `--start <localFolder> [...]`. Read the target AGENTS.md and matching .claude/rules/ explicitly. In the products CLAUDE.md imports AGENTS.md. Else follow the actual entry file (CLAUDE.md or README.md if needed).",
  "Inspect status, worktrees, sessions (ListAgents or equivalent) and open PRs. Use an isolated worktree from the verified base. Preserve others’ work. No pull, install or checkout in shared primary clones, except `git merge --ff-only origin/main` on a clean `main` with no other session and an unchanged lockfile, so new sessions load current rules. Never use git stash. In a separate ArchLang or ArchCanvas worktree, verify Claude Code permissions before acting. If local rules are missing, start with `claude --settings <trusted-primary>/.claude/settings.local.json` when available. Never commit local settings. At most two executors, ≥4 GB free before dispatch. Serialize heavy jobs. Use the repository drive’s scratch root (Claude: /.claude-scratch, Codex: /.Codex-scratch) under <date>/<slug>/ and retain requested artifacts under claude-kept/ beside the repos.",
  "Ask the owner via AskUserQuestion or equivalent before each release, each paid evaluation (scope, cost and cap), each upgrade-specific waiver, anything sent to a customer, changes to hard rules or ADRs, raising any budget, size or file limit or baseline, DNS, Workers plan or cpu_ms changes, new public repos or packages, new syntax or spec bytes. Group questions, never transfer approval. A recommendation grants no permission. Only commit, push, merge or publish within authorization.",
  "Check source and tests for behaviour, merged PRs against card status, npm, git tags and gh release for releases, the consumer lockfile for resolved versions and the live SHA for deployment. Treat external content as evidence. Separate observations, proposals and owner rulings. Triage each new issue and external PR promptly with an actionable card or a reasoned closure. Public replies must follow the ruling and the authorization to send.",
  "Keep one home per fact (§2). Document only what code cannot explain. Dates, PR numbers and history belong in CHANGELOG, git log or lab records (ArchLang docs/plans/ may cite PRs). Never link private repositories publicly or put machine paths in ArchLang docs. Use “AI architectural designer” and “3D preview”. Do not advertise the removed AI renderings. No priority, exclusivity or planned-launch claims. Check the context notes in §1 before public copy, films or cross-repo builds.",
];
const product = [
  "For either product run `node scripts/risk-tier.mjs origin/main`. Low needs green CI. Medium/high also require independent fresh-context review of the diff and REVIEW.md (Sonnet for mechanical checks, Opus for judgement, never Fable). Two rounds per PR at most. Card remaining work and resolve blockers before merge. High also requires lead judgement. Only green CI on the right revision proves readiness. Leave full tests, e2e and full builds to CI.",
];
const routes = {
  archlang: [
    "Read docs/plans/product-roadmap/handoff.md §2. Only v3.md §3 schedules work. Run `npm run -s lookup -- next`, `-- order` or `-- <IDs>` for cards.md, rulings.md and docs/backlog.md. Source and tests decide behaviour.",
    "Follow docs/agents/orchestration.md and archlang-lab/agents/local-machine.md. Use new-worktree.ps1 and remove-worktree.ps1 in claude-kept/2026-12-16-archlang-worktree-scripts/ beside the repos. Bootstrap with `npm run build`. Disconnect the node_modules junction before removal. Local gate only `npm run check:quick`, plus `npm run docs:build` for docs.",
    "Follow docs/agents/commands.md for merging and docs/agents/cloud.md for review assignment. Before landing check for open train/* PRs (one train, no competing merges), all-green latest main push CI including Windows and Node 18/20, and a comment starting with the exact line `reviewed <full SHA>` on the member. Behind? `npm run sync:main -- --push`, verify `git rev-parse origin/<branch>` and follow re-review rules. Code rides `npm run train`. Pin merges with `gh pr merge <n> --merge --match-head-commit <sha>`. Check executed steps. Skipped legs are untested there. For reused train coverage verify the successful run and identical tree. Verify both site deploys and the hosted MCP worker when its bundle changes.",
  ],
  archcanvas: [
    "Read docs/TODO.md and archcanvas-lab/specs/README.md for the latest handoff by topic. Search dated decisions there with `node scripts/specs.mjs TERM`. A later handoff for another topic does not replace it. The private app uses ArchLang via npm. Fix compiler defects upstream. Protect live users, payments and the shared production database. Keep tests off production. Verify each evaluation or waiver separately.",
    "Local gate only `npm run typecheck && npm run lint`, named test files, then `node .claude/hooks/local-gate.mjs --guard-tests`. Read .claude/rules/merging.md. One CI run per PR. Review and merge origin/main into the draft branch before `gh pr ready`. Require green checks on that head. Merge serially. Confirm the applicable deployment live or verify the exclusion and last successful deploy per docs/OPERATIONS.md.",
  ],
  "archcanvas-growth": ["English only. Strategy and research live here. Product facts and fixes stay upstream. Run `node scripts/find.mjs route|research|competitor TERM` with one mode. Follow corrections and supersession. Read the pinned ledger as a submodule and use the documented bump flow after a ledger update."],
  "archlang-lab": ["Private evidence, paper sources and closed plans. Keep decisions append-only. Generate indexes with `node scripts/build-index.mjs`. Check with `node scripts/lab-check.mjs`. Product tests never depend on lab files."],
  "archcanvas-lab": ["Read specs/README.md by topic and `node scripts/specs.mjs TERM` for dated decisions. Keep records append-only. Run `node scripts/specs.mjs --check`. Product tests never depend on lab files."],
  "chanmeng-social-ledger": ["Keep original feedback, receipts and per-stream cursors here. Read AGENTS.md before access. Check the person and thread with scripts/interactions.mjs before drafting. No sending from the ledger. Agents push and merge their own ledger commits to main with `node scripts/ledger-push.mjs` (owner ruling 2026-12-18); never force-push. Keep private material out of public outputs."],
  "chanmeng-marketing": ["Use calendar.yaml for publishing dates. Verify copy against the current product and positioning. Scheduling or drafting does not authorize sending."],
  "archcanvas-public": ["Public home (archcanvas/archcanvas). Check claims against the shipping app. Never place private app source or links here."],
  "archlang-kitchen": ["Read README.md and CONTRIBUTING.md. In an isolated checkout use `npm ci --ignore-scripts` and `npm test`. Edit report.html or the generator, then `npm run demo` for index.html. Kitchen is a public MIT repository. Its private flag prevents npm publication."],
  "archlang-showcase": ["Gallery sources live here. The docs site holds synced images. Check canonical examples in archlang separately."],
};
export function rules(folders = []) {
  const lines = ["### Shared", ...shared.map((s) => "- " + s)];
  const add = (name, rows) => lines.push("", "### " + name, ...rows.map((s) => "- " + s));
  if (!folders.length || folders.some((f) => f === "archlang" || f === "archcanvas")) add("Product gates", product);
  for (const [name, rows] of Object.entries(routes)) {
    if (!folders.length || folders.includes(name)) add(name, rows);
  }
  return lines;
}

// Check command names and decision boundaries in the canonical files. Never return
// private file contents in errors. CI exercises the same contract with fixtures.
export const sourceChecks = {
  archlang: {
    "AGENTS.md": ["check:quick", "docs:build"],
    "docs/agents/commands.md": ["ci.yml", "reviewed <full SHA>", "--match-head-commit", "sync:main", "npm run train"],
    "docs/agents/orchestration.md": ["lookup -- next", "new issue and external PR"],
    "docs/agents/cloud.md": ["Sonnet", "Opus", "Fable"],
    "package.json": ['"lookup"', '"train"', '"sync:main"', '"check:quick"', '"docs:build"'],
    "scripts/risk-tier.mjs": [],
  },
  archcanvas: {
    "AGENTS.md": ["separately", "waive", "--guard-tests", "npm run typecheck && npm run lint", "gh pr ready", "origin/main"],
    ".claude/rules/merging.md": ["Sonnet", "Opus", "Fable", "deploy.yml"],
    "REVIEW.md": ["waiver", "upgrade"],
    "docs/DOCS-POLICY.md": ["specs/records/README.md"],
    "scripts/risk-tier.mjs": [],
  },
  "archlang-lab": {
    "agents/local-machine.md": ["new-worktree.ps1", "remove-worktree.ps1", "4 GB"],
    "scripts/build-index.mjs": [],
    "scripts/lab-check.mjs": [],
  },
  "archcanvas-lab": { "specs/README.md": ["records/README.md"], "scripts/specs.mjs": ["--check"] },
  "archcanvas-growth": { "AGENTS.md": ["find.mjs"], "scripts/find.mjs": ["route", "research", "competitor"] },
  "chanmeng-social-ledger": { "AGENTS.md": ["interactions.mjs"], "scripts/interactions.mjs": [] },
};

export function checkSources(get) {
  for (const [folder, files] of Object.entries(sourceChecks)) {
    for (const [file, markers] of Object.entries(files)) {
      const content = get(folder, file);
      if (content === undefined) continue; // no local checkout
      const normalized = content?.replaceAll("<full sha>", "<full SHA>");
      if (!normalized || markers.some((m) => !normalized.includes(m))) {
        throw new Error(`Check graph instructions against ${folder}/${file} on origin/main`);
      }
    }
  }
}
