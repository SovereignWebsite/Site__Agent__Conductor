#!/usr/bin/env python3
"""Build activity/index.html: the work on Send in the last 8 and 24 hours, counted from Git and GitHub, never typed by hand.
Use: python3 activity/build.py <checkout of Issues__Send> <checkout of the site> <checkout of the API>. Each checkout is fetched first, all branches."""
import collections, datetime, html, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ISS, SITE, API = sys.argv[1:4]; TOP = subprocess.check_output(["git", "-C", HERE, "rev-parse", "--show-toplevel"], text=True).strip()
e = lambda s: html.escape(str(s), quote=True); run = lambda *a: subprocess.run(a, capture_output=True, text=True, check=True).stdout
api = lambda *a: json.loads(run("gh", "api", *a)); NOW = datetime.datetime.now(datetime.timezone.utc); T0 = int(NOW.timestamp()); H = 3600
iso = lambda h: (NOW - datetime.timedelta(hours=h)).strftime("%Y-%m-%dT%H:%M:%SZ"); epoch = lambda s: int(datetime.datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp())
I, S, W, A = "SovereignWebsite/Issues__Send", "SGit-AI/SGit-AI__Website__Send", (8, 24), re.compile(r"\bc[lg]-\d+\.[a-z0-9]+(?:\.[a-z0-9]+)*")
def pages(path, n=6):          # newest first, until a page is not full
    out = []
    for p in range(1, n + 1):
        got = api(f"{path}{'&' if '?' in path else '?'}per_page=100&page={p}"); got = got.get("workflow_runs", got) if isinstance(got, dict) else got; out += got
        if len(got) < 100: break
    return out

# commits: all branches, once each. What the site builds from its sources (www/) and pictures are not lines that somebody wrote
def commits(repo, name, path=None):
    run("git", "-C", repo, "fetch", "-q", "origin", "+refs/heads/*:refs/remotes/origin/*"); edge = set(open(f"{repo}/.git/shallow").read().split()) if os.path.exists(f"{repo}/.git/shallow") else set(); out = []
    for block in run("git", "-C", repo, "log", "--remotes=origin", "--no-merges", f"--since={iso(24)}", "--numstat", "--format=%x1e%H%x1f%ct%x1f%B%x1f", *(["--", path] if path else [])).split("\x1e")[1:]:
        sha, t, body, stat = block.split("\x1f"); add = cut = 0
        if int(t) < T0 - 24 * H: continue
        for l in stat.strip().splitlines():
            a, c, f = l.split("\t", 2)
            if sha not in edge and a != "-" and not f.startswith("www/"): add += int(a); cut += int(c)
        who = re.search(r"^Agent: (\S+?)(?:@\S+)?$", body, re.M); who = who[1] if who else "without a name"
        out.append(dict(repo=name, t=int(t), who=who, title=body.strip().splitlines()[0], named=set(A.findall(re.sub(r"^(?:Agent|Read by).*$", "", body, flags=re.M))) - {who}, add=add, cut=cut, sha=sha))
    return out
with ThreadPoolExecutor(8) as x:
    fc = [x.submit(commits, ISS, "Issues"), x.submit(commits, SITE, "The site"), x.submit(commits, API, "The code of the API"), x.submit(commits, TOP, "My notes and pages", "site/factory/dinis-cruz/cl-1/send")]
    fi = x.submit(pages, f"repos/{I}/issues?state=all&sort=updated&direction=desc&since={iso(24)}"); fm = x.submit(pages, f"repos/{I}/issues/comments?since={iso(24)}"); fr = x.submit(pages, f"repos/{S}/actions/runs?created=%3E{iso(24)}")
    size = {n: x.submit(api, f"repos/{r}") for n, r in (("Issues", I), ("The site", S), ("The code of the API", S + "__API"))}
    total = {q: x.submit(api, "-X", "GET", "search/issues", "-f", f"q=repo:{I} is:issue is:{q}", "-F", "per_page=1") for q in ("open", "closed")}
    C, issues, notes, runs = [c for f in fc for c in f.result()], fi.result(), fm.result(), fr.result(); size = {n: f.result() for n, f in size.items()}; total = {q: f.result()["total_count"] for q, f in total.items()}
within = lambda t, h: t >= T0 - h * H; two = lambda items, t: [sum(within(t(i), h) for i in items) for h in W]
real = [i for i in issues if "pull_request" not in i]; prs = [i for i in issues if "pull_request" in i]; born = lambda i: epoch(i["created_at"]); shut = lambda i: epoch(i["closed_at"])
opened, closed = [i for i in real if within(born(i), 24)], [i for i in real if i["closed_at"] and within(shut(i), 24)]; notes = [n for n in notes if within(epoch(n["created_at"]), 24)]
signed = lambda n: next(iter(A.findall(n["body"][:220]) or A.findall(n["body"][-250:])), None)
live = [c for c in C if c["repo"] == "The site" and c["sha"] in set(run("git", "-C", SITE, "rev-list", f"--since={iso(24)}", "origin/dev").split())]
def agents(h):
    t = collections.defaultdict(lambda: [0, 0, 0])
    for c in C:
        if within(c["t"], h):
            t[c["who"]][0] += 1
            for n in c["named"]: t[n][1] += 1
    for n in notes:
        if within(epoch(n["created_at"]), h) and signed(n): t[signed(n)][2] += 1
    return {k: v for k, v in t.items() if k not in ("without a name", "cl-1.send")}          # cl-1.send is how the titles of my commits begin, and nobody's name
