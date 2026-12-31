#!/usr/bin/env python3
"""Build index.html from decisions.json. Use: python3 decisions/build.py"""
import html, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(os.path.join(HERE, "decisions.json"), encoding="utf-8"))
e = lambda s: html.escape(str(s), quote=True)
head = open(os.path.join(HERE, "..", "workflow", "index.html"), encoding="utf-8").read().split("<style>")[0]
T, A = "Waiting for Dinis: sessions that need his word", "Each session that needs a decision from Dinis Cruz: what it is about, why it needs him, and a link that opens it."
head = re.sub(r"(<title>)[^<]*", rf"\g<1>{T}", head); head = re.sub(r'((?:og|twitter):title" content=")[^"]*', rf"\g<1>{T}", head)
head = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', rf"\g<1>{A}", head).replace("/send/workflow/", "/send/decisions/")
MONTHS = "January February March April May June July August September October November December".split()
url = lambda s: "https://claude.ai/code/" + s
iss = lambda ns: ", ".join(f'<a href="https://github.com/SovereignWebsite/Issues__Send/issues/{n}">issue {n}</a>' for n in ns)
def card(k, w):
    say = f'<h3>What to say</h3><blockquote id="say{k}">{e(w["say"])}</blockquote><p><button type="button" data-copy="say{k}">Copy these words</button></p>' if w["say"] else ""
    return f'''<section aria-labelledby="h{k}">
<h2 id="h{k}"><span class="n">{k}</span>{e(w["title"])}</h2>
<p class="who">{e(w["agent"])}{f', since {int(w["since"][8:10])} {MONTHS[int(w["since"][5:7]) - 1]}' if w.get("since") else ""}{", with " + e(", ".join(w["also"])) if w.get("also") else ""}. {"An answer on the page will count once Messages can check that it is yours. Until then, say it in the session too." if w.get("will_count") is True and not w.get("about") else "An answer on the page is a note: say it in the session too."}</p>
<ul>{"".join(f"<li>{e(c)}</li>" for c in w["context"])}</ul>
<p><strong>Why you:</strong> {e(w["why"])}<br><strong>What it unlocks:</strong> {e(w["unlocks"])}</p>
{say}
<p><a class="go" href="{url(w["session"])}">Open the session of {e(w["agent"])}</a></p>
<p class="k">Background: {iss(w["issues"])}</p>
</section>'''
n = len(D["waiting"])
look = "".join(f'<li><strong>{e(r["title"])}</strong><br>{e(r["text"])}<br>{" ".join(f'<a class="go" href="{e(u)}">{e(t)}</a>' for t, u in r["links"])}<br><strong>Question:</strong> {e(r["ask"])} <span class="k">Background: {iss([r["issue"]])}</span></li>' for r in D.get("review", []))
done = "".join(f'<li>{e(d["when"])}: <a href="{url(d["session"])}">{e(d["agent"])}</a>, {e(d["text"])}</li>' for d in D["done"])
maybe = "".join(f'<li><a href="{e(m.get("url") or url(m["session"]))}">{e(m["agent"])}</a>. {e(m["text"])}</li>' for m in D["maybe"])
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(head + f'''<style>
:root{{--bg:#f7f6f2;--card:#fff;--ink:#1d1f24;--mute:#555b67;--line:#c9ccd3;--a:#1f5bc4;--on:#fff;--soft:#eef1f7}}
@media (prefers-color-scheme:dark){{:root{{--bg:#121417;--card:#1b1e23;--ink:#e9eaee;--mute:#a3a9b5;--line:#3a3f48;--a:#7fadff;--on:#10131a;--soft:#242830}}}}
*{{box-sizing:border-box}}
body{{margin:0;overflow-wrap:anywhere;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
main{{max-width:760px;margin:0 auto;padding:24px 16px 48px}}
h1{{font-size:1.6rem;line-height:1.25;margin:0 0 8px}}h2{{font-size:1.2rem;margin:0}}h3{{font-size:1rem;margin:16px 0 4px}}
.lede,.k,.who,footer{{color:var(--mute)}}.who{{margin:2px 0 10px}}.k{{font-size:.95rem;margin-bottom:0}}
section{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin:0 0 20px}}
.n{{display:inline-block;min-width:1.7em;height:1.7em;border-radius:50%;background:var(--a);color:var(--on);text-align:center;font-size:.85rem;line-height:1.7em;margin-right:8px}}
ul{{padding-left:20px}}li{{margin:4px 0}}a{{color:var(--a)}}
blockquote{{margin:0;padding:12px 14px;background:var(--soft);border-left:4px solid var(--a);border-radius:6px}}
.go,button{{display:inline-block;min-height:44px;padding:10px 16px;border-radius:10px;font:inherit;font-weight:600}}
.look{{list-style:none;padding:0}}.look li{{padding:12px 0;border-top:1px solid var(--line)}}.look li:first-child{{border:0}}.look .go{{margin:8px 6px 8px 0}}
.go{{background:var(--a);color:var(--on);text-decoration:none}}button{{background:none;color:var(--ink);border:1px solid var(--mute);cursor:pointer}}
</style>
</head>
<body>
<main>
<h1>Waiting for Dinis</h1>
<p class="lede">First, what there is to look at. Then {n} sessions that need your word: open one, read what it asks, then answer there by voice or by pasting the words. The first ones unlock the most. Last checked {e(D["checked_at"])}.</p>
<p><a class="go" href="https://send.sgit.ai/admin/decisions/">Answer them in the browser, on Send</a></p>
<section aria-labelledby="look"><h2 id="look">To look at</h2><ul class="look">{look}</ul></section>
{"".join(card(k, w) for k, w in enumerate(D["waiting"], 1))}
<section aria-labelledby="maybe"><h2 id="maybe">Also</h2><ul>{maybe}</ul></section>
<section aria-labelledby="done"><h2 id="done">Done</h2>{f"<ul>{done}</ul>" if done else "<p>Nothing yet. An item moves here when the session has your answer.</p>"}</section>
<footer><p>The links open only for someone signed in to the account that runs the session. Decisions are recorded on the issues. This page only says where to go. Everything else is on <a href="../status/">Where Send is today</a>. The numbers for Send are on <a href="../kpis/">a page of their own</a>. Kept by cl-1.send.conductor@dinis, from <a href="decisions.json">decisions.json</a>.</p></footer>
</main>
<script>
document.addEventListener('click', function (ev) {{
  var b = ev.target.closest('[data-copy]'); if (!b) return
  navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent).then(function () {{ b.textContent = 'Copied' }}, function () {{ b.textContent = 'Select the words and copy them' }})
}})
</script>
</body>
</html>
''')
print(n, "waiting")
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
