#!/bin/zsh
# DOM audit of the three artboards (fonts loaded, safe area, clipping, minimum font size, card geometry, redundant "Option A/B/C" text).
#   zsh src/tools/audit.sh              writes checks/audit-<name>.json
#   zsh src/tools/audit.sh stress       same with the long-sentence stress test on (checks/audit-decide-stress.json)
# Reads the page with headless Chrome --dump-dom. Nothing is sent anywhere.
set -e
ROOT="${0:A:h:h:h}"; cd "$ROOT"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
extra=""; suffix=""
[[ "$1" == "stress" ]] && { extra="&stress=1"; suffix="-stress"; }
run() { # key width height name
  "$CHROME" --headless=new --disable-gpu --window-size=$2,$3 --virtual-time-budget=8000 --dump-dom "file://$ROOT/index.html?export=$1&audit=1$extra" 2>/dev/null \
    | perl -0ne 'if (/<pre id="audit">(.*?)<\/pre>/s) { $j=$1; $j=~s/&quot;/"/g; $j=~s/&amp;/&/g; $j=~s/&lt;/</g; $j=~s/&gt;/>/g; print $j }' > "checks/audit-$4$suffix.json"
  echo "checks/audit-$4$suffix.json: $(wc -c < checks/audit-$4$suffix.json) bytes"
}
run opening 1080 1920 opening
run decide 1080 1920 decide
[[ -z "$suffix" ]] && run components 3480 3700 components
