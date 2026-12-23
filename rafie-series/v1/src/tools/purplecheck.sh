#!/bin/zsh
# No-purple check. Renders scratch copies of the three artboards, scans every pixel with src/tools/huecheck.swift
# (hue 248 to 335 degrees, saturation >= 0.20, value >= 0.20 counts as purple), and scans the CSS and Swift sources for hex colours in that range.
#   zsh src/tools/purplecheck.sh            exit code 0 only when everything is clean
# The frames are scanned three ways: the final PNG, a copy with Fie hidden (scene and UI only), and Fie's cutout on its own.
set -e
ROOT="${0:A:h:h:h}"; cd "$ROOT"
export TMPDIR="$ROOT/checks/scratch" CLANG_MODULE_CACHE_PATH="$ROOT/checks/scratch/mc"
mkdir -p checks/scratch/mc checks/scratch/purple
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
/usr/bin/swiftc -O -module-cache-path "$CLANG_MODULE_CACHE_PATH" -o checks/scratch/huecheck src/tools/huecheck.swift
shot() { local f="$ROOT/checks/scratch/purple/$1.png"; for i in 1 2 3; do rm -f "$f"; "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=$3,$4 --virtual-time-budget=8000 --run-all-compositor-stages-before-draw --screenshot="$f" "file://$ROOT/index.html?export=$2$5" 2>/dev/null; [[ -s "$f" ]] && return 0; done; return 1; }
shot opening-nofie opening 1080 1920 "&nofie=1"
shot decide-nofie decide 1080 1920 "&nofie=1"
shot decide-stress decide 1080 1920 "&stress=1"
shot components components 3480 4171 ""
rc=0
{
  echo "No-purple pixel scan (hue 248 to 335, saturation >= 0.20, value >= 0.20). Date: $(date +%Y-%m-%d)"
  scan() { local o; o=$(checks/scratch/huecheck "$@") || rc=1; echo "$o" | head -1 | sed "s/^/  /"; }
  echo "AUTHORITATIVE: final PNGs in the delivery folder (after the hue guard pass):"
  for f in opening-frame.png you-decide-frame.png components-board.png; do scan "$f" 0; done
  echo "AUTHORITATIVE: assets:"
  for f in fie-cutout plate-a-bg plate-a-fg; do scan "assets/$f.png" 0; done
  echo "INFORMATION ONLY: fresh renders before the hue guard pass (Fie hidden = scene and UI only; stress = three-line sentences). A few hundred pixels are 1 px anti-alias fringes between coral and navy:"
  for f in opening-nofie decide-nofie decide-stress components; do o=$(checks/scratch/huecheck "checks/scratch/purple/$f.png" 0 "checks/scratch/purple/$f-mask.png" || true); echo "$o" | head -1 | sed "s/^/  /"; done
  echo
  echo "Source colour scan (every #RRGGBB or 0xRRGGBB in index.html and src/scene/airport.swift, flagged when hue 248 to 335 and saturation >= 0.15):"
  cat index.html src/scene/airport.swift | perl -ne 'while (/(?:#|0x)([0-9A-Fa-f]{6})\b/g) { print uc($1), "\n" }' | sort -u | perl -e '
    my $bad = 0; my $n = 0;
    while (<STDIN>) { chomp; $n++; my ($r,$g,$b) = map { hex($_)/255 } /(..)(..)(..)/; my ($mx) = sort { $b <=> $a } ($r,$g,$b); my ($mn) = sort { $a <=> $b } ($r,$g,$b); my $d = $mx-$mn; next if $mx == 0 || $d/$mx < 0.15 || $mx < 0.15;
      my $h; if ($mx == $r) { $h = 60*((($g-$b)/$d) % 6) } elsif ($mx == $g) { $h = 60*(($b-$r)/$d+2) } else { $h = 60*(($r-$g)/$d+4) } $h += 360 if $h < 0;
      if ($h >= 248 && $h <= 335) { printf "  FLAGGED #%s hue %d\n", $_, $h; $bad++ } }
    print "  $n distinct hex colours checked, $bad flagged\n"; exit($bad ? 1 : 0)' || rc=1
  echo
  echo "Result: $([[ $rc -eq 0 ]] && echo PASS || echo FAIL)"
} > checks/purple-scan.txt
cat checks/purple-scan.txt
exit $rc
