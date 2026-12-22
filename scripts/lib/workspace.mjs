// Where this repo's neighbours live, on a laptop or in a cloud session.
//
// Workspace root: CHANMENG_ROOT, else the parent folder of this repo. Sibling
// repos (archlang, chanmeng-marketing, 2d-portfolio, ...) are folders in it.
//
// Private files (docs/STATE.private.md, docs/ecosystem/lineage.private.yaml,
// any `_private/` folder, data/_intake/ ...) live in the private companion repo
// ChanMeng666-private under the same relative paths. Resolution, first match:
//   1. CHANMENG_PRIVATE_ROOT
//   2. the sibling <workspace root>/ChanMeng666-private
//   3. this repo itself (transition: the old gitignored in-repo copies)
// A missing private file stays optional wherever it was optional before.
//
// When a sibling checkout is absent (a cloud session attaches only some repos),
// ghFile/ghDir read it from GitHub over REST (`gh api`, never GraphQL); they
// return null when gh is missing, unauthenticated or the path does not exist.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const repoRoot = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const PRIVATE_REPO = "ChanMeng666-private";

export function workspaceRoot(env = process.env) {
  return path.resolve(env.CHANMENG_ROOT || path.dirname(repoRoot));
}

export function siblingDir(folder, env = process.env) {
  return path.join(workspaceRoot(env), folder);
}

export function privateRoot(env = process.env) {
  if (env.CHANMENG_PRIVATE_ROOT) return { dir: path.resolve(env.CHANMENG_PRIVATE_ROOT), source: "CHANMENG_PRIVATE_ROOT" };
  const sibling = siblingDir(PRIVATE_REPO, env);
  if (fs.existsSync(sibling)) return { dir: sibling, source: `sibling ${PRIVATE_REPO}` };
  return { dir: repoRoot, source: "in-repo copy (transition)" };
}

// Absolute path of a private file, given its path relative to this repo's root.
export function privatePath(rel, env = process.env) {
  if (path.isAbsolute(rel) || rel.split(/[\\/]/).includes("..")) throw new Error(`private path must be repo-relative: ${rel}`);
  return path.join(privateRoot(env).dir, rel);
}

// Text of a private file, or null when it is absent.
export function readPrivate(rel, env = process.env) {
  const p = privatePath(rel, env);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
}

function gh(args) {
  try {
    return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return null;
  }
}

// Raw text of one file of `owner/name` at `ref`, or null.
export function ghFile(repo, file, ref = "main") {
  return gh(["api", "-H", "Accept: application/vnd.github.raw", `repos/${repo}/contents/${file}?ref=${encodeURIComponent(ref)}`]);
}

// Entries ({name, type}) of one directory of `owner/name` at `ref`, or null.
export function ghDir(repo, dir, ref = "main") {
  const out = gh(["api", `repos/${repo}/contents/${dir}?ref=${encodeURIComponent(ref)}`]);
  if (!out) return null;
  try {
    const rows = JSON.parse(out);
    return Array.isArray(rows) ? rows.map((r) => ({ name: r.name, type: r.type })) : null;
  } catch {
    return null;
  }
}

// The workspace root as a path relative to this repo ("..", by default), for
// code that joins `${root}/${input}`: write a sibling input as `${WORKSPACE}/<repo>/<file>`.
export const WORKSPACE = path.relative(repoRoot, workspaceRoot()).replace(/\\/g, "/") || ".";

// Whether a file or directory exists in `owner/name` at `ref`: true, false, or null when GitHub is unreachable.
export function ghExists(repo, file, ref = "main") {
  try {
    execFileSync("gh", ["api", "--silent", `repos/${repo}/contents/${file}?ref=${encodeURIComponent(ref)}`], { stdio: ["ignore", "ignore", "pipe"] });
    return true;
  } catch (e) {
    return /HTTP 404/.test(String(e.stderr ?? "")) ? false : null;
  }
}
