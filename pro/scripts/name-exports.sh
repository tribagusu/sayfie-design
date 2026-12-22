#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 "*) echo 00-board ;;
    "00b "*) echo 00b-board-summary-numbers-and-contrast ;;
    "01 "*) echo 01-projects-gear ;;
    "02a "*) echo 02a-settings-welcome-month ;;
    "02b "*) echo 02b-settings-free ;;
    "02c "*) echo 02c-settings-pro ;;
    "02d "*) echo 02d-settings-month-pending-approval ;;
    "02e "*) echo 02e-settings-unknown-try-again ;;
    "02f "*) echo 02f-settings-free-restoring ;;
    "02g "*) echo 02g-settings-restore-nothing-found ;;
    "02h "*) echo 02h-settings-restore-found-pro ;;
    "02i "*) echo 02i-settings-month-ax5-whole-page ;;
    "02j "*) echo 02j-settings-later-12b-layout-only ;;
    "03a "*) echo 03a-get-pro-loading-price ;;
    "03b "*) echo 03b-get-pro-ready-welcome-month ;;
    "03c "*) echo 03c-get-pro-ready-free ;;
    "03d "*) echo 03d-get-pro-offline ;;
    "03e "*) echo 03e-get-pro-purchases-turned-off ;;
    "03f "*) echo 03f-get-pro-purchasing ;;
    "03g "*) echo 03g-get-pro-purchased ;;
    "03h "*) echo 03h-get-pro-failed ;;
    "03i "*) echo 03i-get-pro-pending ;;
    "03j "*) echo 03j-get-pro-nothing-to-restore ;;
    "03k "*) echo 03k-get-pro-restored ;;
    "03l "*) echo 03l-get-pro-ax5-screen ;;
    "03m "*) echo 03m-get-pro-code-worked ;;
    "03n "*) echo 03n-get-pro-ax5-whole-scroll ;;
    "04a "*) echo 04a-dual-pro-sheet-get-pro ;;
    "04b "*) echo 04b-captions-short-pane-get-pro ;;
    "04c "*) echo 04c-cover-style-sheet-get-pro ;;
    "05a "*) echo 05a-export-welcome-month-month-line ;;
    "05b "*) echo 05b-export-free-month-made-take ;;
    "06a "*) echo 06a-edit-page-month-outlined-tags ;;
    "06b "*) echo 06b-edit-page-free-filled-tags ;;
    "06c "*) echo 06c-camera-month-dual-outlined ;;
    "06d "*) echo 06d-camera-free-dual-filled ;;
    "06e "*) echo 06e-captions-pane-month-first-touch-line ;;
    "07a "*) echo 07a-projects-day-31-card ;;
    "07b "*) echo 07b-summary-with-numbers ;;
    "07c "*) echo 07c-summary-zero-use ;;
    "07d "*) echo 07d-projects-day-31-zero-use ;;
    "07e "*) echo 07e-projects-pro-is-on-card ;;
    "07f "*) echo 07f-summary-ax5-whole-scroll ;;
    "08a "*) echo 08a-camera-free-9-minute-notice-get-pro ;;
    "08b "*) echo 08b-take-limit-sheet ;;
    "08c "*) echo 08c-split-take-settings-free-tight-cuts ;;
    "08d "*) echo 08d-split-take-settings-month-tight-cuts ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  if [ -n "$n" ]; then cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"; else echo "UNNAMED: $name"; fi
done < "$MAP"
