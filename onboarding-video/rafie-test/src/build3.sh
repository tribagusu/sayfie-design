#!/bin/zsh
# Rafie test 03 for the Sayfie onboarding video: rebuilds every test-03-*.png in design/onboarding-video/rafie-test/ from src/.
# Local only: node, Google Chrome (headless, throwaway profiles in work/), ffmpeg. No network, nothing installed, no accounts.
# Test 01 (build.sh) and test 02 (build2.sh) are untouched and still rebuild on their own. Round 3: hold2.js with round=3 (the thumb alone, the phone moved left).
#   1. stage2.html?shot=preview      his selfie, closed smile and talking, for the screens inside the phone -> src/build/t02-preview*.png
#   2. src/screen2.mjs               Record, Listen and Edit from the onboarding mockup code -> src/build/screens2.js
#   3. stage2.html?shot=<shot>       each still, 1080 x 1920 page cropped to 1080 x 1440 (3:4)
#        show -> test-03-show-phone.png, practise -> test-03-practise.png, share -> test-03-share.png
#   4. ffmpeg                        a 600 x 600 crop at actual pixels around the hand and phone of page 1 -> test-03-crop-hand.png
#   5. src/page2.mjs + Chrome        onboarding pages 1 to 3 on the XR at 2x -> test-03-phone-size.png, test-03-practise-phone-size.png, test-03-share-phone-size.png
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
typeset -A OUT; OUT=(show test-03-show-phone practise test-03-practise share test-03-share)
for shot in show practise share; do
  rm -rf work/t03-$shot
  JOBS=1 node src/tools/render.mjs "src/stage2.html?shot=$shot&round=3" work/t03-$shot 15 > /dev/null
  ffmpeg -v error -y -i work/t03-$shot/f0015.png -vf "crop=1080:1440:0:0" $OUT[$shot].png
done
CROP=$(node -e '
  const m = JSON.parse(require("fs").readFileSync("work/t03-show/meta.json", "utf8"))["15"].phone, S = 600;
  const cx = m.cx - 20, cy = m.cy + m.h / 2 - 250;
  const x = Math.round(Math.min(1080 - S, Math.max(0, cx - S / 2))), y = Math.round(Math.min(1440 - S, Math.max(0, cy - S / 2)));
  console.log(`crop=${S}:${S}:${x}:${y}`);')
ffmpeg -v error -y -i test-03-show-phone.png -vf "$CROP" test-03-crop-hand.png
echo "hand crop: $CROP"
# the page's Pause control (spec section 5): a 44 pt target 8 pt in from the video's bottom-trailing corner. On the 374 pt wide
# video that is x 930 to 1057 page px of the 1080 frame; the phone and the thumb must stay at least 12 pt (35 px) left of it.
for shot in show practise share; do node -e '
  const m = JSON.parse(require("fs").readFileSync("work/t03-'$shot'/meta.json", "utf8"))["15"].phone, k = 1080 / 374;
  const target = 1080 - (8 + 44) * k, edge = Math.max(m.thumbRight, m.phoneRight), gap = (target - edge) / k;
  console.log(`'$shot': phone and thumb end at x ${Math.round(edge)}, the Pause target starts at ${Math.round(target)}: gap ${gap.toFixed(1)} pt`);
  if (gap < 12) { console.error("too close to the Pause control"); process.exit(1); }'
done
typeset -A PAGE; PAGE=(1 test-03-show-phone 2 test-03-practise 3 test-03-share)
for n in 1 2 3; do
  node src/page2.mjs $n ../../$PAGE[$n].png
  out=$( [ $n = 1 ] && echo test-03-phone-size || echo $PAGE[$n]-phone-size )
  rm -rf work/chrome-page2
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=414,896 \
    --allow-file-access-from-files --no-first-run --no-default-browser-check --disable-extensions --disable-background-networking \
    --disable-component-update --disable-sync --virtual-time-budget=5000 --user-data-dir="$PWD/work/chrome-page2" \
    --screenshot="$PWD/$out.png" "file://$PWD/src/build/page2-xr-$n.html" 2> /dev/null
done
rm -rf work/chrome-*(N)
sips -g pixelWidth -g pixelHeight test-03-*.png | grep -v '^$'
