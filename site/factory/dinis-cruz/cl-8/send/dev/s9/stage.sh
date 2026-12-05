#!/usr/bin/env bash
# Build a v0.1.2 candidate in a scratch directory: release v0.1.1 at 1c9056b, plus send/send-secret.js and
# tests/server-real.mjs from this folder. Usage: bash stage.sh <clone of SGit-AI__Website__Send__API> <out dir>
set -euo pipefail
src="$1/releases/v0.1.1"; out="$2"; here="$(cd "$(dirname "$0")" && pwd)"
[ "$(git -C "$1" rev-parse --short=7 HEAD)" = "1c9056b" ] || { echo "the clone must be at 1c9056b"; exit 1; }
rm -rf "$out"; mkdir -p "$out"; cp -r "$src/." "$out/"
cp "$here/send-secret.js" "$out/send/send-secret.js"
cp "$here/server-real.mjs" "$out/tests/server-real.mjs"
echo "staged at $out"
