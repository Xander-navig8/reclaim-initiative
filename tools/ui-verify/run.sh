#!/usr/bin/env bash
# End-to-end verification for the redesign PR (brief §6).
#
#   tools/ui-verify/run.sh <base-ref> [work-dir]
#
# Builds <base-ref> and the current working tree into separate dist folders,
# snapshots every route on both, runs the text/number diff, axe, keyboard,
# metrics and screenshots. Outputs land in <work-dir> (default /tmp/ui-verify).
set -euo pipefail
BASE_REF="${1:?base ref required, e.g. origin/cursor/reclaim-v3-build-ba61}"
WORK="${2:-/tmp/ui-verify}"
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/../.." && pwd)"
mkdir -p "$WORK"

( cd "$HERE" && [ -d node_modules ] || npm install --no-audit --no-fund )

# Build base in a detached worktree so the working tree is untouched.
if [ ! -d "$WORK/base-src" ]; then
  git -C "$REPO" worktree add --detach "$WORK/base-src" "$BASE_REF"
  ( cd "$WORK/base-src" && npm ci --no-audit --no-fund )
fi
( cd "$WORK/base-src" && npx vite build --outDir "$WORK/base/dist" --emptyOutDir >/dev/null )
( cd "$REPO" && npx vite build --outDir "$WORK/head/dist" --emptyOutDir >/dev/null )

cd "$HERE"
for W in 1440 390; do
  node snapshot.mjs --dist "$WORK/base/dist" --out "$WORK/base-$W.json" --width "$W"
  node snapshot.mjs --dist "$WORK/head/dist" --out "$WORK/head-$W.json" --width "$W"
done
node diff.mjs --base "$WORK/base-1440.json" --head "$WORK/head-1440.json" --report "$WORK/diff-1440.md" "${@:3}" || true
node metrics.mjs --base "$WORK/base-390.json" --head "$WORK/head-390.json" --md "$WORK/metrics-390.md"
node metrics.mjs --base "$WORK/base-1440.json" --head "$WORK/head-1440.json" --md "$WORK/metrics-1440.md"
node axe.mjs --dist "$WORK/head/dist" --out "$WORK/axe-head.json" --md "$WORK/axe-head.md"
node keyboard.mjs --dist "$WORK/head/dist" | tee "$WORK/keyboard-head.txt"
node shots.mjs --dist "$WORK/base/dist" --out "$WORK/shots" --label before
node shots.mjs --dist "$WORK/head/dist" --out "$WORK/shots" --label after
echo "done → $WORK"
