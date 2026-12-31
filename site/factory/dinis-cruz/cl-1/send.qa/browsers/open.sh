# Opens the browsers named, and ends the ones that this script opened before. Only its own process, by the number that it kept.
. "${QA_ENV:-/home/user/qa-env.sh}"          # NODE_PATH, SITE, SEND_API, HOME_OF, as README.md says
[ -f $HOME_OF/pid ] && kill -INT $(cat $HOME_OF/pid) 2>/dev/null && sleep 3
nohup node keep.mjs "$@" > $HOME_OF/keep.log 2>&1 & echo $! > $HOME_OF/pid
for i in $(seq 25); do grep -q ^open $HOME_OF/keep.log && break; sleep 1; done; cat $HOME_OF/keep.log
