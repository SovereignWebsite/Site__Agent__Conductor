# Compares what is live with the commit that you are in.
# Inside a worktree of riskmandate.ai:  python3 -I cmp.py <the commit that was live before>
import subprocess, urllib.request, urllib.parse, urllib.error, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
lines = subprocess.run(['git', 'diff', '--name-status', '--no-renames', sys.argv[1], 'HEAD', '--', 'site'], capture_output=True, text=True, check=True).stdout.splitlines()
def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'check', 'Cache-Control': 'no-cache'}), timeout=25) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, b''
    except Exception:
        return 0, b''
def one(line):
    state, path = line.split('\t')[:2]
    code, body = get('https://riskmandate.ai/' + urllib.parse.quote(path[5:]))
    if state == 'D':
        return ('gone' if code == 404 else f'STILL THERE {code}', path)
    return ('same' if body == open(path, 'rb').read() else f'DIFFERENT {code}', path)
found = list(ThreadPoolExecutor(16).map(one, lines))
print(Counter(k for k, _ in found)); print([x for x in found if x[0] not in ('same', 'gone')])
