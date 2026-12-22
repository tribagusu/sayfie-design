#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-board ;;
    "12a "*) echo 12a-placed-fill ;;
    "12b "*) echo 12b-placed-no-empty-area ;;
    "12c "*) echo 12c-page-full-and-placed ;;
    "12d "*) echo 12d-adding ;;
    "12e "*) echo 12e-couldnt-add ;;
    "12f "*) echo 12f-empty ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
