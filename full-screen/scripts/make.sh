#!/bin/sh
# Regenerates full-screen.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# No other .pen is opened, read by pen or written: the Edit page's values were read from edit-page.pen as JSON only, and the B-roll scripts were read, not run.
# Run from anywhere: sh design/full-screen/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/fs
mkdir -p "$OUT"
L=scripts/lib.js,scripts/story.js,scripts/fs.js,scripts/page.js,scripts/board.js
rm -f full-screen.pen
# warm.js loads every font first: text measured before the fonts load is measured wrong, and the caption rows are centred by their measured width.
node scripts/run.mjs full-screen.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/sF1.js scripts/sF2.js scripts/sF3.js scripts/sF4a.js scripts/sF4b.js scripts/sF5.js scripts/sF6.js scripts/sF7.js scripts/s00a.js scripts/s00b.js scripts/s00c.js scripts/s00d.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror|PHONE|board" "$OUT/make.log" || true
rm -rf "$OUT/final"; mkdir -p "$OUT/final"
node scripts/run.mjs full-screen.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
