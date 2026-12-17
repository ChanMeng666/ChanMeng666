import path from "node:path";

export function resolveContainedPath(root, candidate, label = "path") {
  if (typeof candidate !== "string" || candidate.length === 0 || candidate.includes("\0")) {
    throw new TypeError(`${label} must be a non-empty relative path`);
  }
  if (path.posix.isAbsolute(candidate) || path.win32.isAbsolute(candidate) || /^[A-Za-z]:/.test(candidate)) {
    throw new Error(`${label} must be relative`);
  }

  const segments = candidate.split(/[\\/]/);
  if (
    segments.some((segment) => {
      const windowsName = segment.replace(/[ .]+$/u, "");
      return (
        segment === "" ||
        segment === "." ||
        segment === ".." ||
        windowsName === "" ||
        windowsName === "." ||
        windowsName === ".."
      );
    })
  ) {
    throw new Error(`${label} contains an invalid path segment`);
  }

  const resolvedRoot = path.resolve(root);
  const resolved = path.resolve(resolvedRoot, ...segments);
  const relative = path.relative(resolvedRoot, resolved);
  if (!relative || path.isAbsolute(relative) || relative === ".." || relative.startsWith(`..${path.sep}`)) {
    throw new Error(`${label} must stay inside its root`);
  }
  return resolved;
}
