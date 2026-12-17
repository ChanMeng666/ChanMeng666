import fs from "node:fs";
import path from "node:path";

const reserved = /^(?:con|prn|aux|nul|conin\$|conout\$|(?:com|lpt)[1-9¹²³])(?:\.|$)/iu;

// Enforce the same filename policy on Linux CI and Windows workstations.
export function resolveContainedPath(root, candidate, label = "path") {
  if (typeof candidate !== "string" || !candidate) {
    throw new TypeError(`${label} must be a non-empty relative path`);
  }
  const segments = candidate.split(/[\\/]/);
  if (segments.some(s => !s || /[ .]$|[\x00-\x1f<>:"|?*]/u.test(s) || reserved.test(s))) {
    throw new Error(`${label} contains an invalid path segment`);
  }

  const base = path.resolve(root);
  const result = path.resolve(base, ...segments);
  const rel = path.relative(base, result);
  if (!rel || path.isAbsolute(rel) || rel === ".." || rel.startsWith(`..${path.sep}`)) {
    throw new Error(`${label} must stay inside its root`);
  }

  // lstat also detects dangling links and Windows junctions. Include the root
  // and its ancestors, since a staging directory can itself be redirected.
  const volume = path.parse(result).root;
  let current = volume;
  for (const part of result.slice(volume.length).split(path.sep)) {
    current = path.join(current, part);
    const stat = fs.lstatSync(current, { throwIfNoEntry: false });
    if (!stat) break;
    if (stat.isSymbolicLink() || (current === result
      ? !stat.isFile() || stat.nlink > 1
      : !stat.isDirectory())) {
      throw new Error(`${label} has a linked or unexpected filesystem entry`);
    }
  }
  return result;
}
