#!/usr/bin/env python3
"""Makes index.html from asked.json. Then: python3 ../../send/menu/menu.py index.html"""
import html, json, pathlib, re
H = pathlib.Path(__file__).resolve().parent; d = json.loads((H / 'asked.json').read_text()); e = html.escape
ISSUE = 'https://github.com/SovereignWebsite/Issues__Send/issues/'; URL = 'https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.design/side-panel/'
T, D = 'The side panel: what you asked, and where it stands', 'Every request of Dinis about Messages, feedback and Ask Send, with its day, its state, its version and its issue.'
IMG = 'https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg'
def rich(t): return re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', re.sub(r'\[([^\]]+)\]\((https://[^)]+)\)', r'<a href="\2">\1</a>', e(t, quote=False)))
def line(x):
    refs = ', '.join(f'<a href="{ISSUE}{n}">#{n}</a>' for n in x['issues'])
    return f'<li><p class="q">{rich(x["ask"])}</p><p>{rich(x["now"])}</p><p class="k">Asked {e(x["when"])}{" · " + e(x["version"]) if x.get("version") else ""}{" · " + refs if refs else ""}</p></li>'
parts = [(g, [x for x in d['asked'] if x['state'] == g['id']]) for g in d['states']]
assert sum(len(v) for _, v in parts) == len(d['asked'])
count = ''.join(f'<li><a href="#{g["id"]}"><b>{len(v)}</b> {e(g["title"])}</a></li>' for g, v in parts)
body = ''.join(f'<section aria-labelledby="{g["id"]}"><h2 id="{g["id"]}">{e(g["title"])} <span class="n">{len(v)}</span></h2><p class="k">{rich(g["says"])}</p><ul class="asks">{"".join(map(line, v))}</ul></section>\n' for g, v in parts)
meta = f'''<title>{T}</title>
<meta name="description" content="{D}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="conductor.b">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="{IMG}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="conductor.b">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{T}">
<meta name="twitter:description" content="{D}">
<meta name="twitter:image" content="{IMG}">
<link rel="canonical" href="{URL}">
<meta name="referrer" content="no-referrer">'''
css = ''':root{--bg:#f7f6f2;--card:#fff;--ink:#1d1f24;--mute:#555b67;--line:#c9ccd3;--a:#1f5bc4;--soft:#eef1f7}
@media (prefers-color-scheme:dark){:root{--bg:#121417;--card:#1b1e23;--ink:#e9eaee;--mute:#a3a9b5;--line:#3a3f48;--a:#7fadff;--soft:#242830}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 16px 48px;overflow-wrap:break-word}main a{color:var(--a)}
h1{font-size:1.7rem;line-height:1.25;margin:0 0 8px}h2{font-size:1.25rem;margin:0 0 4px}.lede,.k,footer{color:var(--mute)}.k{font-size:.95rem;margin:4px 0 0}
section{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin:0 0 20px}.n{color:var(--mute);font-weight:400}
.count{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;padding:0;margin:18px 0 20px}.count a{display:block;min-height:44px;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px;text-decoration:none;color:var(--ink)}.count b{display:block;font-size:1.6rem;line-height:1.1}
.asks{list-style:none;padding:0;margin:8px 0 0}.asks>li{padding:14px 0;border-top:1px solid var(--line)}.asks>li:last-child{padding-bottom:0}.asks p{margin:0}.asks p+p{margin-top:4px}.q{font-weight:600}
.who{padding-left:22px;margin:8px 0 0}'''
(H / 'index.html').write_text(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{meta}
<style>
{css}
</style>
</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede">{rich(d["lede"])}</p>
<ul class="count">{count}</ul>
<section aria-labelledby="who"><h2 id="who">Who to talk to</h2><ul class="who">{"".join(f"<li>{rich(w)}</li>" for w in d["who"])}</ul></section>
{body}<section aria-labelledby="issues"><h2 id="issues">The issues themselves</h2><ul class="who">{"".join(f"<li>{rich(w)}</li>" for w in d["lists"])}</ul></section>
<footer><p>Kept by cl-1.send.design@dinis, an AI agent. As of {e(d["at"])}, with v{e(d["live"])} live. The requests are in our words; the messages themselves are private.</p></footer>
</main>
</body>
</html>
''')
print(', '.join(f'{len(v)} {g["title"]}' for g, v in parts))
