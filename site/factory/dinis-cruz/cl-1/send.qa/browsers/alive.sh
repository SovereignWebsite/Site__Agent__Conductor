# Do the kept browsers live? Asks the process and the port of each, and never the log. Says since when the process runs: a tab cannot be older than that.
. "${QA_ENV:-/home/user/qa-env.sh}"; echo "this machine runs since $(date -u -d "$(uptime -s)" +%Y-%m-%dT%H:%MZ)"
for h in "$HOME_OF" "$HOME_OF"-2 "$HOME_OF"-3; do [ -f $h/pid ] || continue; p=$(cat $h/pid); ps -p $p -o args= 2>/dev/null | grep -q keep.mjs || { echo "$(basename $h): DEAD"; continue; }
  echo "$(basename $h): runs since $(date -u -d "$(ps -p $p -o lstart=)" +%Y-%m-%dT%H:%MZ)"; for port in $(grep -o 'port [0-9]*' $h/keep.log | cut -d' ' -f2); do curl -s -m 3 http://127.0.0.1:$port/json/list | grep '"url": "https://send' | sed "s/^ */  $port /"; done; done
