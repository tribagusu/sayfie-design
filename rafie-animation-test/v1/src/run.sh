#!/bin/sh
# Repeatable build for rafie-animation-test/v1. Requires: ffmpeg, swiftc (Xcode command line tools),
# a python with numpy+scipy (default: the local mlx-whisper pipx venv), Google Chrome for the boards.
# Nothing here uses the network.
set -e
cd "$(dirname "$0")"
PY="${PY:-/Users/agent/Library/Application Support/pipx/venvs/mlx-whisper/bin/python}"
swiftc -O vision_mask.swift -o /tmp/vision_mask      # Apple Vision subject mask tool
"$PY" -I extract.py /tmp/vision_mask                  # references/native, masks, upscaled-2x
"$PY" -I glasses.py                                   # *-CHARCOAL-GLASSES-EDIT.png variants
"$PY" -I composite.py                                 # test-stills/*.png + checks/*-guides.png
"$PY" -I boards.py                                    # references/clean-reference-board.png, review-board.png
"$PY" -I verify.py                                    # checks/verify-report.json
"$PY" -I manifest.py                                 # ../manifest.json
