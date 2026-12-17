// Parse profile links before passing a single repository endpoint to gh.
import { execFileSync } from "node:child_process";

export function parseRepoSlug(url) {
  if (typeof url !== "string") return null;

  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  // Only accept canonical GitHub repository URLs. Comparing the original URL
  // with the parsed path rejects credentials, ports, queries, fragments, and
  // path aliases that URL parsing would otherwise normalize.
  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "github.com" ||
    url !== `https://github.com${parsed.pathname}`
  ) return null;

  const m = parsed.pathname.match(/^\/([^/]+)\/([^/]+)$/);
  if (!m) return null;

  const owner = m[1];
  const repo = m[2].replace(/\.git$/, "");
  const validOwner = /^(?!.*--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(owner);
  const validRepo = /^[A-Za-z0-9._-]{1,100}$/.test(repo);
  if (!validOwner || !validRepo || repo === "." || repo === "..") return null;

  return { owner, repo };
}

export function findGithubSlug(project) {
  for (const candidate of [project.repoUrl, project.url, ...(project.extraLinks ?? []).map((l) => l.url)]) {
    const slug = parseRepoSlug(candidate);
    if (slug) return slug;
  }
  return null;
}

export function ghApi(endpoint, run = execFileSync) {
  return JSON.parse(run("gh", ["api", endpoint], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
}
