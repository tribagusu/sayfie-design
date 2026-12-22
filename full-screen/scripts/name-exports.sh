#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-board ;;
    "F1 "*) echo F1-portrait-playing ;;
    "F2 "*) echo F2-portrait-paused ;;
    "F3 "*) echo F3-portrait-16x9-paused ;;
    "F4a "*) echo F4a-landscape-playing ;;
    "F4b "*) echo F4b-landscape-paused ;;
    "F5 "*) echo F5-at-the-end ;;
    "F6 "*) echo F6-loading ;;
    "F7 "*) echo F7-couldnt-play ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
