# A second set of the same people, new, on the build before; then a script gives them the build after. bash twins.sh <www before> anna bruno ...
export TWINS=1 HOME_OF=${TWINS_HOME:-/home/user/qa-twins}; [ -f $HOME_OF/pid ] && kill -INT $(cat $HOME_OF/pid) 2>/dev/null && sleep 2
case $HOME_OF in /home/user/qa-twins*) rm -rf $HOME_OF;; esac; mkdir -p -m 700 $HOME_OF; printf %s "$1" > $HOME_OF/version; shift
mkdir -p -m 700 $HOME_OF/shots; cd $(dirname $0); nohup node keep.mjs "$@" > $HOME_OF/keep.log 2>&1 & echo $! > $HOME_OF/pid
for i in $(seq 25); do grep -q ^open $HOME_OF/keep.log && break; sleep 1; done; case " $* " in *" anna "*) node first.mjs anna;; esac; node first.mjs $(echo "$@" | sed 's/anna//')
