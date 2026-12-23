#!/bin/zsh
# v4: cut matched v3/v4 crops from the two encoded MP4s, collect the measured numbers, render v3-v4-mouth-comparison.png
# usage: zsh src/cmp.sh   (run from the v4 folder, after src/opening.py and src/restline.py have written checks/)
set -e
PY="/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python"
rm -rf work/cmp && mkdir -p work/cmp
for v in v3 v4; do
  src=$([[ $v == v3 ]] && echo ../v3/talking-sample-v3.mp4 || echo talking-sample-v4.mp4)
  for f in 6 84 160 280 210 299 121 178 227 117; do
    (( f < 162 )) && c="crop=520:600:350:780,scale=360:415" || c="crop=600:692:310:720,scale=360:415"
    ffmpeg -v error -y -i $src -vf "select=eq(n\,$f),$c" -frames:v 1 work/cmp/$v-$f.png
  done
  for f in 84 121; do ffmpeg -v error -y -i $src -vf "select=eq(n\,$f),scale=390:693" -frames:v 1 work/cmp/$v-phone-$f.png; done
done
"$PY" -I - <<'PYEOF'
import json, numpy as np
d = np.loadtxt('checks/opening-v3-v4.csv', delimiter=',', skiprows=1)
r = json.load(open('checks/restline-v3-v4.json'))
data = {'open': {int(f): [int(a), int(b)] for f, a, b in d[:, :3]}, 'rest': r}
open('work/cmp/data.js', 'w').write('window.D = ' + json.dumps(data) + ';\n')
PYEOF
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files \
  --user-data-dir=$PWD/work/chrome-contact --window-size=1700,3935 --screenshot=$PWD/v3-v4-mouth-comparison.png file://$PWD/src/before-after.html 2>/dev/null
rm -rf work/chrome-contact; echo wrote v3-v4-mouth-comparison.png
