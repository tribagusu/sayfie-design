#!/bin/sh
# Regenerates select-delete.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# Run from anywhere: sh design/select-delete/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/seldel
mkdir -p "$OUT"
L=scripts/lib.js,scripts/pages.js,scripts/dlg.js
rm -f select-delete.pen
# warm.js loads every font first: text measured before the fonts load is measured wrong, and the layouts depend on it.
node scripts/run.mjs select-delete.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/s00.js scripts/s01.js scripts/s02.js scripts/s03.js scripts/s05.js scripts/s07.js scripts/s09.js scripts/s10.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"; mkdir -p "$OUT/final"
node scripts/run.mjs select-delete.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
