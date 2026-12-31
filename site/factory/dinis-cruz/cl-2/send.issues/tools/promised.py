#!/usr/bin/env python3
"""promised.py (Issues__Send #1149, point 10): of the patches that landed.py does not find in the site, what was said about them on GitHub? It only reads.

  1. python3 ../../../cl-1/send.issues/tools/landed.py <Issues__Send> <site> --release <branch> --json landed.json     (its own help says what to fetch before)
  2. python3 promised.py landed.json <site> [--json]

"Taken in as ..." mostly means: the files are in Issues__Send. Only "joined" or "for v1.2.3" says that a patch goes to the site. So each pull request is one of:
  promised   said to go to the site, and that version is live, or no version was named: look here first
  later      said to go to a version that is not live yet
  kept       taken into Issues__Send, and nothing was said about the site
  silent     no such words from anybody who may write there
A person decides what is a loss: a patch can be replaced by a better one, or moved to a later version, and that often stands on the issue, in the newer pull request or in an agent's area, and not under the old promise. Words are read with a pattern, so it can be wrong; the link leads to them. It never prints what a comment says."""
import argparse
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = 'SovereignWebsite/Issues__Send'
TAKEN = re.compile(r'\btaken in\b', re.I)
NOT = re.compile(r'\bnot (?:been |yet )?(?:taken in|joined)\b', re.I)
JOINED = re.compile(r'\bjoined (?:for|on|onto|to|into|and)\b|\bjoined (?=v\d)', re.I)
FOR = re.compile(r'\b(?:for|joined) v(\d+)\.(\d+)\.(\d+)\b', re.I)
MAY = {'OWNER', 'MEMBER', 'COLLABORATOR'}
ORDER = ['promised', 'later', 'kept', 'silent']


def judge(comments, live):
    """(kind, version named or None, link of the comment or None). live: the newest version of the site, as three numbers."""
    best = ('silent', None, None)
    for c in comments:
        body = '\n'.join(l for l in (c['body'] or '').split('\n') if not l.lstrip().startswith('>'))          # not what somebody else said
        if c['author_association'] not in MAY or not TAKEN.search(body) or NOT.search(body): continue
        said = body[TAKEN.search(body).start():][:400]; v = FOR.search(said); v = tuple(map(int, v.groups())) if v else None
        kind = ('later' if v > live else 'promised') if v else 'promised' if JOINED.search(said) else 'kept'
        if best[0] == 'silent' or ORDER.index(kind) <= ORDER.index(best[0]): best = (kind, 'v%d.%d.%d' % v if v else None, c['html_url'])
    return best


def missing(landed):
    """The patches that are not in the site, or only in part, by pull request."""
    out = {}
    for o in landed:
        if o['kind'] == 'patch' and o['verdict'] in ('not in', 'part'): out.setdefault(o['pr'], []).append(o)
    return out


def comments(pr):
    out, page = [], 1
    while True:
        r = subprocess.run(['gh', 'api', f'repos/{REPO}/issues/{pr}/comments?per_page=100&page={page}'], capture_output=True, text=True)
        if r.returncode: raise SystemExit(f'GitHub did not answer for {pr}, so there is no list: {r.stderr.strip()[:300]}')
        got = json.loads(r.stdout); out += got
        if len(got) < 100: return out
        page += 1


def newest(tags):
    v = [tuple(map(int, t[1:].split('.'))) for t in tags if re.fullmatch(r'v\d+\.\d+\.\d+', t)]
    if not v: raise SystemExit('The clone of the site has no tag of a version: git fetch --tags')
    return max(v)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('landed'); a.add_argument('site'); a.add_argument('--json', action='store_true'); a = a.parse_args()
    live = newest(subprocess.run(['git', '-C', a.site, 'tag', '--merged', 'origin/dev'], capture_output=True, text=True, check=True).stdout.split())
    todo = missing(json.loads(Path(a.landed).read_text(encoding='utf-8')))
    with ThreadPoolExecutor(6) as pool: said = dict(zip(todo, pool.map(comments, todo)))
    rows = []
    for pr, files in todo.items():
        kind, version, link = judge(said[pr], live)
        rows.append({'kind': kind, 'pr': pr, 'issue': files[0]['issue'], 'version': version, 'found': min(f['found'] for f in files), 'lines': sum(f['lines'] for f in files), 'files': [f['file'].split('/work/')[-1] for f in files], 'link': link or f'https://github.com/{REPO}/pull/{pr}'})
    rows.sort(key=lambda r: (ORDER.index(r['kind']), r['pr']))
    if a.json: print(json.dumps({'live': 'v%d.%d.%d' % live, 'rows': rows}, indent=1)); return
    print('# Patches that are not found in the site, and what was said about them\n\nThe site is at v%d.%d.%d. A question for a person, and not yet a loss.' % live)
    for k in ORDER:
        some = [r for r in rows if r['kind'] == k]; print(f'\n## {k}: {len(some)}\n')
        if some: print('| Issue | Pull request | Said for | Found | Patch |\n|---|---|---|---|---|')
        for r in some: print(f"| #{r['issue']} | [{r['pr']}]({r['link']}) | {r['version'] or 'no version'} | {r['found']:.0%} of {r['lines']} lines | {', '.join(r['files'])} |")


if __name__ == '__main__': main()
