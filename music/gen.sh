#!/bin/sh
# Makes one Sayfie song with Stable Audio 3 Medium on this Mac, the clean way (see README.md): sh gen.sh <folder> <name> <seed> <seconds> "<prompt>"
set -eu
[ $# -eq 5 ] || { echo 'usage: sh gen.sh <folder> <name> <seed> <seconds> "<prompt>"' >&2; exit 2; }
DIR=$(cd "$(dirname "$0")" && pwd)
R=$HOME/biz/sayfie/tools/stable-audio-3/optimized/mlx
OUT=$DIR/$1; name=$2; seed=$3; secs=$4; prompt=$5
export HF_HOME=$HOME/biz/sayfie/tools/hf-cache HF_HUB_DISABLE_TELEMETRY=1
NEG="vocals, singing, voice, lyrics, choir, speech, vinyl crackle, crackling, hiss, static, noise, tape noise, distortion, clipping, drums too loud"
if pgrep -x xcodebuild >/dev/null; then echo "xcodebuild is running; wait for it first" >&2; exit 3; fi
mkdir -p "$OUT"
start=$(date +%s)
"$R/.venv/bin/python" "$DIR/sa3_clean.py" --dit medium --decoder same-l --prompt "$prompt" --negative-prompt "$NEG" \
  --cfg 3.0 --seconds "$secs" --seed "$seed" --out "$OUT/$name.wav" < /dev/null > "$OUT/$name.log" 2>&1
took=$(( $(date +%s) - start ))
"$R/.venv/bin/python" -I - "$OUT/$name.wav" <<'PY'
import sys, numpy as np, soundfile as sf
x, sr = sf.read(sys.argv[1]); clipped = (np.abs(x) > 0.98).any(axis=1).mean() * 100
print(f"clipped {clipped:.3f}%"); sys.exit(1 if clipped > 0 else 0)
PY
ffmpeg -hide_banner -loglevel error -y -i "$OUT/$name.wav" -c:a aac -b:a 192k "$OUT/$name.m4a"
python3 -I - "$OUT/$name.json" "$name" "$seed" "$prompt" "$NEG" "$took" "$(git -C "$R" rev-parse HEAD)" "$(ls "$HF_HOME/hub/models--stabilityai--stable-audio-3-optimized/snapshots")" "$secs" <<'PY'
import json, sys, datetime
p, name, seed, prompt, neg, took, commit, snap, secs = sys.argv[1:]
json.dump({"song": name, "model": "Stable Audio 3 Medium (sa3-medium-ARC), stabilityai/stable-audio-3-optimized, MLX f16",
  "weights_snapshot": snap, "runtime_commit": commit, "prompt": prompt, "negative_prompt": neg, "seed": int(seed), "cfg": 3.0,
  "steps": 8, "seconds": int(secs), "saved": "scaled to a -1 dBFS peak by sa3_clean.py, never clipped",
  "made": datetime.datetime.now().astimezone().isoformat(timespec="seconds"), "took_s": int(took),
  "licence": "Stability AI Community License, last updated 2024-07-05, read 2026-12-20"}, open(p, "w"), indent=2)
PY
echo "$name done in ${took}s: $OUT/$name.m4a"
