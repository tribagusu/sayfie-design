#!/bin/bash
# heads.sh out.png expr1 expr2 ... (head close-ups)
D="$(cd "$(dirname "$0")" && pwd)"; OUT=$1; shift; FILES=()
for e in "$@"; do f="$D/../render-cache/_h_$e.png"; "$D/shot.sh" "{\"w\":420,\"h\":480,\"expr\":\"$e\",\"scale\":1.7,\"target\":[0,2.62,0],\"head\":[-14,2,0]$EXTRA}" "$f" 420 480 >/dev/null; FILES+=(-i "$f"); done
ffmpeg -loglevel error -y "${FILES[@]}" -filter_complex hstack=$# "$OUT"
