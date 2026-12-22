#!/bin/zsh
# v3: cut the matched v2/v3 crops for src/before-after.html from the two encoded MP4s, then render the comparison PNG.
# usage: zsh src/cmp.sh     (run from the v3 folder; checks/opening-v2-v3.csv holds the heights shown in the labels)
set -e
mkdir -p work/cmp
for v in v2 v3; do
  src=$([[ $v == v2 ]] && echo ../v2/talking-sample-v2.mp4 || echo talking-sample-v3.mp4)
  for f in 32 98 121 146 227 233 260 117; do
    (( f < 162 )) && c="crop=520:600:350:780,scale=300:346" || c="crop=600:692:310:720,scale=300:346"
    ffmpeg -v error -y -i $src -vf "select=eq(n\,$f),$c" -frames:v 1 work/cmp/$v-$f.png
  done
  for f in 98 227; do ffmpeg -v error -y -i $src -vf "select=eq(n\,$f),scale=390:693" -frames:v 1 work/cmp/$v-phone-$f.png; done
done
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files \
  --user-data-dir=$PWD/work/chrome-contact --window-size=2600,1730 --screenshot=$PWD/v2-v3-mouth-comparison.png file://$PWD/src/before-after.html 2>/dev/null
rm -rf work/chrome-contact; echo wrote v2-v3-mouth-comparison.png
