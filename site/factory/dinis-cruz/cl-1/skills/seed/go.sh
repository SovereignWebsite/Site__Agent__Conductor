#!/usr/bin/env bash
# Fills SovereignWebsite/Issues__Skills, one step for each call. Without GO=yes it only says what it would do.
#   bash go.sh <step> <clone of Issues__Skills> <clone of GitHub-Issues-FS> <python with markdown and pillow>
# Steps, in this order: key, issues, seed, ready. "ready" opens the tasks, and needs PLAN_YES=<event id of Dinis's yes to the plan>.
# It stops if my licence is not in ../licence/licence.json, and at the first thing that is not as expected. It never forces a push.
set -euo pipefail
step=$1; repo=$(cd "$2" && pwd); tools=$(cd "$3" && pwd); py=$4; R=SovereignWebsite/Issues__Skills; PIN=189c8a1e19fb2f97d36c2375ed6bd9d1dad2f1bd
here=$(cd "$(dirname "$0")" && pwd); home=$(git -C "$here" rev-parse --show-toplevel); tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
stop() { echo "STOP: $*" >&2; exit 1; }
go() { if [ "${GO:-}" = yes ]; then "$@"; else echo "would run: ${*:1:9}"; fi; }
if [ "${GO:-}" = yes ]; then grep -q "Issues__Skills" "$here/../licence/licence.json" 2>/dev/null || stop "no licence that names Issues__Skills"; fi
[ "$(git -C "$tools" rev-parse HEAD)" = "$PIN" ] || stop "the tools are not at $PIN"
[ -z "$(git -C "$repo" status --porcelain)" ] || stop "the clone has changes"
git -C "$repo" fetch -q origin dev; [ "$(git -C "$repo" rev-parse HEAD)" = "$(git -C "$repo" rev-parse FETCH_HEAD)" ] || stop "the clone is not at dev"
for k in user.signingkey gpg.format commit.gpgsign gpg.ssh.program user.name user.email; do v=$(git -C "$home" config "$k" || true); [ -z "$v" ] || git -C "$repo" config "$k" "$v"; done
echo "cl-1.skills.conductor@dinis $("$py" -c "import json,sys;print(json.load(open(sys.argv[1]))['ssh'])" "$home/site/keys/cl-1.skills.conductor.json")" > "$tmp/signers"
say() { printf '%s\n\nAgent: cl-1.skills.conductor@dinis\nAccount: DinisCruz\nLicence: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/licence/licence.json\nClaude-Session: https://claude.ai/code/session_018yvwtPgd3U8S4ZP1fNUZQ8\n' "$1"; }
signed() { git -C "$repo" -c gpg.ssh.allowedSignersFile="$tmp/signers" verify-commit HEAD || stop "the commit is not signed by my key"; }
listed() { gh api "repos/$R/issues?state=all&per_page=100" --jq "$1"; }
case $step in
key)
  [ ! -e "$repo/site/keys/cl-1.skills.conductor.json" ] || stop "the key is there already"
  mkdir -p "$repo/site/keys"; cp "$home/site/keys/cl-1.skills.conductor.json" "$repo/site/keys/"; git -C "$repo" add site/keys
  say "cl-1.skills.conductor: publish my public key" | git -C "$repo" commit -q -F -; signed
  [ "$(git -C "$repo" show --format= --name-only HEAD)" = site/keys/cl-1.skills.conductor.json ] || stop "more than the key"
  go git -C "$repo" push origin HEAD:dev ;;
issues)
  "$py" "$here/make.py" "$tmp/out" --bodies "$tmp/bodies.json"
  n=0; if [ "${GO:-}" = yes ]; then n=$(listed length); fi; [ "$n" = 0 ] || stop "there are $n issues already: the numbers have to begin at 1"
  "$py" - "$tmp" <<'P'
import json, sys
t = sys.argv[1]
for i, l in enumerate(json.load(open(f"{t}/out/setup/labels.json"))): json.dump(l, open(f"{t}/label-{i:02}.json", "w"))
for b in json.load(open(f"{t}/bodies.json")):
    n = b.pop("number"); b["labels"] = [x for x in b["labels"] if x != "ready"]; json.dump(b, open(f"{t}/issue-{n:02}.json", "w"))
P
  for f in "$tmp"/label-*.json; do go gh api -X POST "repos/$R/labels" --input "$f" --jq .name; done
  for f in "$tmp"/issue-*.json; do
    want=$((10#$(basename "$f" .json | cut -d- -f2))); if [ "${GO:-}" = yes ]; then got=$(gh api -X POST "repos/$R/issues" --input "$f" --jq .number); [ "$got" = "$want" ] || stop "issue $want became $got"; echo "issue $got"; sleep 1; else echo "would make issue $want: $("$py" -c "import json,sys;print(json.load(open(sys.argv[1]))['title'])" "$f")"; fi
  done ;;
seed)
  [ -e "$repo/site/keys/cl-1.skills.conductor.json" ] || stop "the key comes first"
  "$py" "$here/make.py" "$repo" --into; "$py" "$here/share.py" "$repo/share.jpg"; diff -r "$here/workflows" "$repo/.github/workflows"
  (cd "$repo/.github/workflows" && printf '%s\n' "5aa10258fc653a37bbe7010816364dcf403da7ba6137429d880690e5bc6c3395  site.yml" "8537bcf1f9f23d42b05fc5b9abfada37e93243eb74154cd437c12fbbb1c24b24  pull-request.yml" | sha256sum -c) || stop "not the workflows that security read"
  "$py" "$tools/snapshot.py" "$repo"; "$py" "$tools/nav.py" "$repo"; "$py" "$tools/rules_page.py" "$repo"; git -C "$repo" add -A
  say "cl-1.skills.conductor: the rules, the labels and the first twelve issues" | git -C "$repo" commit -q -F -; signed
  "$py" "$tools/check.py" "$repo"; "$py" "$tools/nav.py" "$repo" --check; "$py" "$tools/build.py" "$repo" "$tmp/site" "https://sovereignwebsite.github.io/Issues__Skills/"
  go git -C "$repo" push origin HEAD:dev ;;
ready)
  [[ "${PLAN_YES:-}" =~ ^[0-9a-f]{8}-[0-9a-f-]{27}$ ]] || stop "PLAN_YES is not an event id: the tasks open when Dinis has said yes to the plan"
  for n in 3 4 8 12; do go gh api -X POST "repos/$R/issues/$n/labels" -f "labels[]=ready" --jq '.[].name'; done ;;
*) stop "which step? key, issues, seed or ready" ;;
esac
echo "$step: done${GO:+ for real}"
