#!/bin/bash
# Makes a start prompt complete: bash new.sh FILE adds lines-for-every-prompt.md to it, once. Run it BEFORE the session is created.
cd "$(dirname "$0")" && f=$(basename "$1") && { grep -q '^# For every new start prompt' "$f" && echo "has them" || { printf '\n---\n\n' >> "$f"; cat lines-for-every-prompt.md >> "$f"; echo added; }; }
