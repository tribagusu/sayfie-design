#!/bin/sh
# Regenerates listen-dark.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# Run from anywhere: sh design/listen-dark/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/listendark-ui
L=scripts/lib.js,scripts/story.js,scripts/listen.js,scripts/sheets.js,scripts/projects.js
rm -f listen-dark.pen
# warm.js loads every font first: words measured before the fonts load are measured wrong, and every word is placed by its measure.
node scripts/run.mjs listen-dark.pen $L scripts/s00vars.js scripts/warm.js @wait:6 scripts/s00.js scripts/s01.js scripts/s05.js scripts/s07.js scripts/s09.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"
node scripts/run.mjs listen-dark.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
