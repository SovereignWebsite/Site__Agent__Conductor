#!/usr/bin/env python3
"""How issues go through our hands, in numbers. Read only: a full clone of Issues__Send and the versions.json of the site; no network.
Use: python3 flow.py <clone of Issues__Send> <versions.json> [when the newest version went live]
versions.json is website/data/versions.json in SGit-AI/SGit-AI__Website__Send. Its newest versions have no time until a later release adds it, so it can be given: 2026-12-31T10:55Z"""
import collections, datetime as D, json, os, re, statistics as S, subprocess, sys
R, VF = sys.argv[1:3]; NEWEST = sys.argv[3] if len(sys.argv) > 3 else None
git = lambda *a: subprocess.run(["git", "-C", R, *a], capture_output=True, text=True).stdout
ts = lambda s: D.datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp()
load = lambda p: json.load(open(os.path.join(R, p), encoding="utf-8"))
def say(what, h): h = sorted(h); print(f"{what}: {len(h)}, median {S.median(h):.1f} h, nine in ten within {h[int(.9 * len(h))]:.1f} h")
snap = load("data/github-issues.json"); now = ts(snap["read_at"]); G = {i["number"]: i for i in snap["issues"]}
F = {n: load(f"issues/send-{n}/issue.json") for n in G if os.path.isfile(os.path.join(R, f"issues/send-{n}/issue.json"))}
op = [n for n in F if F[n]["status"] != "closed"]
print("list read", snap["read_at"], "| folders", len(F), "| open in the folders", len(op))
age = [(now - F[n]["created_at"] / 1000) / 86400 for n in op]
print("age of the open ones, days: median %.1f, oldest %.1f, over 7 days %d" % (S.median(age), max(age), sum(a > 7 for a in age)))
own = collections.Counter()
for n in op:
    m = re.search(r"^\W*Owner[^:\n]*:\W*(.*)$", open(os.path.join(R, f"issues/send-{n}/README.md"), encoding="utf-8").read(), re.M)
    own["no owner line" if not m else "says nobody" if re.match(r"(nobody|whoever|to be agreed|none|not yet|not set|open)", m[1], re.I) else "names one"] += 1
print("owner:", dict(own))
talk = [n for n in op if G[n]["comments"]]
late = [n for n in talk if ts(G[n]["updated_at"]) - ts(F[n]["properties"].get("github_comments", {}).get("read_at", "2026-12-01T00:00Z")) > 300]
print(f"open with comments {len(talk)}, changed on GitHub since its comments were last read {len(late)}")
closed = {}
cur = t = None
for l in git("log", "--reverse", "--format=@@%ct", "-p", "-U0", "--", "issues/*/issue.json").split("\n"):
    if re.fullmatch(r"@@\d+", l): t = int(l[2:])
    elif l.startswith("diff --git"): m = re.search(r"send-(\d+)/issue\.json$", l); cur = int(m[1]) if m else None
    elif cur and (m := re.match(r'\+ "status": "(\w+)"', l)): closed[cur] = t if m[1] == "closed" else None
say("opened to closed", [(t - F[n]["created_at"] / 1000) / 3600 for n, t in closed.items() if t and n in F])
added, t = {}, 0
for l in git("log", "origin/dev", "--reverse", "--diff-filter=A", "--format=@%ct", "--name-only", "--", "issues").split("\n"):
    if re.fullmatch(r"@\d+", l): t = int(l[1:])
    elif l: added.setdefault(l, t)
wait = []
for l in git("for-each-ref", "--format=%(refname:short) %(committerdate:unix)", "refs/remotes/origin").split("\n"):
    if not re.match(r"origin/c[lg]-", l): continue
    b, t = l.split(); base = git("merge-base", "origin/dev", b).strip()
    fs = [f for f in git("diff", "--name-only", "--diff-filter=A", base, b).split("\n") if "/work" in f]
    got = [added[f] for f in fs if f in added]
    if fs and len(got) * 2 >= len(fs) and max(got) >= int(t): wait.append((max(got) - int(t)) / 3600)
say("branch finished to joined in Issues__Send", wait)
V = json.load(open(VF, encoding="utf-8"))["versions"]; named, last = collections.defaultdict(list), ts(NEWEST) if NEWEST else None
for v in V:  # newest first; a version without a time went live together with a later one
    last = ts(v["released"]) if v.get("released") else last
    if last:
        for m in re.finditer(r"issues? ((?:\d+(?:, and |, | and )?)+)", v["title"] + " " + v["notes"]):
            for n in re.findall(r"\d+", m[1]): named[int(n)].append((last, v["version"]))
hand = {(int(m[1]), m[2], t) for f, t in added.items() if (m := re.match(r"issues/send-(\d+)/work/(c[lg]-\d[^/]*)/.*\.patch$", f))}
live, no = [], []
for n, who, t in hand:
    after = [x for x in named[n] if x[0] >= t]
    live.append((min(after)[0] - t) / 3600) if after else no.append(((now - t) / 3600, n, who))
say("patch joined to the first live version that names its issue", live)
print("patches whose issue no later live version names:", len(no))
for h, n, who in sorted(no, reverse=True):
    print(f"  #{n} {who}, {h:.0f} h, issue {F[n]['status'] if n in F else 'without a folder'}")
