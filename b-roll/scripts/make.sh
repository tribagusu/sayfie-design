#!/bin/sh
# Regenerates b-roll.pen and exports/*.png from these scripts (pen.dev CLI, headless), from an empty file.
# No other .pen is opened, read by pen or written: the Edit page's values were read from edit-page.pen as JSON only.
# Run from anywhere: sh design/b-roll/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/broll
mkdir -p "$OUT"
L=scripts/lib.js,scripts/story.js,scripts/page.js
rm -f b-roll.pen
# warm.js loads every font first: text measured before the fonts load is measured wrong, and the layouts depend on it.
node scripts/run.mjs b-roll.pen $L scripts/vars.js scripts/warm.js @wait:6 scripts/s12a.js scripts/s12b.js scripts/s12c.js scripts/s12d.js scripts/s12e.js scripts/s12f.js scripts/s00.js scripts/unwarm.js > "$OUT/make.log"
grep -E "PROB|rror" "$OUT/make.log" || true
rm -rf "$OUT/final"; mkdir -p "$OUT/final"
node scripts/run.mjs b-roll.pen $L scripts/warm.js @wait:6 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
rm -f exports/*.png
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
