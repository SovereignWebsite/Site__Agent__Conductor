#!/usr/bin/env python3
"""Is each patch that was handed in really in the site, and since which version? Compared by content, never by issue number.
The way is that of cl-1.send.pm (lost-work-2026-12-31.md): the added lines of a patch are looked for in every line that the site ever added.

Use: python3 landed.py <clone of Issues__Send> <full clone of the site> [--release BRANCH] [--json FILE] [--all]
Before: git -C <Issues__Send> fetch origin dev '+refs/pull/*/head:refs/pull/*'    and in the site: git fetch --tags
Read only, no network, about half a minute. It lists what is not in, or only in part; --all lists everything.

What it cannot see: whether a pull request was taken in (that is a comment on GitHub), and whether a patch was overtaken or waits for a choice.
So "not in" is a question for a person, and not yet a loss."""
import argparse, collections, json, math, os, re, subprocess, sys
a = argparse.ArgumentParser(); a.add_argument("issues"); a.add_argument("site"); a.add_argument("--release"); a.add_argument("--json"); a.add_argument("--all", action="store_true")
a = a.parse_args()
SEEN = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "landed-seen.json"), encoding="utf-8"))["seen"]   # looked at by a person, once
IN, PART = .6, .25          # the share of the lines of a patch that has to be found; 60% is the mark of the audit
CODE = re.compile(r"\.(mjs|js|py|css|html|sh)$")
def git(repo, *w):
    r = subprocess.run(["git", "-C", repo, *w], capture_output=True)
    if r.returncode: sys.exit(f"git {' '.join(w[:3])}: {r.stderr.decode()[:300]}")
    return r.stdout.decode("utf-8", "replace")
def added(text, skip=None):
    """(file, line) for each added line that is long enough to mean something."""
    f = None
    for l in text.split("\n"):
        if l.startswith("+++ "): f = l[6:].strip()
        elif l.startswith("+") and f and not (skip and skip.search(f)):
            l = l[1:].strip()
            if len(l) >= 15: yield f, l
# 1. every line of the site, with the first commit that added it
commits, when = [], {}
def index(ref, *not_in):
    c = None
    for l in git(a.site, "log", "--reverse", "--first-parent", "-m", "-p", "-U0", "--no-color", "--format=%x00%H %ct", ref, *not_in).split("\n"):
        if l.startswith("\0"): h, t = l[1:].split(); c = len(commits); commits.append((h, int(t)))
        elif l.startswith("+") and not l.startswith("+++ "):
            l = l[1:].strip()
            if len(l) >= 15: when.setdefault(l, c)
index("origin/dev"); live = len(commits)
if a.release: index("origin/" + a.release, "^origin/dev")
tag = {}
for l in git(a.site, "for-each-ref", "--format=%(refname:short) %(objectname) %(*objectname)", "refs/tags").split("\n"):
    if l.startswith("v"): name, *h = l.split(); tag[h[-1]] = name
def version(c):
    if c >= live: return a.release
    return next((tag[h] for h, _ in commits[c:live] if h in tag), "dev, no version yet")
# 2. every pull request, with the lines of its patches
NOT = re.compile(r"(^|/)tests?/|^issues/|README\.md$")
out, left = [], collections.defaultdict(list)
DEV = git(a.issues, "rev-list", "--first-parent", "--reverse", "origin/dev").split()
for ref in sorted((r for r in git(a.issues, "for-each-ref", "--format=%(refname)", "refs/pull").split() ), key=lambda r: int(r.split("/")[2])):
    base = git(a.issues, "merge-base", "origin/dev", ref).strip(); sent = int(git(a.issues, "log", "-1", "--format=%ct", ref))
    names = [f for f in git(a.issues, "diff", "--name-only", "--diff-filter=AM", base, ref).split("\n") if f.startswith("issues/")]
    if not names and base == git(a.issues, "rev-parse", ref).strip():   # merged as it was: compare with dev as it stood before
        lo, hi = 0, len(DEV) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if subprocess.run(["git", "-C", a.issues, "merge-base", "--is-ancestor", base, DEV[mid]]).returncode: lo = mid + 1
            else: hi = mid
        if lo: names = [f for f in git(a.issues, "diff", "--name-only", "--diff-filter=AM", git(a.issues, "merge-base", DEV[lo - 1], ref).strip(), ref).split("\n") if f.startswith("issues/")]
    pr = int(ref.split("/")[2])
    if not names: left["no file in issues/"].append(pr); continue
    kinds = [(f, "patch") for f in names if f.endswith(".patch")] or [(f, "code") for f in names if CODE.search(f) and "/work" in f]
    if not kinds: left["words or pictures only"].append(pr); continue
    for f, kind in kinds:
        text = git(a.issues, "show", f"{ref}:{f}")
        lines = list(dict.fromkeys(l for _, l in added(text, NOT))) or list(dict.fromkeys(l for _, l in added(text))) if kind == "patch" else list(dict.fromkeys(l.strip() for l in text.split("\n") if len(l.strip()) >= 15))
        # a line that the site had long before the patch was sent proves nothing
        new = [l for l in lines if l not in when or commits[when[l]][1] >= sent - 3600]
        use = new if len(new) >= 3 else lines
        if not use: left["no line to compare"].append(pr); continue
        at = sorted(when[l] for l in use if l in when); share = len(at) / len(use)
        verdict = "in" if share >= IN else "part" if share >= PART else "not in"
        v = version(at[math.ceil(IN * len(use)) - 1]) if verdict == "in" else None
        if v == a.release and v: verdict = "in the release"
        if verdict in ("not in", "part") and str(pr) in SEEN: verdict = "seen: " + SEEN[str(pr)]["verdict"]
        n = re.match(r"issues/\D*(\d+)", f)
        out.append({"pr": int(ref.split("/")[2]), "issue": int(n[1]) if n else None, "file": f, "kind": kind, "lines": len(use), "found": round(share, 2), "verdict": verdict, "version": v})
print(len({o["pr"] for o in out}), "pull requests with something for the site,", len(out), "files:", dict(collections.Counter(f'{o["verdict"]} ({o["kind"]})' for o in out)))
for o in out:
    if a.all or (o["verdict"] in ("not in", "part") and o["kind"] == "patch"):
        print(f'#{o["issue"]} PR {o["pr"]} {o["verdict"]}{" since " + o["version"] if o["version"] else ""}, {o["found"]:.0%} of {o["lines"]} lines: {o["file"].split("/work/")[-1]}')
loose = sorted({o["pr"] for o in out if o["kind"] == "code" and o["verdict"] != "in"})
print(f"Code without a patch, to be looked at by hand if it was meant for the site: {len(loose)} pull requests{': ' + ', '.join(map(str, loose)) if a.all else ' (--all names them)'}")
for why, prs in left.items(): print(f"Not compared, {why}: {len(set(prs))}{': ' + ', '.join(map(str, sorted(set(prs)))) if a.all else ''}")
if a.json: json.dump(out, open(a.json, "w"), indent=1)
