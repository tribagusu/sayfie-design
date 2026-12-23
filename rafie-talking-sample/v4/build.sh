#!/bin/zsh
# Rebuild the Rafie talking sample v4 end to end (local only; nothing installed, no network).
# By default the voice and the Whisper word timings are reused from v1 (copied into work/, same bytes),
# so v4 has exactly the same voice and line as v1-v3 and only the face changes. FULL=1 regenerates both with
# the same v1 settings (src/line.sh), which was deterministic on this Mac.
set -e
cd "$(dirname "$0")"
PY="/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python"
mkdir -p work
if [[ -n "$FULL" ]]; then
  source src/line.sh
  swift src/tts.swift $VOICE $RATE $PITCH work/voice-raw.wav work/tts-markers.json "${PHRASES[@]}"
  ffmpeg -v error -y -i work/voice-raw.wav -af "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11,apad=whole_dur=10.0" \
    -ar 48000 -ac 1 -c:a pcm_s16le -t 10.0 work/voice.wav
  mlx_whisper work/voice.wav --model mlx-community/whisper-large-v3-turbo --language en --word-timestamps True \
    --output-format json --output-dir work/asr --verbose False > /dev/null
fi
shasum -a 256 work/voice.wav
# mouth-line curve + background plates, then the per-frame mouth track (v3 viseme table)
"$PY" -I src/prep.py
# v4: remove the painted smile crescent from the face texture, paint the flatter resting line, update the mouth curve
"$PY" -I src/mouthline.py
"$PY" -I src/lipsync.py
# render 300 frames (WebGL puppet + captions) and mux with the voice
rm -rf work/frames && node src/render.mjs work/frames all
ffmpeg -v error -y -framerate 30 -i work/frames/f%04d.png -i work/voice.wav \
  -filter_complex "[1:a]apad,atrim=0:10,aformat=channel_layouts=stereo[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -tag:v avc1 -c:a aac -b:a 192k -ar 48000 \
  -t 10 -movflags +faststart talking-sample-v4.mp4
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,nb_frames,sample_rate,channels -of compact talking-sample-v4.mp4
