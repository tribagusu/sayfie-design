#!/bin/sh
# Overviews for the founder (ffmpeg): every screen 400 wide, one row per group; the tall AX5 frames are left out (see their own exports).
set -e
cd "$(dirname "$0")/../exports"
F="-loglevel error -y"
row() { out=$1; shift; n=$#; args=""; fl=""; i=0
  for f in "$@"; do args="$args -i $f"; fl="$fl[$i]scale=400:-2,pad=410:866:0:0:0x0E0E0E[v$i];"; i=$((i+1)); done
  ins=""; i=0; while [ $i -lt $n ]; do ins="$ins[v$i]"; i=$((i+1)); done
  ffmpeg $F $args -filter_complex "${fl}${ins}hstack=$n" "$out"; }
row overview-1-projects-settings.png 01-projects-gear.png 02a-settings-welcome-month.png 02b-settings-free.png 02c-settings-pro.png 02d-settings-month-pending-approval.png 02e-settings-unknown-try-again.png 02f-settings-free-restoring.png 02g-settings-restore-nothing-found.png 02h-settings-restore-found-pro.png 02j-settings-later-12b-layout-only.png
row overview-2-get-pro.png 03a-get-pro-loading-price.png 03b-get-pro-ready-welcome-month.png 03c-get-pro-ready-free.png 03d-get-pro-offline.png 03e-get-pro-purchases-turned-off.png 03f-get-pro-purchasing.png 03g-get-pro-purchased.png 03h-get-pro-failed.png 03i-get-pro-pending.png 03j-get-pro-nothing-to-restore.png 03k-get-pro-restored.png 03m-get-pro-code-worked.png 03l-get-pro-ax5-screen.png
row overview-3-pro-moments.png 04a-dual-pro-sheet-get-pro.png 04b-captions-short-pane-get-pro.png 04c-cover-style-sheet-get-pro.png 05a-export-welcome-month-month-line.png 05b-export-free-month-made-take.png 06a-edit-page-month-outlined-tags.png 06b-edit-page-free-filled-tags.png 06c-camera-month-dual-outlined.png 06d-camera-free-dual-filled.png 06e-captions-pane-month-first-touch-line.png
row overview-4-day-31-take-limit.png 07a-projects-day-31-card.png 07b-summary-with-numbers.png 07c-summary-zero-use.png 07d-projects-day-31-zero-use.png 07e-projects-pro-is-on-card.png 08a-camera-free-9-minute-notice-get-pro.png 08b-take-limit-sheet.png 08c-split-take-settings-free-tight-cuts.png 08d-split-take-settings-month-tight-cuts.png
echo "overviews made"
