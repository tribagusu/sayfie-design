#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 "*) echo 00-board ;;
    "01 "*) echo 01-full-take-ready ;;
    "02 "*) echo 02-full-take-five-tiles-dual-free ;;
    "03 "*) echo 03-size-open ;;
    "04 "*) echo 04-speed-open ;;
    "05 "*) echo 05-darkness-open ;;
    "06 "*) echo 06-box-resized-with-handle ;;
    "07 "*) echo 07-dual-on ;;
    "08 "*) echo 08-full-take-recording ;;
    "09 "*) echo 09-microphone-menu ;;
    "09b "*) echo 09b-microphone-menu-built-in-only ;;
    "10 "*) echo 10-camera-settings-from-more-full-take ;;
    "10b "*) echo 10b-camera-settings-from-more-split-take ;;
    "11 "*) echo 11-split-take-nothing-recorded ;;
    "12 "*) echo 12-split-take-sentence-saved ;;
    "13 "*) echo 13-split-take-play-all-and-finish ;;
    "14 "*) echo 14-split-take-tool-open ;;
    "15 "*) echo 15-split-take-clip-recording ;;
    "16 "*) echo 16-landscape-full-take-darkness ;;
    "17 "*) echo 17-landscape-split-take-saved ;;
    "18 "*) echo 18-iphone-se-split-take-old-words ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
