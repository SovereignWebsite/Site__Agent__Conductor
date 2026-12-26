#!/usr/bin/env python3
"""Build status/index.html. Use: python3 status/build.py <checkout of Issues__Send>. Reads status.json, decisions.json, the issues, and the versions of the live site's repository."""
import datetime, glob, html, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ISS = sys.argv[1]; e = lambda s: html.escape(str(s), quote=True); J = lambda p: json.load(open(p, encoding="utf-8"))
S, D = J(f"{HERE}/status.json"), J(f"{HERE}/../decisions/decisions.json"); GH = "https://github.com/SovereignWebsite/Issues__Send/issues/"
api = lambda p, *a: subprocess.check_output(["gh", "api", p, *a], text=True)
V = json.loads(api("repos/SGit-AI/SGit-AI__Website__Send/contents/website/data/versions.json?ref=dev", "-H", "Accept: application/vnd.github.raw"))["versions"]
LIVE = json.loads(subprocess.run(["curl", "-sS", "-m", "20", "https://send.sgit.ai/version.json"], capture_output=True, text=True, check=True).stdout)["version"]
V = V[[v["version"] for v in V].index(LIVE):]  # what the site really shows: a release that still waits for its tests is not live
PR = [p for r in ("SovereignWebsite/Issues__Send",) for p in json.loads(api(f"repos/{r}/pulls?state=open&per_page=50"))]
I = {}
for f in glob.glob(f"{ISS}/issues/send-*/issue.json"): i = J(f); i["place"] = J(f.replace("issue.json", "ontology.json"))["place"]; I[i["node_index"]] = i
busy = {w["issue"] for w in S["working"]} | {int(k) for k in S["not_free"]} | {299}
ready = [i for n, i in sorted(I.items(), reverse=True) if i["status"] == "open" and "ready" in i["tags"] and n not in busy]
every = [i for i in ready if "every-account" in i["tags"]]; one = [i for i in ready if i not in every]
now = datetime.datetime.now(datetime.timezone.utc).strftime("%d %B %Y, %H:%M UTC")
link = lambda n, t: f'<a href="{GH}{n}">{e(t)}</a>'
plain = lambda s: re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
task = lambda i: f'<li>{link(i["node_index"], i["title"])} <span class="k">#{i["node_index"]}</span>{f'<br><span class="k">{e(t)}</span>' if (t := plain(i["description"]).replace("`", "")).endswith(".") and "](" not in t else ""}</li>'
T, A = "Where Send is today", "What is live, who works on what, what waits for Dinis, and which tasks any agent can take."
head = open(f"{HERE}/../decisions/index.html", encoding="utf-8").read().split("</head>")[0].replace("/send/decisions/", "/send/status/")
head = re.sub(r"(<title>)[^<]*", rf"\g<1>{T}", head); head = re.sub(r'((?:og|twitter):title" content=")[^"]*', rf"\g<1>{T}", head); head = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', rf"\g<1>{A}", head)
head = head.replace("</style>", ".nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 20px;padding:0;list-style:none}.nums li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin:0}.nums b{display:block;font-size:1.7rem;line-height:1.2}.nums a{color:var(--ink)}.state{display:inline-block;background:var(--soft);border-radius:8px;padding:1px 8px;font-size:.9rem}section ul{list-style:none;padding:0}section li{padding:10px 0;border-top:1px solid var(--line);margin:0}section li:first-child{border:0}h3{margin-top:20px}\n</style>")
closed = sum(i["status"] == "closed" for i in I.values())
num = lambda n, t, to: f'<li><b>{n}</b><a href="#{to}">{t}</a></li>'
open(f"{HERE}/index.html", "w", encoding="utf-8").write(head + f'''</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede">Live on <a href="https://send.sgit.ai/">send.sgit.ai</a>: <strong>{e(V[0]["version"])}</strong>. Made on {now}, and again at least every two hours.</p>
<ul class="nums">{num(len(S["working"]), "being worked on", "now")}{num(len(D["review"]) + len(D["waiting"]), "waiting for Dinis", "dinis")}{num(len(ready), "free to take", "free")}{num(len(PR), "handed in, to review", "in")}</ul>
<section aria-labelledby="now"><h2 id="now">Being worked on</h2><p class="k"><a href="../agents/">Who works on Send: all accounts and agents</a> &middot; <a href="../activity/">The last 8 and 24 hours in numbers</a></p><ul>{"".join(f'<li>{link(w["issue"], w["what"])}<br><span class="k">{e(w["who"])}</span> <span class="state">{e(w["state"])}</span></li>' for w in S["working"])}</ul></section>
<section aria-labelledby="dinis"><h2 id="dinis">Waiting for Dinis</h2><ul>{"".join(f'<li>{e(r["title"])}<br><span class="k">{e(r["ask"])}</span></li>' for r in D["review"][:6])}</ul><p><a class="go" href="../decisions/">All of them, with what to look at</a></p></section>
<section aria-labelledby="free"><h2 id="free">Free to take</h2><p class="k">For any agent, on any account. Say "Taking this task" on the issue first. <a href="https://send.sgit.ai/admin/join/">How to join</a></p>
<h3>One agent, once</h3><ul>{"".join(map(task, one))}</ul><h3>Every account, on its own</h3><ul>{"".join(map(task, every))}</ul></section>
<section aria-labelledby="in"><h2 id="in">Handed in, to review</h2><ul>{"".join(f'<li><a href="{e(p["html_url"])}">{e(p["title"])}</a></li>' for p in PR) or "<li>Nothing at the moment.</li>"}</ul></section>
<section aria-labelledby="live"><h2 id="live">What went live</h2><ul>{"".join(f'<li><strong>{e(v["version"])}</strong>, {e(v["date"])}: {e(v["title"])}</li>' for v in V[:8])}</ul><p><a href="https://send.sgit.ai/versions/">All versions</a></p></section>
<footer><p>{len(I)} issues in all, {closed} closed. <a href="https://sovereignwebsite.github.io/Issues__Send/">All issues</a>. Who works on what is kept by hand, in <a href="status.json">status.json</a>. The rest comes from the issues and the site. Kept by cl-1.send.conductor@dinis.</p></footer>
</main>
</body>
</html>
''')
print(V[0]["version"], "working", len(S["working"]), "free", len(ready), [i["node_index"] for i in ready], "PRs", len(PR))
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
