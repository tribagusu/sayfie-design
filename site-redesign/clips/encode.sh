#!/bin/sh
# Encodes one step's frames (from render.mjs) to the site's files: HEVC (hvc1) and H.264, and a WebP still.
# sh encode.sh <frames dir> <out dir> <name> <wide|tall|card> <still frame number>
# HEVC_CRF and H264_CRF override the quality (27 and 25): Post it, with four photographs in it, needs higher ones to keep its size.
# BT.709 is stated and tagged: an untagged clip under 720 lines is read as BT.601 by some decoders, and the saffron ground would shift beside the page's own.
set -eu
frames=$1; out=$2; name=$3; layout=$4; still=$5
ffmpeg=/opt/homebrew/bin/ffmpeg
if [ "$layout" = wide ]; then
  # The stage shows the frame's middle band: 1920 x 822 of 1080 lines, which is 1200 x 514 on the page.
  shape="crop=1920:822:0:129"
  gop=30
elif [ "$layout" = card ]; then
  # A tool page's 4:5 clip: the whole frame, 864 x 1080.
  shape="scale=864:1080:flags=lanczos"
  # One keyframe for the whole loop (clips run under 9 s): the phone's screen is mostly still, so a keyframe a second spent half the budget on repeats.
  gop=${CARD_GOP:-300}
else
  # 1080 scene pixels become 720, so the site's 1512-wide tall frame is 1008 x 1280.
  shape="scale=-2:1280:flags=lanczos"
  gop=30
fi
# setparams names the primaries and the transfer on the frames: ffmpeg 9 takes them from there and drops the output flags for those two.
colour="scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"
tags="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
mkdir -p "$out"
$ffmpeg -loglevel error -y -framerate 30 -i "$frames/f%05d.png" -vf "$shape,$colour" -c:v libx265 -tag:v hvc1 -crf "${HEVC_CRF:-27}" -preset slow -g "$gop" $tags -x265-params log-level=error -movflags +faststart -an "$out/$name-$layout.hevc.mp4"
$ffmpeg -loglevel error -y -framerate 30 -i "$frames/f%05d.png" -vf "$shape,$colour" -c:v libx264 -profile:v high -crf "${H264_CRF:-25}" -preset slow -g "$gop" $tags -movflags +faststart -an "$out/$name-$layout.h264.mp4"
# The still: still.mjs cuts the same band from the frame and writes the site's lossless WebP master; the site's build makes the served sizes.
node "$(dirname "$0")/still.mjs" "$frames/$(printf 'f%05d.png' "$still")" "$out/$name-$layout.webp" "$layout"
