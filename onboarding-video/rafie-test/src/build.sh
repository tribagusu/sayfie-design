#!/bin/zsh
# Rafie test 01 for the Sayfie onboarding video: rebuilds every PNG in design/onboarding-video/rafie-test/ from src/.
# Local only: node, Google Chrome (headless, throwaway profiles in work/), ffmpeg. No network, nothing installed, no accounts.
#   1. src/screen.mjs           the Record screen (onboarding mockup code) -> src/build/screen.js
#   2. stage.html?view=preview  his selfie for the phone's camera preview, per background -> src/build/preview-<bg>.png
#   3. stage.html?bg=<bg>       the still, 1080 x 1920 page, cropped to 1080 x 1440 (3:4) -> test-01-show-phone-<bg>.png
#   4. the chosen background is copied to test-01-show-phone.png (CHOSEN=airport|dark, default airport)
#   5. src/page.mjs + Chrome    onboarding page 1 on the XR at 2x -> test-01-phone-size.png
#   6. ffmpeg                   a square crop at actual pixels around the hand and phone -> test-01-crop-hand.png
set -e
cd "$(dirname "$0")/.."
CHOSEN=${CHOSEN:-airport}
CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
mkdir -p work src/build
node src/screen.mjs
for bg in airport dark; do
  rm -rf work/pv-$bg work/main-$bg
  JOBS=1 node src/tools/render.mjs "src/stage.html?view=preview&bg=$bg" work/pv-$bg 15 > /dev/null
  # the phone screen's 414 x 896 shape out of the 1080 x 1920 page, centred
  ffmpeg -v error -y -i work/pv-$bg/f0015.png -vf "crop=887:1920:96:0" src/build/preview-$bg.png
  JOBS=1 node src/tools/render.mjs "src/stage.html?bg=$bg" work/main-$bg 15 > /dev/null
  ffmpeg -v error -y -i work/main-$bg/f0015.png -vf "crop=1080:1440:0:0" test-01-show-phone-$bg.png
done
cp test-01-show-phone-$CHOSEN.png test-01-show-phone.png
# hand crop: 600 x 600 at actual pixels, centred on the hand and the lower half of the phone (from the frame's metadata)
CROP=$(node -e '
  const m = JSON.parse(require("fs").readFileSync("work/main-'$CHOSEN'/meta.json", "utf8"))["15"].phone, S = 600;
  const cx = (m.cx + m.wrist[0]) / 2, cy = (m.cy + m.wrist[1]) / 2 + 40;
  const x = Math.round(Math.min(1080 - S, Math.max(0, cx - S / 2))), y = Math.round(Math.min(1440 - S, Math.max(0, cy - S / 2)));
  console.log(`crop=${S}:${S}:${x}:${y}`);')
ffmpeg -v error -y -i test-01-show-phone.png -vf "$CROP" test-01-crop-hand.png
echo "hand crop: $CROP"
node src/page.mjs ../../test-01-show-phone.png
rm -rf work/chrome-page
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=414,896 \
  --allow-file-access-from-files --no-first-run --no-default-browser-check --disable-extensions --disable-background-networking \
  --disable-component-update --disable-sync --virtual-time-budget=5000 --user-data-dir="$PWD/work/chrome-page" \
  --screenshot="$PWD/test-01-phone-size.png" "file://$PWD/src/build/page-xr.html" 2> /dev/null
rm -rf work/chrome-*(N)
sips -g pixelWidth -g pixelHeight test-01-*.png | grep -v '^$'
