#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 "*) echo 00-board ;;
    "01a "*) echo 01a-camera-dual-ready-xr ;;
    "01b "*) echo 01b-camera-dual-ready-iphone-13-lens-left ;;
    "02 "*) echo 02-camera-switching-to-two-cameras ;;
    "03 "*) echo 03-camera-dual-recording ;;
    "04 "*) echo 04-camera-dual-warm-and-low-on-space ;;
    "05a "*) echo 05a-camera-sideways-lens-left-ready ;;
    "05b "*) echo 05b-camera-sideways-lens-left-recording ;;
    "06 "*) echo 06-edit-page-dual-take ;;
    "07a "*) echo 07a-layout-pane-window-after-tap-bottom-right ;;
    "07b "*) echo 07b-layout-pane-dragging ;;
    "08a "*) echo 08a-layout-pane-split-face-below ;;
    "08b "*) echo 08b-edit-page-sideways-split-face-right ;;
    "09 "*) echo 09-layout-pane-on-free ;;
    "10a "*) echo 10a-edit-page-back-camera-stopped-early ;;
    "10b "*) echo 10b-takes-page-dual-badge ;;
    "11 "*) echo 11-iphone-se-dual-ready ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
