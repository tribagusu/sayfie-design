#!/bin/zsh
# Rebuild the Rafie A motion sample from source. Local only: ffmpeg, headless Chrome, Node, and the
# numpy/scipy Python that ships inside the existing mlx-whisper venv (nothing installed).
set -e
cd "$(dirname "$0")"
PY="/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python"
"$PY" src/cutout.py          # option A body + face inset cut out of face-body-options-v3.png
"$PY" src/bgplate.py         # remove the older glasses Rafie from the v2 airport still
"$PY" src/prep.py            # upscaled textures, blurred plates, eyelid skin colours
(echo -n 'window.RIG = '; cat src/rig-landmarks.json; echo ';') > src/rig-landmarks.js
rm -rf work/frames && node src/render.mjs work/frames all
ffmpeg -v error -y -framerate 30 -i work/frames/f%04d.png -c:v libx264 -preset slow -crf 16 \
  -pix_fmt yuv420p -movflags +faststart -tag:v avc1 rafie-A-motion-sample-10s.mp4
ffprobe -v error -show_entries format=duration:stream=width,height,nb_frames -of compact rafie-A-motion-sample-10s.mp4
