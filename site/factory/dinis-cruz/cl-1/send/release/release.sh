#!/bin/bash
# One release of the Send site: the green tree of a join branch goes on dev as one signed commit.
# The script used for v0.2.79, with what was fixed in it as arguments. Run it inside the checkout of the join branch:
#   SEND_API=<checkout of SGit-AI__Website__Send__API> bash release.sh RUN BASE MESSAGE
#   RUN      the id of the full run of ci.yml on exactly this commit
#   BASE     the full id of the commit that dev has now (what is live)
#   MESSAGE  a file: what a person gets, the words of Dinis with time and event id, the run, who read it, who made it
# It checks no yes. Before it: the yes of security to this exact commit, named to the maestro; the yes of Dinis that names
# the version; and the comments and pull requests of this minute.
set -u -o pipefail
RUN=$1; BASE=$2; MSG=$(realpath "$3"); R=repos/SGit-AI/SGit-AI__Website__Send; : "${SEND_API:?}"
no(){ echo "NOT RELEASED: $1"; exit 1; }
H=$(git rev-parse HEAD); st=$(gh api $R/actions/runs/$RUN --jq '"\(.status) \(.conclusion) \(.head_sha)"')
[ "$st" = "completed success $H" ] || no "$st"
[ -z "$(git status --short)" ] || no "files changed here"
git fetch -q origin || no "no fetch"; [ "$(git rev-parse origin/dev)" = "$BASE" ] || no "dev moved"
[ -s "$MSG" ] || no "no message"
python3 tools/people.py || no "people.py"
node tools/people-cards.mjs --published || no "people-cards.mjs"
C=$(git commit-tree -S "$H^{tree}" -p "$BASE" -F "$MSG") || no "no signed commit"
git diff --quiet "$C" "$H" || no "not the green tree"
git push origin "$C:refs/heads/dev" || no "the push was refused"
echo "released $C"; date -u
