#!/bin/sh
# Regenerates camera-tools.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# The camera pictures in images/ are drawn by picture.html (headless Chrome), never photographs.
# Run from anywhere: sh design/camera-tools/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/camtools
mkdir -p "$OUT"
L=scripts/lib.js,scripts/full.js,scripts/split.js,scripts/land.js,scripts/se.js,scripts/sheets.js
rm -f camera-tools.pen
# warm.js loads the fonts first: words measured before the fonts load are measured wrong, and every line break is placed by its measure.
node scripts/run.mjs camera-tools.pen $L scripts/s00vars.js scripts/warm.js @wait:6 scripts/s00.js scripts/s01.js scripts/s01b.js scripts/s11.js scripts/s16.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"
node scripts/run.mjs camera-tools.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
