#!/bin/zsh
# Rebuild assets/fie-cutout.png from the generated concept sheet (read only; the source is never modified).
set -e
ROOT="${0:A:h:h:h}"; cd "$ROOT"
SHEET="${1:-/Users/agent/biz/sayfie/design/rafie-3d/concepts/rafie-character-sheet-v4.png}"
mkdir -p checks/scratch/mc; export TMPDIR="$ROOT/checks/scratch" CLANG_MODULE_CACHE_PATH="$ROOT/checks/scratch/mc"
/usr/bin/swiftc -O -module-cache-path "$CLANG_MODULE_CACHE_PATH" -o checks/scratch/cutout src/tools/cutout.swift
checks/scratch/cutout "$SHEET" assets/fie-cutout.png
