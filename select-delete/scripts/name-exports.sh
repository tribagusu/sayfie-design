#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-board ;;
    "01 "*) echo 01-projects-at-rest ;;
    "02 "*) echo 02-projects-scrolled-pinned ;;
    "03 "*) echo 03-projects-select-two ;;
    "04 "*) echo 04-projects-confirmation ;;
    "05 "*) echo 05-takes-at-rest ;;
    "06 "*) echo 06-takes-scrolled-pinned ;;
    "07 "*) echo 07-takes-select-three ;;
    "08 "*) echo 08-takes-confirmation ;;
    "09a "*) echo 09a-projects-empty ;;
    "09b "*) echo 09b-takes-empty ;;
    "10a "*) echo 10a-projects-select-ax5 ;;
    "10b "*) echo 10b-takes-select-ax5 ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
