#!/bin/zsh
# Repeatable export of the three PNG deliverables from index.html using headless Google Chrome.
#   zsh src/tools/export.sh            exports into ./ (opening-frame.png, you-decide-frame.png, components-board.png)
#   zsh src/tools/export.sh --scene    also re-renders the 3D plates first (SceneKit, local only)
# Previous exports are kept: an existing PNG is moved to exports/previous/<name>-<timestamp>.png before overwrite.
set -e
ROOT="${0:A:h:h:h}"
cd "$ROOT"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[[ "$1" == "--scene" ]] && zsh src/scene/render.sh
mkdir -p exports/previous
stamp=$(date +%Y%m%d-%H%M%S)
shoot() { # name key width height
  local out="$1.png"
  [[ -f "$out" ]] && mv "$out" "exports/previous/$1-$stamp.png"
  "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=$3,$4 \
    --virtual-time-budget=8000 --run-all-compositor-stages-before-draw \
    --screenshot="$ROOT/$out" "file://$ROOT/index.html?export=$2" 2>/dev/null
  echo "$out: $(sips -g pixelWidth -g pixelHeight "$out" | awk '/pixel/{printf "%s ", $2}')"
}
shoot opening-frame opening 1080 1920
shoot you-decide-frame decide 1080 1920
shoot components-board components 3480 3620
