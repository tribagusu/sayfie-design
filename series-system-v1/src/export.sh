#!/bin/zsh
# Rebuild every PNG and audit in this folder from index.html with local headless Chrome. No network, no installs.
#   zsh src/export.sh
# Writes: system-board.png, opening-layout.png, thought-layout.png, choice-layout.png,
#         overlays/overlay-{opening,thought,choice}.png (transparent UI only),
#         checks/audit-*.json, checks/audit-stress-*.json, checks/phone/*.png, checks/review-guides-*.png
set -e
ROOT="${0:A:h:h}"; cd "$ROOT"
R() { node src/render.mjs "$@"; }
mkdir -p overlays checks/phone
PY="${PY:-/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python}"   # has numpy + scipy; nothing installed for this job
: > checks/fringe-guard-log.txt
for v in opening thought choice; do
  R $v overlays/overlay-$v.png --overlay
  R $v $v-layout.png --audit checks/audit-$v.json
  "$PY" -I src/fringe_guard.py $v-layout.png --mask overlays/overlay-$v.png | tee -a checks/fringe-guard-log.txt
  "$PY" -I src/fringe_guard.py overlays/overlay-$v.png | tee -a checks/fringe-guard-log.txt
  R $v checks/stress-$v.png --stress --audit checks/audit-stress-$v.json
  R $v checks/review-guides-$v.png --guides
done
R board system-board.png --audit checks/audit-board.json
"$PY" -I src/fringe_guard.py system-board.png | tee -a checks/fringe-guard-log.txt
# phone previews: what a 360 x 640 px phone screen shows (frames), and the board at 390 px wide
for v in opening thought choice; do
  ffmpeg -v error -y -i $v-layout.png -vf scale=360:640:flags=lanczos checks/phone/$v-360x640.png
done
ffmpeg -v error -y -i checks/stress-choice.png -vf scale=360:640:flags=lanczos checks/phone/choice-stress-360x640.png
ffmpeg -v error -y -i system-board.png -vf scale=390:-1:flags=lanczos checks/phone/system-board-390w.png
"$PY" -I src/checks.py
