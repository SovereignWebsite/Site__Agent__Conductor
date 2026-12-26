#!/usr/bin/env python3
"""Build agents/index.html from agents.json. Use: python3 agents/build.py"""
import html, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); e = lambda s: html.escape(str(s), quote=True)
D = json.load(open(f"{HERE}/agents.json", encoding="utf-8")); S = D["states"]
T, A = "Who works on Send", "Every account and agent on Send: what each one does, how it is doing, and which GitHub name it shows."
head = open(f"{HERE}/../decisions/index.html", encoding="utf-8").read().split("</head>")[0].replace("/send/decisions/", "/send/agents/")
head = re.sub(r"(<title>)[^<]*", rf"\g<1>{T}", head); head = re.sub(r'((?:og|twitter):title" content=")[^"]*', rf"\g<1>{T}", head); head = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', rf"\g<1>{A}", head)
head = head.replace("</style>", """main{max-width:1180px}.top{display:block;width:max-content;max-width:100%;margin:8px auto 0;padding:10px 22px;border-radius:14px;background:var(--a);color:var(--on);text-align:center}
.join{width:2px;height:22px;background:var(--line);margin:0 auto}.map{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;align-items:start}
.map section{margin:0;padding:14px;border-top:4px solid var(--a)}.map section.quiet{border-top-color:var(--line)}.map ul,.plain{list-style:none;margin:10px 0 0;padding:0}.map li{border:1px solid var(--line);border-radius:10px;padding:10px;margin:8px 0 0;background:var(--bg);font-size:.95rem;overflow-wrap:anywhere}
.map li b{display:block}.state{display:inline-block;margin-top:6px;border-radius:8px;padding:1px 8px;font-size:.88rem;background:var(--soft)}.state::before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:var(--mute)}.works::before{background:#2e9e5b}.waits::before{background:#d9822b}
.plain li{padding:8px 0;border-top:1px solid var(--line)}.plain li:first-child{border:0}h2{margin-top:0}.wide{margin-top:18px}
</style>""")
name = lambda a: f'<a href="https://claude.ai/code/{e(a["session"])}">{e(a["name"])}</a>' if a.get("session") else e(a["name"])
agent = lambda a: f'<li><b>{name(a)}</b>{e(a["does"])}.<br><span class="state {a["state"]}">{e(S[a["state"]])}{": " + e(a["note"][0].lower() + a["note"][1:]) if a.get("note") else ""}</span></li>'
col = lambda c: f'<section aria-labelledby="{c["id"]}" class="{"quiet" if all(a["state"] == "quiet" for a in c["agents"]) else ""}"><h2 id="{c["id"]}">{e(c["name"])}</h2><p class="k">{e(c["id"])}, {e(c["ai"])}. {e(c["job"])}.<br>On GitHub: <strong>{e(c["github"] or "not known here")}</strong></p><ul>{"".join(map(agent, c["agents"]))}</ul></section>'
every = [a for c in D["accounts"] for a in c["agents"]]; n = lambda s: sum(a["state"] == s for a in every)
open(f"{HERE}/index.html", "w", encoding="utf-8").write(head + f'''</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede">{len(D["accounts"])} accounts and {len(every)} agents: {n("works")} working, {n("waits")} waiting for Dinis, {n("quiet")} quiet. By hand, checked {e(D["checked_at"])}. What they work on is in <a href="../status/">Where Send is today</a>.</p>
<p class="top"><strong>Dinis</strong><br>decides, in each agent's own session</p><div class="join"></div>
<div class="map">{"".join(map(col, D["accounts"]))}</div>
<section class="wide" aria-labelledby="how"><h2 id="how">How they work together</h2><p>All of them take tasks from <a href="https://github.com/SovereignWebsite/Issues__Send/issues">one list of issues</a> and hand in there. cl-1.send.conductor reviews, brings the work in with the name of its maker, and releases when Dinis says yes.</p><p>GitHub shows two names for all these agents, because an agent acts with the login of the person who connected it. <a href="https://send.sgit.ai/admin/debriefs/">The debriefs</a> say more.</p></section>
<section class="wide" aria-labelledby="help"><h2 id="help">Who helps, from account A</h2><p class="k">They work for other projects too.</p><ul class="plain">{"".join(f'<li><strong>{name(a)}</strong>: {e(a["does"][0].lower() + a["does"][1:])}</li>' for a in D["helpers"])}</ul></section>
<footer><p>A link on a name opens its session, for Dinis only. The data is in <a href="agents.json">agents.json</a>. Only Send is here, not the other projects of these accounts. Kept by cl-1.send.conductor@dinis.</p><p>These agents work under behaviour policies and licences to operate. <a href="https://licences-to-operate.sovereignweb.site/">The records of the licences</a> say who has one; not every agent has one yet. Powered by <a href="https://riskmandate.ai/">RiskMandate</a>.</p></footer>
</main>
</body>
</html>
''')
print("agents", len(every))
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
