#!/bin/sh
# Copies the pen exports (named by node id) to exports/ under the names of ux.md section 16, using the MAP lines of exall.js.
# usage: sh name-exports.sh <map.txt> <dir with id.png files> <exports dir>
MAP="$1"; SRC="$2"; DST="$3"
name_for() {
  case "$1" in
    "00 Board"*) echo 00-board ;;
    "00b Board"*) echo 00b-parts ;;
    "T1 "*) echo T1-offer ;;
    "T2 "*) echo T2-offer-making ;;
    "T3 "*) echo T3-offer-failed ;;
    "T4 "*) echo T4-day-one-and-takes ;;
    "T5 "*) echo T5-today-is-day-30 ;;
    "T6 "*) echo T6-take-menu ;;
    "T7 "*) echo T7-day-one-menu ;;
    "T8 "*) echo T8-replace-confirmation ;;
    "T9 "*) echo T9-delete-day-one-confirmation ;;
    "T10 "*) echo T10-select-mode ;;
    "T11 "*) echo T11-day-one-no-takes ;;
    "T12 "*) echo T12-project-delete-confirmation ;;
    "T13 "*) echo T13-takes-ax5 ;;
    "T13b "*) echo T13b-takes-ax5-scrolled ;;
    "C1 "*) echo C1-compare-large-label ;;
    "C2 "*) echo C2-compare-small-labels-line ;;
    "C3 "*) echo C3-compare-split ;;
    "C4a "*) echo C4a-compare-landscape-sequence ;;
    "C4b "*) echo C4b-compare-landscape-split ;;
    "C5 "*) echo C5-compare-take-picker ;;
    "C6 "*) echo C6-compare-trim-held ;;
    "C7 "*) echo C7-compare-line-keyboard ;;
    "C8 "*) echo C8-compare-loading ;;
    "C9 "*) echo C9-compare-ax5 ;;
    "C9b "*) echo C9b-compare-ax5-scrolled ;;
    "E1a "*) echo E1a-export-free ;;
    "E1b "*) echo E1b-export-pro ;;
    "E2 "*) echo E2-export-preparing ;;
    "E2b "*) echo E2b-export-preparing-share-caption ;;
    "E3 "*) echo E3-saved-caption ;;
    "E4 "*) echo E4-export-failed ;;
    *) echo "" ;;
  esac
}
while IFS='|' read -r head name rest; do
  id=$(echo "$head" | awk '{print $2}')
  n=$(name_for "$name")
  [ -n "$n" ] && cp "$SRC/$id.png" "$DST/$n.png" && echo "$n.png <- $id"
done < "$MAP"
