#!/bin/zsh
# Before/after face crops: v2 (../v2/talking-sample-v2.mp4) vs v3 (an MP4 or a folder of rendered PNG frames).
# usage: src/pairs.sh <v3.mp4|framesDir> <out.png> <frame> [frame...]   (frames 0-161 = shot 1, 162-299 = shot 2)
# Order in each row: v2 on the left, v3 on the right (no text labels; ffmpeg here has no drawtext).
set -e
V2=$1; OUT=$2; shift 2
TMP=$(mktemp -d)
crop() { (( $1 < 162 )) && echo "crop=440:400:390:860" || echo "crop=500:440:350:800"; }
i=0
for f in "$@"; do
  c=$(crop $f)
  ffmpeg -v error -y -i ../v2/talking-sample-v2.mp4 -vf "select=eq(n\,$f),$c,scale=440:-1" -frames:v 1 $TMP/a$i.png
  if [[ -d $V2 ]]; then ffmpeg -v error -y -i $V2/f$(printf %04d $f).png -vf "$c,scale=440:-1" $TMP/b$i.png
  else ffmpeg -v error -y -i $V2 -vf "select=eq(n\,$f),$c,scale=440:-1" -frames:v 1 $TMP/b$i.png; fi
  ffmpeg -v error -y -i $TMP/a$i.png -i $TMP/b$i.png -filter_complex "[0]pad=448:ih:0:0:black[x];[x][1]hstack,pad=iw:ih+8:0:8:0x111111" $TMP/p$i.png
  i=$((i+1))
done
ins=(); for ((k=0;k<i;k++)); do ins+=(-i $TMP/p$k.png); done
ffmpeg -v error -y "${ins[@]}" -filter_complex "vstack=inputs=$i" $OUT 2>/dev/null || cp $TMP/p0.png $OUT
rm -rf $TMP; echo wrote $OUT
