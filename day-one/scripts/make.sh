#!/bin/sh
# Regenerates day-one.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# No other .pen is opened, read by pen or written: the approved designs were read as PNGs, specs and scripts only, and the app's values from its Swift files.
# Run from anywhere: sh design/day-one/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
SP=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/dayone
mkdir -p "$SP/out"
L=scripts/lib.js,scripts/takes.js,scripts/cmp.js,scripts/sheets.js,scripts/board.js
rm -f day-one.pen
# warm.js loads every font first: text measured before the fonts load is measured wrong, and the layouts depend on it.
node scripts/run.mjs day-one.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/sT1.js scripts/sT2.js scripts/sT3.js scripts/sC1.js scripts/sC2.js scripts/sC3.js scripts/sE.js scripts/s00a.js scripts/s00b.js scripts/s00c.js scripts/unwarm.js > "$SP/make.log"
grep -E "PROB|ERROR" "$SP/make.log" || true
rm -rf "$SP/final"; mkdir -p "$SP/final"
node scripts/run.mjs day-one.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$SP/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$SP/map.txt" "$SP/final" exports
