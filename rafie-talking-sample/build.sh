#!/bin/zsh
# Rebuild the Rafie talking sample end to end. Local only: macOS stock voice (AVSpeechSynthesizer via swift),
# mlx_whisper (already installed, offline model cache), numpy/scipy from the mlx-whisper venv, Node, headless Chrome, ffmpeg.
set -e
cd "$(dirname "$0")"
PY="/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python"
mkdir -p work
source src/line.sh
# 1. voice: synthesize the line, then level it (-16 LUFS) and pad to exactly 10 s
swift src/tts.swift $VOICE $RATE $PITCH work/voice-raw.wav work/tts-markers.json "${PHRASES[@]}"
ffmpeg -v error -y -i work/voice-raw.wav -af "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11,apad=whole_dur=10.0" \
  -ar 48000 -ac 1 -c:a pcm_s16le -t 10.0 work/voice.wav
# 2. word timings from the audio itself (offline Whisper), then the per-frame mouth track
mlx_whisper work/voice.wav --model mlx-community/whisper-large-v3-turbo --language en --word-timestamps True \
  --output-format json --output-dir work/asr --verbose False > /dev/null
"$PY" -I src/prep.py
"$PY" -I src/lipsync.py
# 3. render 300 frames (WebGL puppet + captions) and mux with the voice
rm -rf work/frames && node src/render.mjs work/frames all
ffmpeg -v error -y -framerate 30 -i work/frames/f%04d.png -i work/voice.wav \
  -filter_complex "[1:a]apad,atrim=0:10,aformat=channel_layouts=stereo[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -tag:v avc1 -c:a aac -b:a 192k -ar 48000 \
  -t 10 -movflags +faststart talking-sample.mp4
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,nb_frames,sample_rate,channels -of compact talking-sample.mp4
