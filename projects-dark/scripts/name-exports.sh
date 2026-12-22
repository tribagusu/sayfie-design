#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under readable names, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-components ;;
    "01 Projects") echo 01-projects ;;
    "01b Projects, empty (first launch)") echo 01b-projects-empty ;;
    "01b-alt"*) echo 01b-alt-projects-empty-centred ;;
    "02 New script"*) echo 02-new-script ;;
    "03a "*) echo 03a-script-short ;;
    "03b-A "*) echo 03b-A-long-keyboard-down ;;
    "03b-B "*) echo 03b-B-long-keyboard-down ;;
    "03b-C "*) echo 03b-C-long-keyboard-down ;;
    "03b-D "*) echo 03b-D-long-keyboard-down ;;
    "03c-A "*) echo 03c-A-long-keyboard-up ;;
    "03c-B "*) echo 03c-B-long-keyboard-up ;;
    "03c-C "*) echo 03c-C-long-keyboard-up ;;
    "03c-D "*) echo 03c-D-long-keyboard-up ;;
    "03d "*) echo 03d-script-notes-and-footer ;;
    "03e "*) echo 03e-script-deleted ;;
    "04a "*) echo 04a-primer-asking ;;
    "04b "*) echo 04b-primer-switched-off ;;
    "05a "*) echo 05a-projects-ax5 ;;
    "05b "*) echo 05b-projects-empty-ax5 ;;
    "05c "*) echo 05c-script-ax5 ;;
    "05d "*) echo 05d-primer-ax5 ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
