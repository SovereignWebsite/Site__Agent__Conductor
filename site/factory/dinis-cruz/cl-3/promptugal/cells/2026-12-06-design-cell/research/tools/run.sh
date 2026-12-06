#!/usr/bin/env bash
# Usage: bash tools/run.sh <url> <outdir>   (from the research/ folder)
set -e
NODE_PATH=$(npm root -g) node "$(dirname "$0")/measure.js" "$1" "$2" "$3"
python3 -I "$(dirname "$0")/shrink.py" "$2"/390.png "$2"/1280.png >/dev/null
