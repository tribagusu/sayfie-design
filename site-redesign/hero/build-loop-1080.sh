#!/bin/sh
# Builds the hero scene's loop at 1080p from HeyGen try 4 after HeyGen's upscaler (try4-1080/scene.mp4) and the real Full take screenshot.
# build-loop.sh with every scene coordinate times 1080 / 768. Usage: sh build-loop-1080.sh <work dir> <out dir>
# The loop: the whole clip (still, head, hand, still), then 16 eased in-between frames from the last pose
# back to the first, so the last frame flows into the first. The phone's screen is the real screenshot with
# its script scrolling one period (6 lines, 630 px) per loop, so the text is in the same place at both ends.
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
WORK=$1
OUT=$2
SRC="$HERE/try4-1080/scene.mp4"
SHOT=/Users/agent/biz/sayfie/design/site-screens/app/home-hero-full-take.png
MORPH=16
mkdir -p "$WORK/f" "$WORK/m" "$WORK/lf" "$OUT"
rm -f "$WORK"/f/* "$WORK"/m/* "$WORK"/lf/*

# 1. Every frame of the clip, once (no duplicates from a frame rate filter).
ffmpeg -v error -y -i "$SRC" -fps_mode passthrough "$WORK/f/f_%03d.png"
COUNT=$(ls "$WORK/f" | wc -l | tr -d ' ')
LAST=$(printf '%03d' "$COUNT")

# 2. In-between frames from the last pose to the first, motion compensated, 50 steps.
cp "$WORK/f/f_$LAST.png" "$WORK/m/m_0.png"
cp "$WORK/f/f_$LAST.png" "$WORK/m/m_1.png"
cp "$WORK/f/f_001.png" "$WORK/m/m_2.png"
cp "$WORK/f/f_001.png" "$WORK/m/m_3.png"
ffmpeg -v error -y -framerate 1 -i "$WORK/m/m_%d.png" \
  -vf "minterpolate=fps=50:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none" "$WORK/m/i_%03d.png"

# 3. The loop's frame list: the clip, then MORPH eased frames (smoothstep) of the return.
n=0
i=1
while [ "$i" -le "$COUNT" ]; do
  ln -s "$WORK/f/f_$(printf '%03d' "$i").png" "$WORK/lf/l_$(printf '%03d' "$n").png"
  n=$((n + 1)); i=$((i + 1))
done
k=1
while [ "$k" -le "$MORPH" ]; do
  idx=$(awk -v k="$k" -v m="$MORPH" 'BEGIN { x = k / (m + 1); f = x * x * (3 - 2 * x); printf "%03d", 51 + int(50 * f + 0.5) }')
  ln -s "$WORK/m/i_$idx.png" "$WORK/lf/l_$(printf '%03d' "$n").png"
  n=$((n + 1)); k=$((k + 1))
done
N=$n

# 4. The screen: the screenshot without its script (morphological opening), the script as a mask,
#    one period of it (lines 2 to 7, pitch 105 px) stacked four times, the app's top and bottom fades.
E="erosion,erosion,erosion,erosion,erosion,erosion,erosion,erosion,erosion,erosion"
D="dilation,dilation,dilation,dilation,dilation,dilation,dilation,dilation,dilation,dilation"
ffmpeg -v error -y -i "$SHOT" -filter_complex "[0:v]format=gbrp,split[a][b];[b]crop=846:900:360:380,${E},${D}[op];[a][op]overlay=360:380,format=rgb24" -frames:v 1 "$WORK/bg.png"
ffmpeg -v error -y -i "$SHOT" -i "$WORK/bg.png" -filter_complex "[0:v]format=gbrp[a];[1:v]format=gbrp[b];[a][b]blend=all_mode=subtract,format=rgb24" -frames:v 1 "$WORK/tophat.png"
# The camera picture behind the script, darker: the app's Darkness at 0.95 where the screenshot was taken at 0.85,
# so the picture keeps a third of its light (0.05 / 0.15). The status bar, the timer and the buttons keep theirs.
K=0.33
CHROME="lt(Y,150)+between(X,40,190)*between(Y,225,375)+between(X,485,725)*between(Y,225,335)+between(X,485,725)*between(Y,1655,1990)+between(X,270,730)*between(Y,2225,2475)"
KEEP="gt(${CHROME},0)*clip((max(max(r(X,Y),g(X,Y)),b(X,Y))-60)/80,0,1)"
ffmpeg -v error -y -i "$WORK/bg.png" -vf "format=gbrp,geq=r='r(X,Y)*(${K}+(1-${K})*${KEEP})':g='g(X,Y)*(${K}+(1-${K})*${KEEP})':b='b(X,Y)*(${K}+(1-${K})*${KEEP})',format=rgb24" -frames:v 1 "$WORK/bgd.png"
ffmpeg -v error -y -i "$WORK/tophat.png" -vf "crop=700:630:430:600,format=gray,lut=y='clip((val-24)*255/200,0,255)'" -frames:v 1 "$WORK/tile.png"
ffmpeg -v error -y -i "$WORK/tile.png" -i "$WORK/tile.png" -i "$WORK/tile.png" -i "$WORK/tile.png" -filter_complex "vstack=inputs=4" -frames:v 1 "$WORK/strip.png"
ffmpeg -v error -y -f lavfi -i "color=black:s=700x1150,format=gray,geq=lum='255*min(1,Y/135)*min(1,(1149-Y)/42)'" -frames:v 1 "$WORK/fade.png"
ffmpeg -v error -y -f lavfi -i "color=black:s=392x864,format=gray,geq=lum='255*lte(hypot(max(44-X,0)+max(X-347,0),max(44-Y,0)+max(Y-819,0)),44)',scale=138:304:flags=area" -frames:v 1 "$WORK/rmask.png"

# 5. The master: the white globe by the lamp removed, the screen on the phone (x 520, y 384, 138 x 304).
ffmpeg -v error -y -framerate 24 -i "$WORK/lf/l_%03d.png" \
  -loop 1 -framerate 24 -i "$WORK/bgd.png" -loop 1 -framerate 24 -i "$WORK/strip.png" \
  -loop 1 -framerate 24 -i "$WORK/fade.png" -loop 1 -framerate 24 -i "$WORK/rmask.png" \
  -f lavfi -i "color=white:s=700x1150:r=24" -filter_complex "
[2:v]format=gray,crop=700:1150:0:'455+630*n/${N}'[txt];
[3:v]format=gray[fd];
[txt][fd]blend=all_mode=multiply[al];
[5:v]format=rgb24[wh];
[wh][al]alphamerge[tx];
[1:v][tx]overlay=430:425,scale=138:304:flags=lanczos,format=rgb24[scr];
[4:v]format=gray[rm];
[scr][rm]alphamerge[scra];
[0:v]delogo=x=534:y=180:w=164:h=164[clean];
[clean][scra]overlay=520:384:shortest=1,format=yuv420p[out]" \
  -map "[out]" -frames:v "$N" -r 24 -an -c:v libx264 -crf 16 -preset slow "$OUT/hero-scene-master.mp4"

# 6. The web cuts and the posters: 1920 x 1098 for a desktop, 1280 x 732 for a phone, both 1280 / 732, with square pixels (the master is 1890 x 1080, so a plain scale would tag them 1922 and 1281 wide).
for W in 1920 1280; do
  H=$((W * 732 / 1280))
  ffmpeg -v error -y -i "$OUT/hero-scene-master.mp4" -vf "scale=${W}:${H}:flags=lanczos,setsar=1" -an -c:v libx264 -preset veryslow -crf "${H264_CRF:-27}" -pix_fmt yuv420p -movflags +faststart "$OUT/hero-scene-${W}.h264.mp4"
  ffmpeg -v error -y -i "$OUT/hero-scene-master.mp4" -vf "scale=${W}:${H}:flags=lanczos,setsar=1" -an -c:v libx265 -preset slow -crf "${HEVC_CRF:-29}" -tag:v hvc1 -pix_fmt yuv420p -movflags +faststart -x265-params log-level=error "$OUT/hero-scene-${W}.hevc.mp4"
  ffmpeg -v error -y -i "$OUT/hero-scene-master.mp4" -vf "scale=${W}:${H}:flags=lanczos,setsar=1" -frames:v 1 -q:v 5 "$OUT/hero-scene-poster-${W}.jpg"
done
echo "frames in the clip: $COUNT, in the loop: $N"
ls -l "$OUT"
