#!/bin/bash
# usage: montage.sh out.png yaw1 yaw2 ... (extra opts via $EXTRA json fragment)
D="$(cd "$(dirname "$0")" && pwd)"; OUT=$1; shift; FILES=()
for y in "$@"; do f="$D/../render-cache/_m_$y.png"; "$D/shot.sh" "{\"w\":600,\"h\":900,\"yaw\":$y$EXTRA}" "$f" 600 900 >/dev/null; FILES+=(-i "$f"); done
ffmpeg -loglevel error -y "${FILES[@]}" -filter_complex hstack=$# "$OUT"
