#!/bin/bash
# usage: shot.sh '<json opts>' out.png W H   -> screenshot of preview.html
D="$(cd "$(dirname "$0")" && pwd)"
ENC=$(python3 -c "import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))" "$1")
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=$3,$4 --virtual-time-budget=60000 --screenshot="$2" "file://$D/preview.html#$ENC" 2>&1 | grep -v -E "^\[|DevTools|Fontconfig" | head -5
