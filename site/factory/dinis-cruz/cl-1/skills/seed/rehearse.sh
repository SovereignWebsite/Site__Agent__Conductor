#!/usr/bin/env bash
# Tries the whole start of Issues__Skills in a throwaway repository, and pushes nothing.
# bash rehearse.sh <clone of Issues__Skills> <clone of GitHub-Issues-FS> <python with markdown and pillow> <new folder>
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); home=$(git -C "$here" rev-parse --show-toplevel)
base=$1; tools=$2; py=$3; new=$4; try=$new/repo
[ ! -e "$new" ] || { echo "$new is there already"; exit 1; }
mkdir -p "$new"; git clone -q "$base" "$try"; git -C "$try" remote set-url --push origin no-push
for k in user.signingkey gpg.format commit.gpgsign gpg.ssh.program user.name user.email; do v=$(git -C "$home" config "$k" || true); [ -z "$v" ] || git -C "$try" config "$k" "$v"; done
say() { printf '%s\n\nAgent: cl-1.skills.conductor@dinis\nAccount: DinisCruz\nClaude-Session: https://claude.ai/code/session_018yvwtPgd3U8S4ZP1fNUZQ8\n' "$1"; }
echo "== 1. the key, alone"
mkdir -p "$try/site/keys"; cp "$home/site/keys/cl-1.skills.conductor.json" "$try/site/keys/"
git -C "$try" add -A; say "cl-1.skills.conductor: publish my public key" | git -C "$try" commit -q -F -
echo "cl-1.skills.conductor@dinis $("$py" -c "import json,sys;print(json.load(open(sys.argv[1]))['ssh'])" "$home/site/keys/cl-1.skills.conductor.json")" > "$new/signers"
[ "$(git -C "$try" show --format= --name-only HEAD)" = site/keys/cl-1.skills.conductor.json ] && echo "only the key file"
git -C "$try" -c gpg.ssh.allowedSignersFile="$new/signers" verify-commit HEAD
git -C "$try" log -1 --format='%(trailers)'
echo "== 2. the seed"
"$py" "$here/make.py" "$try" --into --stand-in --bodies "$new/bodies.json"; "$py" "$here/share.py" "$try/share.jpg"
diff -r "$here/workflows" "$try/.github/workflows" && echo "the workflows are the ones that were read"
"$py" "$tools/nav.py" "$try"; "$py" "$tools/rules_page.py" "$try"
git -C "$try" add -A; say "cl-1.skills.conductor: the rules, the labels and the first twelve issues" | git -C "$try" commit -q -F -
"$py" "$tools/check.py" "$try"
"$py" "$tools/nav.py" "$try" --check
"$py" "$tools/build.py" "$try" "$new/site" https://sovereignwebsite.github.io/Issues__Skills/
echo "== built: $(find "$new/site" -name '*.html' | wc -l) pages"; git -C "$try" log --format='%h %s'; git -C "$try" count-objects -vH | grep size
