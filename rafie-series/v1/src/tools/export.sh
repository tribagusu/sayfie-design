#!/bin/zsh
# Repeatable export of the three PNG deliverables from index.html using headless Google Chrome. No network, no installs.
#   zsh src/tools/export.sh            exports into ./ (opening-frame.png, you-decide-frame.png, components-board.png)
#   zsh src/tools/export.sh --scene    also re-renders the 3D plates first (SceneKit, local only, 2x supersampled)
#   zsh src/tools/export.sh --scratch  exports into checks/scratch/export/ instead (no versioning, for iteration)
# Previous exports are kept: an existing PNG is moved to exports/previous/<name>-<timestamp>.png before it is overwritten.
# Each screenshot is retried up to 3 times (headless Chrome occasionally exits early) and checked for exact size.
# After the screenshot, src/tools/hueguard.swift runs on the PNG (palette pass for 1 px anti-alias fringes, see design-notes.md).
# Frame sizes: 1080x1920 (two frames), 3480x4171 (components board, rev 1).
set -e
ROOT="${0:A:h:h:h}"
cd "$ROOT"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUTDIR="."
for a in "$@"; do
  [[ "$a" == "--scene" ]] && zsh src/scene/render.sh
  [[ "$a" == "--scratch" ]] && { OUTDIR="checks/scratch/export"; mkdir -p "$OUTDIR"; }
done
mkdir -p exports/previous checks/scratch/mc
export TMPDIR="$ROOT/checks/scratch" CLANG_MODULE_CACHE_PATH="$ROOT/checks/scratch/mc"
/usr/bin/swiftc -O -module-cache-path "$CLANG_MODULE_CACHE_PATH" -o checks/scratch/hueguard src/tools/hueguard.swift
stamp=$(date +%Y%m%d-%H%M%S)
: > checks/hueguard-log.txt
shoot() { # name key width height
  local out="$OUTDIR/$1.png" tmp="checks/scratch/shot-$1.png" ok=0
  for try in 1 2 3; do
    rm -f "$tmp"
    "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=$3,$4 \
      --virtual-time-budget=8000 --run-all-compositor-stages-before-draw \
      --screenshot="$ROOT/$tmp" "file://$ROOT/index.html?export=$2" 2>/dev/null || true
    if [[ -f "$tmp" && "$(sips -g pixelWidth "$tmp" | awk '/pixelWidth/{print $2}')x$(sips -g pixelHeight "$tmp" | awk '/pixelHeight/{print $2}')" == "$3x$4" ]]; then ok=1; break; fi
    echo "  retry $try for $1"
  done
  [[ $ok -eq 1 ]] || { echo "FAILED to export $1"; exit 1; }
  checks/scratch/hueguard "$tmp" | tee -a checks/hueguard-log.txt
  if [[ "$OUTDIR" == "." && -f "$out" ]]; then mv "$out" "exports/previous/$1-$stamp.png"; fi
  mv "$tmp" "$out"
  echo "$out: $(sips -g pixelWidth -g pixelHeight "$out" | awk '/pixel/{printf "%s ", $2}')"
}
shoot opening-frame opening 1080 1920
shoot you-decide-frame decide 1080 1920
shoot components-board components 3480 4171
