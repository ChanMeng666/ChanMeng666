#!/usr/bin/env bash
# Prepare a cloud (or any fresh Linux/macOS) session for this repo. Idempotent:
# run it again at any time; it only fills in what is missing.
#
#   bash scripts/cloud-setup.sh [--playwright] [--typst] [--no-npm]
#
#   (default)     npm ci (skipped when node_modules matches the lockfile), then
#                 clone or fast-forward every sibling repo in CLOUD_SIBLINGS
#                 into the workspace root
#   --playwright  also install Playwright's Chromium (HTML-to-PNG exporters,
#                 archlang 3D frames); with system deps when run as root
#   --typst       also install the Typst CLI (CV and media-kit PDFs) to
#                 ~/.local/bin, pinned to TYPST_VERSION (default 0.15.1, the
#                 version the committed PDFs were built with)
#   --no-npm      skip npm ci
#
# Environment:
#   CLOUD_SIBLINGS  space-separated repo names under ChanMeng666/ (default:
#                   "ChanMeng666-private chanmeng-marketing"). Add e.g. archlang,
#                   2d-portfolio or a card's source repo when the task needs it.
#   CHANMENG_ROOT   workspace root that holds the siblings (default: the parent
#                   folder of this repo); scripts/lib/workspace.mjs reads it too.
#   GH_TOKEN        used for private clones when `gh` is not logged in. The token
#                   is sent as an HTTP header, never written into .git/config.
#
# Auth order for each clone: `gh repo clone` (if gh is authenticated), then git
# with GH_TOKEN, then plain git over HTTPS (works where the session's git proxy
# already grants the repo).
set -euo pipefail

OWNER="ChanMeng666"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOT="${CHANMENG_ROOT:-$(dirname "$REPO_DIR")}"
SIBLINGS="${CLOUD_SIBLINGS:-ChanMeng666-private chanmeng-marketing}"
TYPST_VERSION="${TYPST_VERSION:-0.15.1}"

want_npm=1 want_playwright=0 want_typst=0
for arg in "$@"; do
  case "$arg" in
    --playwright) want_playwright=1 ;;
    --typst) want_typst=1 ;;
    --no-npm) want_npm=0 ;;
    -h|--help) sed -n '2,28p' "$0"; exit 0 ;;
    *) echo "cloud-setup: unknown option $arg (try --help)" >&2; exit 2 ;;
  esac
done

say() { printf '%s\n' "cloud-setup: $*"; }

# ---- npm --------------------------------------------------------------------
if [ "$want_npm" = 1 ]; then
  stamp="$REPO_DIR/node_modules/.package-lock.json"
  if [ -f "$stamp" ] && [ "$stamp" -nt "$REPO_DIR/package-lock.json" ]; then
    say "node_modules is current (npm ci skipped)"
  else
    say "npm ci"
    (cd "$REPO_DIR" && npm ci --no-audit --no-fund)
  fi
fi

# ---- siblings ---------------------------------------------------------------
gh_ok=0
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then gh_ok=1; fi

git_auth() {
  if [ -n "${GH_TOKEN:-}" ]; then
    local basic
    basic="$(printf 'x-access-token:%s' "$GH_TOKEN" | base64 | tr -d '\n')"
    git -c "http.https://github.com/.extraheader=AUTHORIZATION: basic $basic" "$@"
  else
    git "$@"
  fi
}

mkdir -p "$ROOT"
missing=()
for name in $SIBLINGS; do
  dir="$ROOT/$name"
  if [ -d "$dir/.git" ] || [ -f "$dir/.git" ]; then
    if [ -n "$(git -C "$dir" status --porcelain 2>/dev/null)" ]; then
      say "$name: present with local changes, left as it is"
    elif git_auth -C "$dir" pull --ff-only -q 2>/dev/null; then
      say "$name: present, fast-forwarded"
    else
      say "$name: present (could not fast-forward; check it by hand)"
    fi
    continue
  fi
  if [ -e "$dir" ]; then say "$name: $dir exists but is not a git checkout, skipped"; missing+=("$name"); continue; fi
  say "$name: cloning into $dir"
  if [ "$gh_ok" = 1 ] && gh repo clone "$OWNER/$name" "$dir" -- -q 2>/dev/null; then :
  elif git_auth clone -q "https://github.com/$OWNER/$name.git" "$dir" 2>/dev/null; then :
  else
    say "$name: clone failed (no access: attach the repo to the session, log gh in, or set GH_TOKEN)"
    missing+=("$name")
  fi
done

# ---- optional tools -----------------------------------------------------------
if [ "$want_playwright" = 1 ]; then
  if [ "$(id -u)" = 0 ]; then deps="--with-deps"; else deps=""; fi
  say "installing Playwright Chromium ${deps:+(with system deps)}"
  (cd "$REPO_DIR" && npx --no-install playwright-core install $deps chromium)
fi

if [ "$want_typst" = 1 ]; then
  if command -v typst >/dev/null 2>&1 && typst --version | grep -q " $TYPST_VERSION "; then
    say "typst $TYPST_VERSION already installed"
  else
    case "$(uname -m)" in
      x86_64|amd64) arch=x86_64 ;;
      aarch64|arm64) arch=aarch64 ;;
      *) say "no Typst binary for $(uname -m)"; exit 1 ;;
    esac
    tmp="$(mktemp -d)"
    url="https://github.com/typst/typst/releases/download/v$TYPST_VERSION/typst-$arch-unknown-linux-musl.tar.xz"
    say "installing typst $TYPST_VERSION from $url"
    curl -fsSL "$url" -o "$tmp/typst.tar.xz"
    tar -xJf "$tmp/typst.tar.xz" -C "$tmp"
    mkdir -p "$HOME/.local/bin"
    install -m 0755 "$tmp"/typst-*/typst "$HOME/.local/bin/typst"
    rm -rf "$tmp"
    case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) say "add ~/.local/bin to PATH (or set TYPST=$HOME/.local/bin/typst)" ;; esac
  fi
fi

# ---- summary ------------------------------------------------------------------
say "workspace root: $ROOT"
(cd "$REPO_DIR" && node -e 'import("./scripts/lib/workspace.mjs").then(({ privateRoot }) => { const r = privateRoot(); console.log(`cloud-setup: private files: ${r.dir} (${r.source})`); })')
if [ "${#missing[@]}" -gt 0 ]; then
  say "not available: ${missing[*]} (commands that need them skip or stop with a message)"
fi
