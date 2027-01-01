#!/bin/bash
# trial.sh <tree before> <tree candidate> <out>: the walks on the version before, twice, and on the candidate; then what differs by chance, and what changed
set -u; cd /home/user/send-work/cmp; . ../env.sh; API=/home/user/sgit-ai/sgit-ai__website__send__api; O=$3; mkdir -p $O
r(){ mkdir -p $O/$2/data $O/$2/screens; s=$(date +%s); SEND=$1 SEND_API=$API SCREENS=$PWD/$O/$2/screens DATA=$PWD/$O/$2/data node crm/walks/all.mjs > $O/$2/log 2>&1; echo "$2: exit $?, $(( $(date +%s)-s )) s"; grep -E "STOPPED|an error" $O/$2/log | cut -c1-260; }
r $1 before; r $1 again; r $2 after
node qa/changes/answers.mjs --same $O/before/data $O/again/data > $O/chance.txt 2>&1; echo "chance: exit $?, $(grep -c '^- ' $O/chance.txt) lines"
node qa/changes/answers.mjs $O/before/data $O/after/data ${4:-} > $O/answers.txt 2>&1; echo "answers: exit $?"; cut -c1-260 $O/answers.txt
# what the walks may not pass: every page that can be different. Both trees need their www/ built. Before the version is live, this goes by message, and not on an issue
node qa/changes/pages.mjs $1/www $2/www $O/after/data > $O/pages.txt 2>&1; echo "pages: exit $?"; head -1 $O/pages.txt
