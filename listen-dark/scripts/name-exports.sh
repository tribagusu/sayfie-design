#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-board ;;
    "01 "*) echo 01-listen-at-rest ;;
    "02 "*) echo 02-listen-playing ;;
    "03 "*) echo 03-listen-finished ;;
    "04 "*) echo 04-listen-voice-notice ;;
    "04-alt "*) echo 04-alt-listen-notice-in-dock ;;
    "05 "*) echo 05-voice-picker ;;
    "06a "*) echo 06a-voice-guide-missing ;;
    "06b "*) echo 06b-voice-guide-ready ;;
    "07 "*) echo 07-sentence-editor ;;
    "08 "*) echo 08-projects-no-gear ;;
    "09a "*) echo 09a-listen-ax5 ;;
    "09b "*) echo 09b-voice-picker-ax5 ;;
    "09c "*) echo 09c-sentence-editor-ax5 ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