AG = {h: agents(h) for h in W}; D = json.load(open(f"{HERE}/../decisions/decisions.json")); ST = json.load(open(f"{HERE}/../status/status.json"))
src = run("git", "-C", SITE, "ls-tree", "-r", "--name-only", "origin/dev").splitlines(); tests = run("git", "-C", SITE, "grep", "-hcE", r"^\s*(for \(.*\) )?test\(", "origin/dev", "--", "tests/*.mjs").split()
done = [r for r in runs if r["conclusion"] in ("success", "failure")]

num = lambda n: f"{n:,}"; day = lambda t: datetime.datetime.fromtimestamp(t, datetime.timezone.utc).strftime("%d %b %H:%M"); link = lambda i: f'<a href="{e(i["html_url"])}">{e(i["title"])}</a> <span class="k">#{i["number"]}</span>'
tile = lambda name, pair, note="": f'<li><span>{name}</span><b>{num(pair[1])}</b><small>{num(pair[0])} in the last 8 hours{note}</small></li>'
hours = [[c for c in C if T0 - (k + 1) * H <= c["t"] < T0 - k * H] for k in range(23, -1, -1)]; hour0 = lambda k: (NOW - datetime.timedelta(hours=24 - k)).strftime("%H:%M"); top = max(1, max(map(len, hours))); step = next(s for s in (1, 2, 5, 10, 20, 50, 100) if top / s <= 4); most = -(-top // step) * step
Y = lambda v: 150 - 130 * v / most; bars = ""
for k, h in enumerate(hours):
    y = Y(len(h)); r = min(4, 150 - y); words = f"{hour0(k)} to {hour0(k + 1)} UTC: {len(h)} commits"
    bars += (f'<path d="M{34 + k * 28} 150V{y + r:.1f}q0 {-r:.1f} {r:.1f} {-r:.1f}h{26 - 2 * r:.1f}q{r:.1f} 0 {r:.1f} {r:.1f}V150z"/>' if h else "") + f'<rect data-t="{words}" x="{33 + k * 28}" y="10" width="28" height="140"/>'
grid = "".join(f'<line x1="32" x2="706" y1="{Y(v):.1f}" y2="{Y(v):.1f}"/><text x="26" y="{Y(v) + 4:.1f}" text-anchor="end">{v}</text>' for v in range(0, most + 1, step)); axis = "".join(f'<text x="{33 + k * 28}" y="170">{hour0(k)}</text>' for k in range(0, 24, 4))
rows = lambda items: "".join(items) or '<tr><td colspan="9">None</td></tr>'; per = lambda n, k: sum(c["repo"] == n and within(c["t"], k) for c in C)
lines = lambda n, k: "+{:,} / -{:,}".format(*(sum(c[x] for c in C if c["repo"] == n and within(c["t"], k)) for x in ("add", "cut")))
repos = rows(f'<tr><th scope="row">{e(n)}</th><td>{per(n, 8)}</td><td>{per(n, 24)}</td><td>{lines(n, 24)}</td><td>{f"{size[n]["size"] / 1024:.1f} MB" if n in size else "-"}</td></tr>' for n in ("The site", "Issues", "The code of the API", "My notes and pages"))
people = rows(f'<tr><th scope="row">{e(k).replace("-", "&#8209;").replace(".", ".<wbr>")}{"" if k in AG[8] else " <span class=k>(before that)</span>"}</th>' + "".join(f"<td>{n}</td>" for n in v) + "</tr>" for k, v in sorted(AG[24].items(), key=lambda x: -sum(x[1])))
T, X = "Work on Send: the last 8 and 24 hours", "Releases, commits, tasks opened and closed, which agents worked, and the size of the code. Counted from Git and GitHub."
head = open(f"{HERE}/../decisions/index.html", encoding="utf-8").read().split("</head>")[0].replace("/send/decisions/", "/send/activity/")
head = re.sub(r"(<title>)[^<]*", rf"\g<1>{T}", head); head = re.sub(r'((?:og|twitter):title" content=")[^"]*', rf"\g<1>{T}", head); head = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', rf"\g<1>{X}", head)
head = head.replace("</style>", """main{max-width:860px}.tiles{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));list-style:none;margin:0 0 20px;padding:0}.tiles li{background:var(--card);border:1px solid var(--line);border-radius:14px;margin:0;padding:14px}.tiles span,.tiles small{color:var(--mute);display:block}.tiles b{display:block;font-size:1.9rem;line-height:1.25}
.t{overflow-x:auto}table{border-collapse:collapse;width:100%}th,td{border-top:1px solid var(--line);font-variant-numeric:tabular-nums;padding:8px 10px 8px 0;text-align:right;vertical-align:top}th:first-child,td.l{text-align:left}th{font-weight:600}thead th{border:0;color:var(--mute);font-size:.9rem}
svg{display:block;height:auto;width:100%}svg path{fill:var(--a)}svg line{stroke:var(--line)}svg text{fill:var(--mute);font-size:12px}svg rect{fill:transparent}svg rect:hover{fill:var(--a);fill-opacity:.12}#tip{color:var(--mute);margin:6px 0 0;min-height:1.5em}h2{margin-bottom:8px}@media(max-width:600px){svg text{font-size:20px}th,td{font-size:.9rem;padding-right:6px}}summary{cursor:pointer;min-height:44px;padding-top:10px}
</style>""")
open(f"{HERE}/index.html", "w", encoding="utf-8").write(head + f"""</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede">Made on {NOW.strftime("%d %B %Y, %H:%M UTC")}, and again at least every two hours. The large number is for 24 hours. What is worked on now: <a href="../status/">Where Send is today</a>. What waits for Dinis: <a href="../decisions/">{len(D["waiting"])} decisions</a>.</p>
<ul class="tiles">{tile("Releases that went live", two(live, lambda c: c["t"]))}{tile("Commits, on all branches", two(C, lambda c: c["t"]))}{tile("Agents that worked", [len(AG[h]) for h in W])}{tile("Tasks opened", two(opened, born))}{tile("Tasks closed", two(closed, shut))}{tile("Pull requests handed in", two([p for p in prs if within(born(p), 24)], born))}{tile("Comments on tasks", two(notes, lambda n: epoch(n["created_at"])))}{tile("Full rounds of tests", two(done, lambda r: epoch(r["created_at"])), f", {sum(r['conclusion'] == 'failure' for r in done)} of {len(done)} failed" if done else "")}</ul>
<section aria-labelledby="hours"><h2 id="hours">Commits in each hour</h2>
<svg viewBox="0 0 712 176" role="img" aria-label="Commits in each of the last 24 hours, {num(len(C))} together. The numbers are in the table below.">{grid}{bars}{axis}</svg><p id="tip" aria-live="polite">UTC. Point at an hour for its number.</p>
<details><summary>The same as a table</summary><div class="t"><table><thead><tr><th scope="col">Hour, UTC</th><th scope="col">Commits</th></tr></thead><tbody>{"".join(f'<tr><th scope="row">{hour0(k)} to {hour0(k + 1)}</th><td>{len(h)}</td></tr>' for k, h in enumerate(hours))}</tbody></table></div></details></section>
<section aria-labelledby="live"><h2 id="live">Went live</h2><ul>{"".join(f'<li><span class="k">{day(c["t"])}</span> <a href="https://github.com/{S}/commit/{c["sha"]}">{e(c["title"])}</a></li>' for c in sorted(live, key=lambda c: -c["t"])) or "<li>Nothing</li>"}</ul></section>
<section aria-labelledby="who"><h2 id="who">Agents that worked, 24 hours</h2><div class="t"><table><thead><tr><th scope="col">Agent</th><th scope="col">Commits</th><th scope="col">Named by others</th><th scope="col">Comments</th></tr></thead><tbody>{people}</tbody></table></div><p class="k">"Named by others": work of other accounts comes in as a commit that names its maker. "Before that": not seen in the last 8 hours. An agent that only sends messages is not seen here. <a href="../agents/">All agents of Send</a></p></section>
<section aria-labelledby="tasks"><h2 id="tasks">Tasks</h2><p>{num(total["open"])} open and {num(total["closed"])} closed, of all time. {len(ST["working"])} are worked on now.</p><h3>Closed in 24 hours: {len(closed)}</h3><ul>{"".join(f"<li>{link(i)}</li>" for i in sorted(closed, key=shut, reverse=True)) or "<li>None</li>"}</ul><details><summary>Opened in 24 hours: {len(opened)}</summary><ul>{"".join(f"<li>{link(i)}</li>" for i in sorted(opened, key=born, reverse=True))}</ul></details></section>
<section aria-labelledby="code"><h2 id="code">The code</h2><div class="t"><table><thead><tr><th scope="col">Repository</th><th scope="col">Commits, 8 h</th><th scope="col">24 h</th><th scope="col">Lines, 24 h</th><th scope="col">Size at GitHub</th></tr></thead><tbody>{repos}</tbody></table></div><p class="k">The site has {num(len([f for f in src if not f.startswith("www/")]))} source files and {num(sum(map(int, tests)))} places in its tests that start a test. Lines are counted in each commit, so work that was joined from another branch can count twice. Built pages and pictures are left out.</p></section>
</main>
<script>document.querySelector("svg").addEventListener("pointerover",function(v){{var t=v.target.getAttribute("data-t");if(t)document.getElementById("tip").textContent=t}})</script>
</body>
</html>
""")
print(f"{len(C)} commits, {len(AG[24])} agents, {len(live)} releases, {len(opened)} opened, {len(closed)} closed, {len(done)} test rounds")
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
