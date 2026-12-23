#!/bin/zsh
# Rebuild the reference crops in assets/ref/ from their sources (read only). Frame numbers are 0-based at 30 fps.
set -e
ROOT="${0:A:h:h}"; cd "$ROOT"
V=../rafie-talking-sample/v4/talking-sample-v4.mp4
S=../rafie-face-study/face-body-options-v3.png
grab() { ffmpeg -v error -y -i $V -vf "select=eq(n\,$1),crop=$2,scale=480:480" -fps_mode passthrough -frames:v 1 assets/ref/$3; }
grab 84  760:760:214:634 mouth-rest-f084.png     # "Sydney!" pause, resting line (shot 1)
grab 299 860:860:110:475 mouth-smile-f299.png    # deliberate sheepish end smile (shot 2, slightly closer camera)
grab 40  760:760:205:664 mouth-open-f040.png     # speech opening on "made" (shot 1)
ffmpeg -v error -y -i $S -vf "crop=290:890:135:92" assets/ref/rafie-A-fullbody-v3crop.png   # option A, left figure
