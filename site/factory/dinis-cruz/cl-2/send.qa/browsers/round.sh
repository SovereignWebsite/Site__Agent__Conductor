# The whole round before a release, on twins. bash round.sh <www of the live version> <www of the new one> <the new version, as v0.2.78>
# Both builds need open_tabs.py first (README.md). About 6 minutes. Every line begins with ok or FAIL; "and the page keeps the new message, or says that it cannot" fails on v0.2.80 and before (#848).
cd "$(dirname "$0")"; . "${QA_ENV:-/home/user/qa-env.sh}"; O=$1; N=$2; V=$3; export TWINS=1 HOME_OF=/home/user/qa-twins; say() { grep -E '^(ok|FAIL|missing|\{)|pages$' | cut -c1-220; }
new() { bash twins.sh $O "$@" 2>&1 | grep -i fail; }
new anna bruno cleo dario edda; node begun.mjs before | say; printf %s $N > $HOME_OF/version; echo "== the new version"
node renewed.mjs edda bruno | say; node begun.mjs after | say; node renewed.mjs anna dario cleo | say; node two-tabs.mjs | say; node after.mjs $V | say
echo "== many tabs, back and forward"; new anna bruno cleo dario edda; for s in "before $O" "after $N" "back $O" "again $N"; do set -- $s; printf %s $2 > $HOME_OF/version; node lose.mjs $1 | say; done
echo "== phone, Portuguese, home, every page"; new anna bruno dario edda finn gil; printf %s $N > $HOME_OF/version; node renewed.mjs finn gil | say; node home.mjs anna bruno edda finn gil; for n in 1 2 3 4; do node sweep.mjs $N $n/4 & done; wait
kill -INT $(cat $HOME_OF/pid); sleep 2; rm -rf $HOME_OF
