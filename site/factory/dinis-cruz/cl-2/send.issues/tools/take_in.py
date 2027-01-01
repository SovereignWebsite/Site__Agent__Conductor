#!/usr/bin/env python3
"""take_in.py: takes one pull request of Issues__Send in as ONE signed commit that names its maker. It never pushes.

    python3 take_in.py <clone of Issues__Send, on dev> <number> <commit that was read> <maker> [--for v0.2.85] [--read-by <agent>]

It refuses: a head that is not the commit that was read; a file outside issues/send-<n>/work/; a file of work that is deleted; anything of rules/, .github/, settings.json,
ontology/ or releases/; an own pull request (cl-2.send.issues) without --read-by; something that looks like a key; a clone that has changes or is not on dev. Then: look at the commit, nav.py, check.py, push."""
import re, subprocess, sys
ME = 'cl-2.send.issues@dinis'
LOOKS = r'\bsk-(?:ant-|or-)?[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|BEGIN [A-Z ]*PRIVATE KEY|eyJ[A-Za-z0-9_-]{20,}\.'
TRAILERS = f'Agent: {ME}\nAccount: riskmandate-agent\nCo-Authored-By: Claude <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Kw9UwFh3qesRS1yWUj8xUd\n'

def wrong(files, added, maker, read_by):
    """Every reason against it. files: [(letter, path)]. added: the lines that come in."""
    out = [f'outside the folders for work: {p}' for _, p in files if not re.fullmatch(r'issues/send-\d+/work/[^/]+/.+', p) or '/../' in p]
    out += [f'deletes {p}' for s, p in files if s == 'D']
    if not files: out.append('no file')
    if re.search(LOOKS, added): out.append('something in it looks like a key or a token')
    if maker == ME and read_by in (None, ME): out.append('own work: somebody else reads it first (--read-by)')
    return out

def message(number, commit, maker, version=None, read_by=None):
    return f"Taken in, {f'for {version}, ' if version else ''}from {maker}: pull request #{number}\n\nMade-by: {maker}, {commit}\n" + (f'Read-by: {read_by}\n' if read_by else '') + TRAILERS

def main(argv):
    opt = {k: argv[argv.index(k) + 1] for k in ('--for', '--read-by') if k in argv}; repo, number, commit, maker = argv[:4]
    def git(*a, ok=True):
        r = subprocess.run(['git', '-C', repo, *a], capture_output=True, text=True, errors='replace')
        if ok and r.returncode: sys.exit(f'git {a[0]}: {r.stderr.strip()}')
        return r.stdout.strip()
    if not (number.isdigit() and re.fullmatch(r'[0-9a-f]{40}', commit)): sys.exit('the number of the pull request, and the whole commit')
    if git('branch', '--show-current') != 'dev' or git('status', '--porcelain'): sys.exit('the clone has to be on dev, with no changes')
    git('fetch', '-q', 'origin', f'+refs/pull/{number}/head:refs/pr/{number}'); head = git('rev-parse', f'refs/pr/{number}')
    if head != commit: sys.exit(f'it moved: {head} is there now, and {commit} was read')
    base = git('merge-base', 'HEAD', head); files = [tuple(x.split('\t')) for x in git('diff', '--no-renames', '--name-status', base, head).splitlines()]
    against = wrong(files, '\n'.join(x for x in git('diff', '--no-renames', base, head).splitlines() if x.startswith('+')), maker, opt.get('--read-by'))
    if against: sys.exit(f'#{number} stays out:\n  ' + '\n  '.join(against))
    if subprocess.run(['git', '-C', repo, 'merge', '-q', '--squash', head], capture_output=True).returncode: git('reset', '-q', '--hard'); sys.exit(f'#{number} does not fit on dev any more')
    if not git('diff', '--cached', '--name-only'): sys.exit(f'#{number} is on dev already')
    for _, p in files:
        if git('rev-parse', f':{p}') != git('rev-parse', f'{head}:{p}'): git('reset', '-q', '--hard'); sys.exit(f'{p} would not be what was read')
    git('commit', '-q', '-S', '-m', message(number, commit, maker, opt.get('--for'), opt.get('--read-by'))); print(f'#{number} is in {git("rev-parse", "--short", "HEAD")}: {len(files)} files. Not pushed')

if __name__ == '__main__': main(sys.argv[1:]) if len(sys.argv) > 4 else sys.exit(__doc__)
