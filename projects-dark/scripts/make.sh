#!/bin/sh
# Regenerates projects-dark.pen and exports/*.png from these scripts (pen.dev CLI, headless).
# Run from anywhere: sh design/projects-dark/scripts/make.sh
set -e
cd "$(dirname "$0")/.."
OUT=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/projdark
L=scripts/lib.js,scripts/story.js,scripts/lib4.js
# warm.js loads every font first: text measured before the fonts load wraps differently, and the scroll offsets and the caret are measured.
node scripts/run.mjs projects-dark.pen $L scripts/s00vars.js scripts/warm.js @wait:5 scripts/s00.js scripts/s01.js scripts/s01b.js scripts/s01balt.js scripts/s02.js scripts/s03a.js scripts/s03b.js scripts/s03c.js scripts/s03d.js scripts/s03e.js scripts/s04.js scripts/s05.js scripts/unwarm.js > /dev/null
rm -rf "$OUT/final"
node scripts/run.mjs projects-dark.pen $L scripts/warm.js @wait:5 scripts/exall.js scripts/unwarm.js | grep "^MAP" | sed 's/  *$//' > "$OUT/map.txt"
sh scripts/name-exports.sh "$OUT/map.txt" "$OUT/final" exports
