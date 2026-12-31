#!/bin/bash
# prepare.sh: everything before the push of a release of Send, and never the push itself. It writes one commit in your own clone and prints the command.
#   bash prepare.sh <env.sh> <full commit of the closed branch> <full commit that dev must have now> <file with the message>
# Stops at the first thing that is not right. It asks GitHub and api.send.sgit.ai to read, and changes nothing there.
set -euo pipefail
. "$1"; JOIN=$2; DEV=$3; MSG=$(realpath "$4"); stop() { echo "STOP: $*" >&2; exit 1; }
L=$W/logs/release; mkdir -p "$L"; T=$W/release-tree
step() { local n=$1 s c=0; shift; s=$(date +%s); "$@" > "$L/$n.log" 2>&1 || c=$?; echo "$n: $([ $c = 0 ] && echo ok || echo "RED ($c)"), $(( $(date +%s) - s )) s"; [ $c = 0 ] || { tail -15 "$L/$n.log" >&2; stop "$n, see $L/$n.log"; }; }
for c in "$JOIN" "$DEV"; do [[ $c =~ ^[0-9a-f]{40}$ ]] || stop "$c is not a full commit: a branch can move, a commit cannot"; done
cd "$SITE"; git fetch -q --tags origin; git -C "$SEND_API" fetch -q origin dev
[ "$(git rev-parse origin/dev)" = "$DEV" ] || stop "dev is at $(git rev-parse origin/dev): somebody released. Ask whose turn it is"
[ -n "$(git branch -r --contains "$JOIN")" ] || stop "$JOIN is on no branch at GitHub, so no run there has tested it"
[ "$(git -C "$SEND_API" rev-parse HEAD)" = "$(git -C "$SEND_API" rev-parse origin/dev)" ] || stop "the checkout of the API is not its dev"
v() { git show "$1:tools/version.json" | python3 -c 'import json,sys;print(json.load(sys.stdin)["version"])'; }
NEW=$(v "$JOIN"); OLD=$(v "$DEV"); python3 -c 'import sys;t=lambda v:tuple(map(int,v[1:].split(".")));sys.exit(t(sys.argv[1])<=t(sys.argv[2]))' "$NEW" "$OLD" || stop "$NEW is not above $OLD"
! git rev-parse -q --verify "refs/tags/$NEW" >/dev/null || stop "the tag $NEW is there already"
# The files of dev have to be in the past of the branch, or this release takes something away that is live
git log --format=%T "$JOIN" | grep -c "^$(git rev-parse "$DEV^{tree}")$" >/dev/null || stop "no commit of the branch has the files of dev: something went live that the branch does not have"
# The message: complete, and it says who said yes, when, and where
[ "$(head -1 "$MSG" | cut -d: -f1)" = "$NEW" ] || stop "the message does not begin with $NEW:"
! grep -nE '@[A-Z0-9_]+@' "$MSG" || stop "the message has places that are not filled in"
grep -q 'event [0-9a-f]\{8\}-' "$MSG" || stop "the message names no event of Dinis's yes"; grep -q '^Agent: ' "$MSG" && grep -q '^Claude-Session: ' "$MSG" || stop "the message has no Agent: or Claude-Session: line"
[ -d "$T" ] || git worktree add -q --detach "$T" "$JOIN"; cd "$T"; [ -z "$(git status --porcelain)" ] || stop "$T is not clean"; git checkout -q --detach "$JOIN"
step list node tests/run.mjs --list
step build python3 tools/build.py
[ -z "$(git status --porcelain)" ] || stop "www/ is not what the build writes"
step gate python3 tools/check.py
step good python3 tools/good.py . --limits tools/limits.json
step history python3 tools/check.py --history "$DEV..$JOIN"
step people python3 tools/people.py
step cards node tools/people-cards.mjs --published
R=$(python3 -c 'import json;print(json.load(open("tools/api.json"))["release"])')
for d in send vendor; do diff -r "$SEND_API/releases/$R/$d" "website/static/api/$R/$d" >/dev/null || stop "the copy of the API differs from its repository: $d"; done
curl -fsS --max-time 30 "https://api.send.sgit.ai/$R/manifest.json" | cmp - tools/api-manifest.json || stop "api.send.sgit.ai did not answer, or has another manifest"; echo "api: ok"
cd "$SITE"; C=$(git commit-tree "$JOIN^{tree}" -p "$DEV" -S -F "$MSG")
[ "$(git rev-parse "$C^{tree}")" = "$(git rev-parse "$JOIN^{tree}")" ] && [ "$(git rev-parse "$C^")" = "$DEV" ] || stop "the commit is not what it should be"
git cat-file -p "$C" | grep -q '^gpgsig' || stop "the commit is not signed"
echo "$NEW is ready as $C, with exactly the files of $JOIN. NOTHING IS PUSHED."
echo "Only with the turn, the yes of security to $JOIN, and the yes of Dinis that names $NEW: git -C $SITE push origin $C:refs/heads/dev"
