#!/bin/sh
# Rebuilds pro.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# Writes only design/pro/pro.pen, design/pro/exports/ and /tmp/pro-work. No other .pen is opened, copied or written.
# Run from anywhere: sh design/pro/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/tmp/pro-work
mkdir -p "$OUT"
L=scripts/lib.js,scripts/pages.js
rm -f pro.pen
# warm.js loads the fonts first: words measured before the fonts load are measured wrong
node scripts/run.mjs pro.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/s00.js scripts/s01.js scripts/s03.js scripts/s04.js scripts/s06.js scripts/s07.js scripts/s08.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"
node scripts/run.mjs pro.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
sh scripts/overviews.sh
