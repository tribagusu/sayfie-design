#!/bin/bash
# Rebuilds every output of rafie cartoon-design-v5 from src/ (local headless Chrome + WebGL2 only, no network).
set -e
D="$(cd "$(dirname "$0")" && pwd)"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FLAGS=(--headless=new --hide-scrollbars --virtual-time-budget=240000)

"$CH" "${FLAGS[@]}" --window-size=2560,1440 --screenshot="$D/character-sheet.png" "file://$D/src/sheet.html"
"$CH" "${FLAGS[@]}" --window-size=1600,2000 --screenshot="$D/hero.png" "file://$D/src/hero.html"
"$CH" "${FLAGS[@]}" --default-background-color=00000000 --window-size=1600,2000 --screenshot="$D/hero-transparent.png" "file://$D/src/hero.html?transparent"
"$CH" "${FLAGS[@]}" --window-size=1400,1400 --screenshot="$D/optional-cap-off-study.png" "file://$D/src/hero.html?capoff"

# in-page measurement of the four turnaround renders (alpha bounding boxes) -> alignment evidence
"$CH" "${FLAGS[@]}" --window-size=2560,1440 --dump-dom "file://$D/src/sheet.html" 2>/dev/null \
  | python3 -I -c "import sys,re,html;m=re.search(r'<pre id=\"measure\"[^>]*>(.*?)</pre>',sys.stdin.read(),re.S);print(html.unescape(m.group(1)))" > "$D/measure.json"
echo "built:"; ls -la "$D"/*.png "$D/measure.json"
