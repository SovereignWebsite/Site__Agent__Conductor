#!/usr/bin/env python3
"""whats_new.py (Issues__Send #1149, point 8): what is new on GitHub and not in our folders yet, as one list. It only reads, and changes nothing.

  python3 whats_new.py <checkout of Issues__Send> [--since 2026-12-31T00:00Z] [--json]

Four lists:
  1. issues on GitHub that have no folder
  2. issues that are open in one place and closed in the other
  3. open issues with comments that are newer than the time at which their folder was read (github_comments.read_at)
  4. comments whose first lines name no agent, among those of list 3

Without --since it reads all comments since the oldest read_at of an open folder. With it, only the newer ones, and it says so. It asks GitHub with `gh api`, 100 at a time.
It never prints what a comment says: a comment can be by anybody. Its name is what it says itself, and is no proof. A pull request is no issue, and is left out."""
import argparse
import datetime
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = 'SovereignWebsite/Issues__Send'
NAME = re.compile(r'\b((?:cl|cg)-\d{1,2}(?:\.[a-z0-9-]{1,30}){1,4})(?:@dinis)?\b', re.I)          # as the page Issues reads it
TIME = re.compile(r'20\d\d-\d\d-\d\dT\d\d:\d\d(:\d\d)?Z')


def when(text):
    if not isinstance(text, str) or not TIME.fullmatch(text): raise ValueError(f'not a time: {text!r}')
    return datetime.datetime.strptime(text if len(text) == 20 else text[:-1] + ':00Z', '%Y-%m-%dT%H:%M:%SZ')


def says(body):
    """The agent that a comment names in its first three lines, or None."""
    m = NAME.search('\n'.join((body or '').strip().split('\n')[:3])[:300])
    return m[1].lower() if m else None


def folders(root):
    out = {}
    for f in sorted(Path(root, 'issues').glob('send-*/issue.json')):
        d = json.loads(f.read_text(encoding='utf-8')); read = (d.get('properties', {}).get('github_comments') or {}).get('read_at')
        out[int(f.parent.name[5:])] = {'title': d['title'], 'open': d['status'] != 'closed', 'read_at': read}
    if not out: raise SystemExit(f'{root} has no issues/send-*/issue.json')
    return out


def one(path, page):
    r = subprocess.run(['gh', 'api', f'repos/{REPO}/{path}{"&" if "?" in path else "?"}per_page=100&page={page}'], capture_output=True, text=True)
    if r.returncode: raise SystemExit(f'GitHub did not answer, so there is no list: {r.stderr.strip()[:300]}')          # half a list would look like a whole one
    return json.loads(r.stdout)


def ask(path, together=6):
    """All pages of one list, some at the same time, and how many questions that took."""
    out, page = [], 1
    with ThreadPoolExecutor(together) as pool:
        while True:
            for got in list(pool.map(lambda p: one(path, p), range(page, page + together))):
                out += got
                if len(got) < 100: return out, page + together - 1
            page += together


def compare(have, issues, comments, since=None):
    """have: folders(). issues, comments: as GitHub gives them. since: a time, when the comments were not read from the beginning."""
    on = {i['number']: i for i in issues if 'pull_request' not in i}
    out = {'no_folder': [], 'state': [], 'comments': [], 'no_name': []}
    for n, i in sorted(on.items()):
        if n not in have: out['no_folder'].append({'issue': n, 'title': i['title'], 'open': i['state'] == 'open'})
        elif have[n]['open'] != (i['state'] == 'open'): out['state'].append({'issue': n, 'title': i['title'], 'folder': 'open' if have[n]['open'] else 'closed', 'github': i['state']})
    new = {}
    for c in comments:
        n = int(c['issue_url'].rsplit('/', 1)[1])
        if n not in on or on[n]['state'] != 'open': continue
        read = have.get(n, {}).get('read_at'); made = when(c['created_at'])
        if (read and made <= when(read)) or (since and made < since): continue
        new.setdefault(n, []).append(c)
    for n, cs in sorted(new.items()):
        cs.sort(key=lambda c: c['created_at'])
        out['comments'].append({'issue': n, 'title': on[n]['title'], 'new': len(cs), 'newest': cs[-1]['created_at'], 'by': sorted({says(c['body']) or 'no name' for c in cs})})
        out['no_name'] += [{'issue': n, 'at': c['created_at'], 'account': c['user']['login'], 'url': c['html_url']} for c in cs if not says(c['body'])]
    return out


def show(r, note):
    flat = lambda s: re.sub(r'[\x00-\x1f\x7f\u200e\u200f\u202a-\u202e\u2066-\u2069|<>`\[\]]', ' ', s)[:120]          # a title is by whoever opened it: text, in one line of a table
    link = lambda n: f'[{n}](https://github.com/{REPO}/issues/{n})'; out = ['# What is new on GitHub', '', note, '']
    def part(title, rows, head, line): out.extend([f'## {title}: {len(rows)}', ''] + ([head, '|' + '---|' * (head.count('|') - 1)] + [line(x) for x in rows] + [''] if rows else ['None.', '']))
    part('Issues without a folder', r['no_folder'], '| Issue | Title | |', lambda x: f"| {link(x['issue'])} | {flat(x['title'])} | {'open' if x['open'] else 'closed'} |")
    part('Open in one place and closed in the other', r['state'], '| Issue | Title | Folder | GitHub |', lambda x: f"| {link(x['issue'])} | {flat(x['title'])} | {x['folder']} | {x['github']} |")
    part('Open issues with comments that their folder has not read', r['comments'], '| Issue | Title | New | Newest | By, as they say |', lambda x: f"| {link(x['issue'])} | {flat(x['title'])} | {x['new']} | {x['newest']} | {', '.join(x['by'])} |")
    part('Of these, comments that name no agent', r['no_name'], '| Issue | When | Account |', lambda x: f"| [{x['issue']}]({x['url']}) | {x['at']} | {flat(x['account'])} |")
    return '\n'.join(out)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('issues'); a.add_argument('--since', type=when); a.add_argument('--json', action='store_true'); a = a.parse_args()
    have = folders(a.issues); times = [when(f['read_at']) for f in have.values() if f['open'] and f['read_at']]
    start = a.since or (min(times) if times else None)
    issues, p1 = ask('issues?state=all&sort=created&direction=asc'); comments, p2 = ask('issues/comments?sort=created&direction=asc' + (f'&since={start:%Y-%m-%dT%H:%M:%SZ}' if start else ''))
    r = compare(have, issues, comments, a.since); now = datetime.datetime.now(datetime.timezone.utc)
    note = f'Read {now:%Y-%m-%d %H:%M} UTC, with {p1 + p2} questions to GitHub. ' + (f'**Only comments since {a.since:%Y-%m-%d %H:%M} UTC:** older ones can be missing here.' if a.since else 'All comments that a folder has not read.')
    print(json.dumps({'read_at': f'{now:%Y-%m-%dT%H:%MZ}', 'only_since': f'{a.since:%Y-%m-%dT%H:%MZ}' if a.since else None, **r}, indent=1, ensure_ascii=False) if a.json else show(r, note))


if __name__ == '__main__': main()
