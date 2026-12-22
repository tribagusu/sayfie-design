#!/bin/zsh
# Rafie test 02 for the Sayfie onboarding video: rebuilds every test-02-*.png in design/onboarding-video/rafie-test/ from src/.
# Local only: node, Google Chrome (headless, throwaway profiles in work/), ffmpeg. No network, nothing installed, no accounts.
# Test 01 (build.sh) is untouched and still rebuilds on its own.
#   1. stage2.html?shot=preview      his selfie, closed smile and talking, for the screens inside the phone -> src/build/t02-preview*.png
#   2. src/screen2.mjs               Record, Listen and Edit from the onboarding mockup code -> src/build/screens2.js
#   3. stage2.html?shot=<shot>       each still, 1080 x 1920 page cropped to 1080 x 1440 (3:4)
#        show -> test-02-show-phone.png, practise -> test-02-practise.png, share -> test-02-share.png
#   4. ffmpeg                        a 600 x 600 crop at actual pixels around the hand and phone of page 1 -> test-02-crop-hand.png
#   5. src/page2.mjs + Chrome        onboarding pages 1 to 3 on the XR at 2x -> test-02-phone-size.png, test-02-practise-phone-size.png, test-02-share-phone-size.png
set -e
cd "$(dirname "$0")/.."
CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
mkdir -p work src/build
for m in "" talk; do
  n=t02-preview${m:+-$m}; rm -rf work/$n
  JOBS=1 node src/tools/render.mjs "src/stage2.html?shot=preview${m:+&mouth=$m}" work/$n 15 > /dev/null
  ffmpeg -v error -y -i work/$n/f0015.png -vf "crop=887:1920:96:0" src/build/$n.png
done
node src/screen2.mjs
typeset -A OUT; OUT=(show test-02-show-phone practise test-02-practise share test-02-share)
for shot in show practise share; do
  rm -rf work/t02-$shot
  JOBS=1 node src/tools/render.mjs "src/stage2.html?shot=$shot" work/t02-$shot 15 > /dev/null
  ffmpeg -v error -y -i work/t02-$shot/f0015.png -vf "crop=1080:1440:0:0" $OUT[$shot].png
done
CROP=$(node -e '
  const m = JSON.parse(require("fs").readFileSync("work/t02-show/meta.json", "utf8"))["15"].phone, S = 600;
  const cx = m.cx - 20, cy = m.cy + m.h / 2 - 250;
  const x = Math.round(Math.min(1080 - S, Math.max(0, cx - S / 2))), y = Math.round(Math.min(1440 - S, Math.max(0, cy - S / 2)));
  console.log(`crop=${S}:${S}:${x}:${y}`);')
ffmpeg -v error -y -i test-02-show-phone.png -vf "$CROP" test-02-crop-hand.png
echo "hand crop: $CROP"
typeset -A PAGE; PAGE=(1 test-02-show-phone 2 test-02-practise 3 test-02-share)
for n in 1 2 3; do
  node src/page2.mjs $n ../../$PAGE[$n].png
  out=$( [ $n = 1 ] && echo test-02-phone-size || echo $PAGE[$n]-phone-size )
  rm -rf work/chrome-page2
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=414,896 \
    --allow-file-access-from-files --no-first-run --no-default-browser-check --disable-extensions --disable-background-networking \
    --disable-component-update --disable-sync --virtual-time-budget=5000 --user-data-dir="$PWD/work/chrome-page2" \
    --screenshot="$PWD/$out.png" "file://$PWD/src/build/page2-xr-$n.html" 2> /dev/null
done
rm -rf work/chrome-*(N)
sips -g pixelWidth -g pixelHeight test-02-*.png | grep -v '^$'
