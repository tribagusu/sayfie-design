#!/bin/zsh
# Compile and run the SceneKit airport scene. Output plates go to ../../assets (final) or checks/scratch/draft (--draft).
# Needs only /usr/bin/swiftc, SceneKit and Metal. No network. Caches stay inside this project.
set -e
ROOT="${0:A:h:h:h}"
cd "$ROOT"
mkdir -p checks/scratch/mc checks/scratch/draft
export TMPDIR="$ROOT/checks/scratch" CLANG_MODULE_CACHE_PATH="$ROOT/checks/scratch/mc"
/usr/bin/swiftc -O -module-cache-path "$CLANG_MODULE_CACHE_PATH" -o checks/scratch/airport src/scene/airport.swift
if [[ "$1" == "--draft" ]]; then checks/scratch/airport checks/scratch/draft --draft
else checks/scratch/airport assets; fi
