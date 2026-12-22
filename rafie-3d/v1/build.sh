#!/bin/zsh
# Reproduce Rafie v1: compile the procedural SceneKit builder and render everything.
# Uses only Apple's installed toolchain (/usr/bin/swiftc, SceneKit, Metal). No network.
# All caches and temp files stay inside this folder.
#
#   zsh build.sh            final quality (about 1-3 minutes on an M1)
#   zsh build.sh --draft    coarser meshes for quick iteration
#   zsh build.sh --hero-only
set -e
HERE="${0:A:h}"
cd "$HERE"
mkdir -p .build .tmp .swift-module-cache
export TMPDIR="$HERE/.tmp"
export CLANG_MODULE_CACHE_PATH="$HERE/.swift-module-cache"
/usr/bin/swiftc -O -parse-as-library \
  -module-cache-path "$HERE/.swift-module-cache" \
  -o .build/build_rafie \
  build_rafie.swift src/*.swift
./.build/build_rafie --out "$HERE" "$@"
