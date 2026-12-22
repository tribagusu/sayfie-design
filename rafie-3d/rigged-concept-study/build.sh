#!/bin/zsh
# Compile + run the Rafie (Claude version) builder. Needs only /usr/bin/swiftc, SceneKit and Metal. No network.
#   zsh build.sh [--stage head|full] [--draft]
set -e
HERE="${0:A:h}"
cd "$HERE"
mkdir -p render-cache/mc
export TMPDIR="$HERE/render-cache" CLANG_MODULE_CACHE_PATH="$HERE/render-cache/mc"
/usr/bin/swiftc -O -module-cache-path "$HERE/render-cache/mc" -o render-cache/rafie_build src/*.swift
./render-cache/rafie_build --out "$HERE" "$@"
