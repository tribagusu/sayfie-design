#!/bin/sh
# Rebuilds dual-camera.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# Writes only dual-camera.pen, exports/ and /tmp/dualcam-work. No other .pen is opened, copied or written.
# Run from anywhere: sh design/dual-camera/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/tmp/dualcam-work
mkdir -p "$OUT"
L=scripts/lib.js,scripts/edit.js
rm -f dual-camera.pen
# warm.js loads the fonts first: words measured before the fonts load are measured wrong
node scripts/run.mjs dual-camera.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/s00.js scripts/s01.js scripts/s05.js scripts/s06.js scripts/s10.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"
node scripts/run.mjs dual-camera.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
sh scripts/overviews.sh
