// One Chromium for the HTML-to-PNG exporters, on Windows, macOS or Linux.
//
// playwright-core comes from this repo's devDependencies. The browser is, first
// match: CHROME_PATH; the newest chromium-* build under PLAYWRIGHT_BROWSERS_PATH
// or Playwright's default cache (%LOCALAPPDATA%/ms-playwright,
// ~/Library/Caches/ms-playwright, ~/.cache/ms-playwright); else Playwright's own
// pinned build (`npx playwright-core install chromium`, or
// `scripts/cloud-setup.sh --playwright`).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export { chromium } from "playwright-core";

const EXE = {
  win32: [["chrome-win64", "chrome.exe"], ["chrome-win", "chrome.exe"]],
  darwin: [["chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"], ["chrome-mac-arm64", "Chromium.app", "Contents", "MacOS", "Chromium"]],
  linux: [["chrome-linux64", "chrome"], ["chrome-linux", "chrome"]],
};

function defaultBrowsersRoot() {
  if (process.platform === "win32") return path.join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (process.platform === "darwin") return path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  return path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache"), "ms-playwright");
}

// Path of the Chromium to launch, or undefined to let Playwright pick its own.
export function chromeExecutable() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const root = process.env.PLAYWRIGHT_BROWSERS_PATH || defaultBrowsersRoot();
  let builds = [];
  try {
    builds = fs.readdirSync(root).filter((d) => /^chromium-\d+$/.test(d))
      .sort((a, b) => Number(b.split("-")[1]) - Number(a.split("-")[1]));
  } catch { /* no cache */ }
  for (const b of builds) {
    for (const parts of EXE[process.platform] ?? EXE.linux) {
      const p = path.join(root, b, ...parts);
      if (fs.existsSync(p)) return p;
    }
  }
  return undefined;
}
