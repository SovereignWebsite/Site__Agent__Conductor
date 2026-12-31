#!/bin/bash
# after.sh: the look at the live site after a release. It only reads. The deploy does the same at GitHub; this is the second pair of eyes.
#   bash after.sh <env.sh> <version, like v0.2.80>
set -euo pipefail
. "$1"; V=$2; T=$W/after-tree
cd "$SITE"
for i in $(seq 1 60); do live=$(curl -sf --max-time 20 https://send.sgit.ai/version.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["version"])' 2>/dev/null || echo nothing); [ "$live" = "$V" ] && break; [ "$i" = 60 ] && { echo "after 15 minutes the live site says $live"; exit 1; }; sleep 15; done
echo "live: $V, $(date -u +%H:%MZ)"
git fetch -q --tags origin; [ "$(git rev-parse "$V^{commit}")" = "$(git rev-parse origin/dev)" ] || { echo "the tag $V is not the head of dev"; exit 1; }
[ -d "$T" ] || git worktree add -q --detach "$T" "$V"; cd "$T"; git checkout -q -f --detach "$V"; git clean -fdq www
python3 tools/open_tabs.py --add; python3 tools/open_tabs.py --look https://send.sgit.ai          # about two minutes
for p in / /send/ /open/ /secret/; do curl -fsS --max-time 20 "https://send.sgit.ai$p?via=synthetic-checks" | cmp - "www${p}index.html" || { echo "$p is NOT the page that was built"; exit 1; }; echo "$p is the page that was built"; done
