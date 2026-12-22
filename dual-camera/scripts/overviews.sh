#!/bin/sh
# The two overviews for the founder, side by side (ffmpeg): portrait frames 400 wide, landscape 800 wide.
set -e
cd "$(dirname "$0")/../exports"
F="-loglevel error -y"
row() { # out, files...
  out=$1; shift; n=$#; args=""; fl=""; i=0
  for f in "$@"; do args="$args -i $f"; fl="$fl[$i]scale=400:-2,pad=400:866:0:0:black[v$i];"; i=$((i+1)); done
  ins=""; i=0; while [ $i -lt $n ]; do ins="$ins[v$i]"; i=$((i+1)); done
  ffmpeg $F $args -filter_complex "${fl}${ins}hstack=$n" "$out"
}
row /tmp/dualcam-work/ov1.png 01a-camera-dual-ready-xr.png 01b-camera-dual-ready-iphone-13-lens-left.png 02-camera-switching-to-two-cameras.png 03-camera-dual-recording.png 04-camera-dual-warm-and-low-on-space.png 11-iphone-se-dual-ready.png
row /tmp/dualcam-work/ov2.png 06-edit-page-dual-take.png 07a-layout-pane-window-after-tap-bottom-right.png 07b-layout-pane-dragging.png 08a-layout-pane-split-face-below.png 09-layout-pane-on-free.png 10a-edit-page-back-camera-stopped-early.png
row /tmp/dualcam-work/ov3.png 08b-edit-page-sideways-split-face-right.png 10b-takes-page-dual-badge.png
ffmpeg $F -i /tmp/dualcam-work/ov3.png -vf "pad=2400:866:0:0:0x0E0E0E" /tmp/dualcam-work/ov3p.png
ffmpeg $F -i /tmp/dualcam-work/ov1.png -i /tmp/dualcam-work/ov2.png -i /tmp/dualcam-work/ov3p.png -filter_complex "[0]pad=2400:890:0:0:0x0E0E0E[a];[1]pad=2400:890:0:0:0x0E0E0E[b];[a][b][2]vstack=3" overview-portrait.png
ffmpeg $F -i 05a-camera-sideways-lens-left-ready.png -i 05b-camera-sideways-lens-left-recording.png -filter_complex "[0]scale=800:-2,pad=816:370:0:0:0x0E0E0E[a];[1]scale=800:-2[b];[a][b]hstack=2" overview-landscape.png
echo "overviews made"
