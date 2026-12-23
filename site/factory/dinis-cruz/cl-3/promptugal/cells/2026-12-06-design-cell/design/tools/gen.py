#!/usr/bin/env python3
"""D1 mock generator (design lane). Content: Editor c0efb78 articles.json (pinned by
PrompTugal__News__Website content.lock.json), the live home's data figures and texts.
Writes <out>/<option>/mock.html. Usage: python3 gen.py <out-dir>"""
import json, sys, html, os, datetime
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
C = json.load(open(f"{HERE}/content.json"))
BRAND = "/home/user/PrompTugal__News__Website/build/assets/brand"
WM_L = open(f"{BRAND}/promptugal-wordmark-light.svg").read().strip()
WM_D = open(f"{BRAND}/promptugal-wordmark-dark.svg").read().strip()
# The map holds links, so it is a group, not an image (axe nested-interactive); a page with two maps needs two ids.
MAP = open(f"{HERE}/live/map.svg").read().strip().replace('role="img"', 'role="group"', 1)
MAP2 = MAP.replace('"mapt"', '"mapt2"')
POSTER = open(f"{HERE}/poster.b64").read().strip()
E = html.escape
S = {s["id"]: s for s in C}
PT = [s for s in C if not s["intl"]]
W49 = [s for s in PT if s["week"] == 49]
LEAD = S["s27"]
MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
MONL = ["January","February","March","April","May","June","July","August","September","October","November","December"]
def d(s):
    x = datetime.date.fromisoformat(s); return f"{x.day} {MON[x.month-1]}"
def dl(s):
    x = datetime.date.fromisoformat(s); return f"{x.day} {MONL[x.month-1]}"
RC = {"Norte":"#2f6fb0","Centro":"#7a4fb5","Lisboa e Vale do Tejo":"#c0392b","Alentejo":"#b86e00","Algarve":"#1d8a6b","Açores":"#2a8aa6","Madeira":"#55585f","Portugal":"#55585f","International":"#4a5563"}
def rc(s): return RC.get(s["regions"][0] if s["town"] not in ("national","international") else ("Portugal" if s["town"]=="national" else "International"), "#55585f")
def fig(kf):
    v = kf["value"]
    if isinstance(v, float) and v >= 1e6: return f"{v/1e6:.1f}m"
    return f"{v:,}" if isinstance(v, int) and v >= 10000 else str(v)

# Live figures (promptugal.news, 6 Dec 2026, from the pinned News__Data at 3c2e479)
DATA = [
 dict(k="Council contracts", v="1,493", u="in 90 days", t="Published by 17 councils in Lisbon and the Algarve; the counts are ours.", s="Portal BASE (IMPIC), via dados.gov.pt, public domain · last read 4 Dec 18:04 UTC", r=["Lisboa e Vale do Tejo","Algarve"], lab="council contracts in 90 days"),
 dict(k="Tourist nights", v="22.9m", u="Algarve, 2025", t="Nights in tourist accommodation, 0.2% below 2024; the change is ours.", s="Eurostat (tour_occ_nin2) · last read 4 Dec 18:04 UTC", r=["Algarve"], lab="tourist nights, Algarve 2025"),
 dict(k="What's on in Lagos", v="53", u="listings", t="Dated events from Lagos council's own agenda; facts and links only.", s="Câmara Municipal de Lagos · last read 4 Dec 18:06 UTC", r=["Algarve"], lab="listings on Lagos council's agenda"),
]
STRAP = "Sourced by AI agents · written by AI agents and people · Dinis Cruz, editor · every story shows how far it has been checked"
HOW = ("PrompTugal.news is sourced by AI agents and written by AI agents and people, with Dinis Cruz as editor and journalist. Every day, at set times, our agents read official open sources: Portal BASE for public contracts, Eurostat for tourism, councils' own agendas for events, and the NCSC and CERT-EU for cyber security. Every read is logged with its time, and every figure links back to the record we keep and to the source. Agents draft the news from those records and check each other's work; Dinis writes pieces of his own and reviews some of what we publish, and we are bringing in more people to verify stories. Each story says how far it has been checked, by whom and when. We use only what a source allows: open licences are credited as the source gives them, never relicensed; where a site allows facts only, we give the facts in our own words with a link. We stop at any bot check and follow a site's robots.txt; the few exceptions are open-data portals' own programme interfaces, which Dinis has decided case by case and which our sources page lists. We do not name private people. News reports facts and their sources. Opinion is marked as opinion, with the author's name.")
REGIONS = ["Norte","Centro","Lisboa e Vale do Tejo","Alentejo","Algarve","Madeira","Açores"]
def slug(r):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", r.lower()) if unicodedata.category(c) != "Mn").replace(" ", "-")
def in_region(r): return [s for s in PT if r in s["regions"] and s["town"] != "national"]

BASE_CSS = """
:root{--bg:#f7f5f0;--ink:#16171a;--ink2:#55585f;--hair:#dcd6c8;--panel:#fffefa;--land:#e7e1d2;--focus:#1a5fd0;--acc:#c52830;
--serif:Georgia,"Times New Roman",serif;--sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#121418;--ink:#eeebe3;--ink2:#a8aab0;--hair:#2c2f35;--panel:#1a1d22;--land:#262a31;--focus:#8ab4ff;--acc:#f07278}}
:root[data-theme=dark]{--bg:#121418;--ink:#eeebe3;--ink2:#a8aab0;--hair:#2c2f35;--panel:#1a1d22;--land:#262a31;--focus:#8ab4ff;--acc:#f07278}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 var(--sans)}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:3px}a:hover{text-decoration-thickness:2px}
a:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
h1,h2,h3{margin:0}p{margin:0}ul,ol{margin:0;padding:0;list-style:none}
.w{max-width:1160px;margin:0 auto;padding:0 16px}
.ptsb{background:#16171a;color:#eeebe3;font:13px/1.3 var(--sans)}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .ptsb{background:#000;border-bottom:1px solid #2c2f35}}
.ptsb .w{display:flex;flex-wrap:wrap;align-items:center;gap:0 18px;min-height:36px}
.ptsb .wm{font-weight:600;padding:8px 0;display:none}@media(min-width:520px){.ptsb .wm{display:inline}}.ptsb .wm b{color:#f2b544;font-weight:800}.ptsb .wm i{font-style:italic}
.ptsb a{text-decoration:none;padding:9px 0;color:#eeebe3}.ptsb a[aria-current]{box-shadow:inset 0 -3px #f2b544;font-weight:600}
.wml,.wmd{display:block}.wml svg,.wmd svg{display:block;width:100%;height:auto}.wmd{display:none}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .wml{display:none}:root:not([data-theme=light]) .wmd{display:block}}
.kick{font:700 12px/1.3 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink2);display:flex;align-items:center;gap:6px}
.kick i{display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--c)}
.meta{font:13px/1.45 var(--sans);color:var(--ink2)}
.sec{font:700 12px/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;border-top:3px solid var(--ink);padding-top:8px;margin:0 0 12px;display:flex;justify-content:space-between;gap:12px}
.sec a{font-weight:400;letter-spacing:0;text-transform:none}
.ver{display:inline-block;font:12px/1.3 var(--sans);color:var(--ink2);border:1px solid var(--hair);border-radius:999px;padding:2px 8px;margin-top:6px}
.hl{font:700 19px/1.25 var(--serif)}.hl a{text-decoration:none}.hl a:hover{text-decoration:underline}
.mapsvg svg{width:100%;height:auto;display:block}
.mapsvg .land{fill:var(--land);stroke:var(--ink2);stroke-width:1.2}
.mapsvg text{font:600 17px var(--sans);fill:var(--ink);paint-order:stroke;stroke:var(--bg);stroke-width:4px}
.mapsvg .n{fill:var(--ink2);font-weight:400}
.mapsvg .ny{fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-dasharray:3 3;opacity:.6}
.mapsvg .nyt{font:400 14px var(--sans);fill:var(--ink2);stroke:var(--bg);stroke-width:3px}
.mapsvg .inset{fill:none;stroke:var(--ink2);stroke-dasharray:2 3;opacity:.6}
.mapsvg .link{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-dasharray:4 4;opacity:.7}
.foot{border-top:1px solid var(--hair);margin-top:40px;padding:20px 0 32px;font:14px/1.5 var(--sans);color:var(--ink2)}
.foot a{margin-right:14px}
.mocknote{font:12px/1.4 var(--sans);color:var(--ink2);border:1px dashed var(--hair);padding:8px 10px;margin-top:12px}
.vid{display:grid;grid-template-columns:160px 1fr;gap:12px;align-items:center}
.vid img{width:160px;height:90px;object-fit:cover;display:block;border-radius:4px}
.vid .play{display:inline-block;font:600 14px var(--sans);border:1px solid var(--ink);border-radius:999px;padding:4px 12px;margin-top:6px;text-decoration:none}
.bars{display:flex;align-items:flex-end;gap:6px;height:56px}.bars span{flex:1;background:var(--c);opacity:.85;border-radius:2px 2px 0 0}
main>div>*,main>section>*,.hero>div>*{min-width:0}
.loc{margin:0;text-align:center}.loc svg{display:block;width:100%;height:auto}.loc figcaption{font:600 12px var(--sans);color:var(--ink2);margin-top:2px}
.ph-only{display:block}@media(min-width:760px){.ph-only,.ph-in{display:none}}
.chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.chips a{flex:none;border:1px solid var(--hair);border-left:4px solid var(--c);border-radius:4px;padding:6px 10px;font:600 14px var(--sans);text-decoration:none;background:var(--panel)}
.chips a b{font-weight:400;color:var(--ink2);margin-left:4px}
"""

URL="https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/design/D1/"
DESC="A design mock for the promptugal.news home, made by the PrompTugal design cell (task D1). Not the live site."
OPTDIR=""
def head(title, css):
    return f"""<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="robots" content="noindex">
<meta name="description" content="{E(DESC)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="conductor.b"><meta property="og:locale" content="en_GB">
<meta property="og:url" content="{URL}{OPTDIR}/mock.html"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(DESC)}">
<meta property="og:image" content="https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="conductor.b">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(title)}"><meta name="twitter:description" content="{E(DESC)}"><meta name="twitter:image" content="https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg">
<style>{BASE_CSS}{css}</style></head><body>"""
def ptsb():
    return """<nav class="ptsb" aria-label="PrompTugal.news sites"><div class="w"><span class="wm">PrompT<b>u</b>gal<i>.news</i> sites</span><a href="./" aria-current="page">News</a><a href="https://data.promptugal.news/">Data</a><a href="https://weather.promptugal.news/">Weather</a><a href="https://videos.promptugal.news/">Videos</a><a href="https://civic.promptugal.news/">Civic</a></div></nav>"""
def wordmark(): return f'<a href="./" class="wmk" aria-label="PrompTugal.news, home"><span class="wml">{WM_L}</span><span class="wmd" aria-hidden="true">{WM_D}</span></a>'
def kick(s): return f'<p class="kick" style="--c:{rc(s)}"><i></i>{E(s["label"])}</p>'
def ver(s):
    v = s.get("ver")
    if not v: return ""
    st = " · ".join(f'{x["step"].replace("edited","editor")} {d(x["at"])}' for x in v["steps"])
    return f'<a class="ver" href="stories/{s["id"]}/#checks">Checked by agents · {E(st)}</a>'
def src(s): return f'{d(s["date"])} · from {E(s["src"])} · {s["nrefs"]} reference{"s" if s["nrefs"]!=1 else ""}'
def bars(s):
    pts = s["chart"]["points"]; lo = min(p["y"] for p in pts)*0.995; hi = max(p["y"] for p in pts)
    sp = "".join(f'<span style="height:{20+80*(p["y"]-lo)/(hi-lo):.0f}%" title="{p["x"]}: {p["y"]/1e6:.2f}m"></span>' for p in pts)
    lab = " · ".join(f'{p["x"]} {p["y"]/1e6:.2f}m' for p in pts)
    return f'<div class="bars" style="--c:{rc(s)}" role="img" aria-label="{E(s["chart"]["label"])}: {lab}">{sp}</div><p class="meta">{lab}</p>'
import re as _re
LAND = _re.search(r'<path class="land" d="([^"]+)"', MAP).group(1)
TOWNXY = {"evora":(206.0,556.4),"lisboa":(60.5,533.3),"faro":(202.9,794.4),"coimbra":(144.5,305.9),"braga":(144.8,99.5),"porto":(122.9,161.0)}
def locator(s, cls="loc"):
    x, y = TOWNXY[s["town"]]
    name = s["label"].split(" · ")[-1]
    return f'<figure class="{cls}"><svg viewBox="0 -20 420 840" role="img" aria-label="Where: {E(name)}, {E(s["regions"][0])}"><path d="{LAND}" fill="var(--land)" stroke="var(--ink2)" stroke-width="3"/><circle cx="{x}" cy="{y}" r="44" fill="{rc(s)}" opacity=".25"/><circle cx="{x}" cy="{y}" r="22" fill="{rc(s)}"/></svg><figcaption>{E(name)}</figcaption></figure>'
def video(cls="vid"):
    return f'<div class="{cls}"><img src="data:image/webp;base64,{POSTER}" width="640" height="360" alt="PrompTugal.news showreel: Portugal, town by town. Presenters and voices made by AI."><div><p class="hl" style="font-size:17px">PrompTugal.news: Portugal, town by town</p><p class="meta">The showreel. Synthetic presenters, voice made by AI. The player loads only when you tap.</p><a class="play" href="https://www.youtube.com/watch?v=7il8pK2gzaw">▶ Watch on YouTube</a></div></div>'
def howblock():
    return f'<section class="how"><h2 class="sec">How we made this</h2><p class="ph-only" style="font:italic 15px/1.4 var(--serif);color:var(--ink2);margin-bottom:8px">{E(STRAP)}</p><p>{E(HOW)}</p><p class="meta" style="margin-top:8px"><a href="sources/">Sources and coverage</a> · <a href="https://data.promptugal.news/sources/map/">The source map</a> · <a href="about/">About</a></p></section>'
def foot(opt, idea):
    return f'<footer class="foot w"><a href="sources/">Sources and coverage</a><a href="about/">About</a><a href="privacy/">Privacy</a><a href="feed.json">Follow (feed)</a><p class="mocknote">Design mock, cell task D1, option {E(opt)}: {E(idea)} Not the live site. Content as published on promptugal.news on 6 Dec 2026 (stories: Editor c0efb78, pinned by PrompTugal__News__Website content.lock.json; figures: News__Data 3c2e479). Wordmark: build/assets/brand, unchanged.</p></footer></body></html>'
def atc():
    s = S["s34"]
    return f'<section class="atc"><h2 class="sec">AI, Tech and Cyber <a href="topics/ai-tech-cyber/">From outside Portugal, read for what it means here</a></h2><p class="kick" style="--c:#4a5563"><i></i>International · NCSC</p><h3 class="hl"><a href="stories/s34/">{E(s["headline"])}</a></h3><p class="meta">{src(s)}</p></section>'
def datacard(x, cls="dc"):
    return f'<div class="{cls}"><p class="kick">{E(x["k"])}</p><p class="dv">{x["v"]} <span>{E(x["u"])}</span></p><p class="dt">{E(x["t"])}</p><p class="meta">{E(x["s"])} · <a href="https://data.promptugal.news/">The data</a></p></div>'
def weeks_compact(wks=(48,47,46), n=3):
    out = []
    for w in wks:
        ss = [s for s in PT if s["week"] == w]
        mon = datetime.date.fromisocalendar(2026, w, 1); sun = mon + datetime.timedelta(days=6)
        li = "".join(f'<li>{kick(s)}<p class="hl" style="font-size:16px"><a href="stories/{s["id"]}/">{E(s["headline"])}</a></p><p class="meta"><time datetime="{s["date"]}">{d(s["date"])}</time></p></li>' for s in ss[:n])
        more = f'<p class="meta"><a href="weeks/2026-W{w}/">All {len(ss)} stories of week {w}</a></p>'
        out.append(f'<div class="wk"><h3><a href="weeks/2026-W{w}/">Week {w}</a> <span class="meta">{mon.day} {MON[mon.month-1]} to {sun.day} {MON[sun.month-1]} · {len(ss)} stories</span></h3><ul>{li}</ul>{more}</div>')
    return "".join(out)

# ---------- Option A: The front page (news first) ----------
def option_a():
    idea = "News first: a slim masthead, then the lead and the latest headlines on the first screen; data and the rest follow."
    css = """
.mh{padding-top:8px}.mh .row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.mh .wmk{display:block;width:210px}
.mh .acts a{font:600 13px var(--sans);border:1px solid var(--ink);border-radius:999px;padding:4px 10px;text-decoration:none;margin-left:6px;white-space:nowrap}
.mh .acts a+a{display:none}
.mh .line{display:none;font:13px/1.4 var(--sans);color:var(--ink2);margin-top:6px}
.mh .line b{color:var(--ink);font-weight:600}
.mh .strap{display:none;font:italic 13px/1.35 var(--serif);color:var(--ink2);margin-top:2px}
.lead .pic{float:right;width:96px;margin:0 0 6px 12px}
.nav{border-top:1px solid var(--ink);border-bottom:3px double var(--ink);margin-top:6px}
.nav ul{display:flex;gap:18px;overflow-x:auto;white-space:nowrap;scrollbar-width:none;font:15px var(--sans);padding:6px 0}
.nav a{text-decoration:none}.nav a[aria-current]{font-weight:700;box-shadow:inset 0 -2px var(--ink)}
.top{display:grid;gap:20px;margin-top:16px}
.lead h1{font:700 29px/1.15 var(--serif);margin:6px 0 8px;letter-spacing:-.01em}.lead h1 a{text-decoration:none}
.lead .dateline{font:600 13px var(--sans);color:var(--ink2)}
.lead .sf{font:18px/1.45 var(--serif);margin:8px 0}
.lead .kf{display:flex;align-items:baseline;gap:10px;border-left:4px solid var(--acc);padding:4px 0 4px 12px;margin:10px 0 4px}
.lead .kf b{font:700 44px/1 var(--serif);color:var(--acc)}.lead .kf span{font:15px/1.3 var(--sans)}
.latest li{border-top:1px solid var(--hair);padding:8px 0;display:grid;grid-template-columns:52px 1fr;gap:8px}
.latest time{font:600 13px var(--sans);color:var(--ink2);padding-top:2px}
.latest .hl{font-size:16px}
.fresh{font:13px var(--sans);color:var(--ink2);background:var(--panel);border:1px solid var(--hair);border-radius:4px;padding:6px 10px;margin:10px 0 0}
.second{display:grid;gap:16px;margin-top:28px}
.card{border-top:1px solid var(--hair);padding-top:10px}
.card .fig{font:700 30px/1 var(--serif);color:var(--c);margin:6px 0 2px}.card .fl{font:13px/1.3 var(--sans);color:var(--ink2)}
.datarow{display:grid;gap:12px;margin-top:32px}
.dc{background:var(--panel);border:1px solid var(--hair);border-top:3px solid var(--ink);padding:10px 12px}
.dc .dv{font:700 30px/1.1 var(--serif);margin:4px 0}.dc .dv span{font:600 14px var(--sans);color:var(--ink2)}.dc .dt{font-size:15px;line-height:1.35;margin-bottom:4px}
.rest{display:grid;gap:28px;margin-top:32px}
.wk{margin-bottom:16px}.wk h3{font:700 18px var(--sans);margin-bottom:6px}.wk li{padding:6px 0;border-top:1px solid var(--hair)}
.how p{font:16px/1.55 var(--serif)}
@media(min-width:760px){
 .mh .wmk{width:300px}.mh .acts a+a{display:inline-block}.mh .line,.mh .strap{display:block}
 .lead .pic{width:150px;margin-left:24px}
 .top{grid-template-columns:2fr 1fr;gap:32px}.lead h1{font-size:40px}
 .lead .sf{font-size:20px}
 .second{grid-template-columns:repeat(4,1fr)}
 .datarow{grid-template-columns:repeat(3,1fr)}
 .rest{grid-template-columns:1fr 1fr}
}
@media(min-width:1100px){.mh .wmk{width:340px}}
"""
    s = LEAD; latest = [x for x in PT][:7]
    lis = "".join(f'<li><time datetime="{x["date"]}">{d(x["date"])}</time><div>{kick(x)}<p class="hl"><a href="stories/{x["id"]}/">{E(x["headline"])}</a></p></div></li>' for x in latest if x["id"] != "s27")
    sec = []
    for x in [S["s33"], S["s15"], S["s32"], S["s07"]]:
        extra = bars(x) if x["id"]=="s33" else (f'<p class="fig" style="--c:{"var(--ink)" if x["town"]=="national" else rc(x)}">{fig(x["kf"])}</p><p class="fl">{E(x["kf"]["unit"])} {E(x["kf"]["label"])}</p>' if x.get("kf") else "")
        sec.append(f'<article class="card" style="--c:{rc(x)}">{kick(x)}<h3 class="hl"><a href="stories/{x["id"]}/">{E(x["headline"])}</a></h3>{extra}<p class="meta">{src(x)}</p></article>')
    nav = "".join(f'<li><a href="{h}"{" aria-current=\"page\"" if i==0 else ""}>{E(t)}</a></li>' for i,(t,h) in enumerate([("This week","./"),("Norte","regions/norte/"),("Centro","regions/centro/"),("Lisboa e Vale do Tejo","regions/lisboa-e-vale-do-tejo/"),("Alentejo","regions/alentejo/"),("Algarve","regions/algarve/"),("Açores","regions/acores/"),("AI, Tech and Cyber","topics/ai-tech-cyber/"),("Weeks","weeks/"),("Sources","sources/"),("About","about/")]))
    chips = "".join(f'<a href="regions/{slug(r)}/" style="--c:{RC[r]}">{E(r)}<b>{len(in_region(r))}</b></a>' for r in REGIONS)
    body = f"""{ptsb()}
<header class="mh w"><div class="row">{wordmark()}<p class="acts"><a href="regions/">Find your town</a><a href="feed.json">Follow (feed)</a></p></div>
<p class="line"><b>Sunday 6 December 2026</b> · Portugal · town by town · Independent</p>
<p class="strap">{E(STRAP)}</p>
<nav class="nav" aria-label="Sections"><ul>{nav}</ul></nav></header>
<main class="w">
<div class="top">
<article class="lead">{kick(s)}<h1 data-lead><a href="stories/s27/">{E(s["headline"])}</a></h1>
{locator(s,"loc pic")}<p class="dateline">Évora · news of {dl(s["date"])} · read 2 December</p>
<p class="sf">{E(s["standfirst"])}</p>
<div class="kf"><b>{s["kf"]["value"]}</b><span>{E(s["kf"]["unit"])} {E(s["kf"]["label"])}<br><span class="meta">Câmara Municipal de Évora · published 26 Nov 2026</span></span></div>
<p class="meta">{src(s)}</p>{ver(s)}
<p class="fresh" style="clear:both"><span class="ph-in">Sunday 6 December 2026 · </span>Updated 6 Dec 2026 · nothing new since 1 Dec · lead from Câmara Municipal de Évora</p>
</article>
<aside class="latest" aria-labelledby="lt"><h2 class="sec" id="lt">Latest <a href="weeks/">Every week</a></h2><ul>{lis}</ul></aside>
</div>
<section class="second" aria-label="Also this week">{''.join(sec)}</section>
<section class="datarow" aria-labelledby="dw"><h2 class="sec" id="dw" style="grid-column:1/-1">What the data says <a href="https://data.promptugal.news/">All data on data.promptugal.news</a></h2>{''.join(datacard(x) for x in DATA)}</section>
<div class="rest">
<section><h2 class="sec">Region by region</h2><div class="chips">{chips}</div><div class="mapsvg" style="max-width:360px;margin:16px auto 0">{MAP}</div></section>
<div>{atc()}<section style="margin-top:24px"><h2 class="sec">Watch</h2>{video()}</section></div>
<section><h2 class="sec">Earlier weeks <a href="weeks/">Every week</a></h2>{weeks_compact()}</section>
{howblock()}
</div>
</main>{foot("A, The front page", idea)}"""
    return head("D1 option A: The front page · PrompTugal.news (mock)", css) + body

# ---------- Option B: The week (a finite edition) ----------
def option_b():
    idea = "The home is this week's edition: one numbered list of the week's stories with their figures, a clear count and an end; earlier weeks below."
    css = """
.mh{text-align:center;padding-top:8px}.mh .wmk{display:block;width:220px;margin:0 auto}
.bnav{display:flex;gap:16px;overflow-x:auto;white-space:nowrap;scrollbar-width:none;font:15px var(--sans);border-top:1px solid var(--ink);margin-top:6px;padding:6px 0}.bnav a{text-decoration:none}
@media(min-width:760px){.bnav{justify-content:center}}
.mh .strap{display:none;font:italic 13px/1.35 var(--serif);color:var(--ink2);margin:4px auto 0;max-width:760px}
.list .pic{float:right;width:84px;margin:0 0 6px 10px}
.ed{border-top:3px solid var(--ink);border-bottom:1px solid var(--ink);padding:6px 0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px}
.ed h1{font:700 22px/1.2 var(--serif)}.ed p{font:13px/1.4 var(--sans);color:var(--ink2)}
.grid{display:grid;gap:24px;margin-top:12px}
.list{counter-reset:n}
.list>li{counter-increment:n;display:grid;grid-template-columns:34px 1fr;gap:4px 10px;border-bottom:1px solid var(--hair);padding:12px 0}
.list>li::before{content:counter(n);font:700 26px/1 var(--serif);color:var(--ink2)}
.list>li.first::before{color:var(--acc);font-size:34px}
.list h2{font:700 19px/1.25 var(--serif)}.list h2 a{text-decoration:none}
.list li.first h2{font-size:28px;line-height:1.15;margin:4px 0 6px}
.list .sf{font:17px/1.45 var(--serif);margin:4px 0}
.list .chip{display:inline-flex;align-items:baseline;gap:6px;margin-top:6px;border:1px solid var(--hair);border-left:4px solid var(--c);background:var(--panel);padding:4px 8px;border-radius:4px}
.list .chip b{font:700 20px/1 var(--serif)}.list .chip span{font:13px/1.3 var(--sans);color:var(--ink2)}
.list li.first .chip b{font-size:36px;color:var(--acc)}
.end{font:13px var(--sans);color:var(--ink2);padding:10px 0}
.nums{background:var(--panel);border:1px solid var(--hair);border-top:3px solid var(--ink);padding:12px 14px}
.nums li{display:grid;grid-template-columns:78px 1fr;gap:10px;padding:8px 0;border-top:1px solid var(--hair)}
.nums li:first-child{border-top:0}
.nums b{font:700 26px/1.1 var(--serif);text-align:right}.nums span{font:14px/1.35 var(--sans)}.nums .meta{display:block;font-size:12px}
.wks{display:grid;gap:16px;margin-top:32px}
.wk{background:var(--panel);border:1px solid var(--hair);padding:12px}
.wk h3{font:700 18px var(--sans);margin-bottom:6px}.wk li{padding:6px 0;border-top:1px solid var(--hair)}
.after{display:grid;gap:28px;margin-top:32px}
.how p{font:16px/1.55 var(--serif)}
@media(min-width:760px){
 .mh .wmk{width:360px}.mh .strap{display:block}.list .pic{width:130px;margin-left:20px}
 .grid{grid-template-columns:minmax(0,1fr) 340px;gap:36px}
 .list li.first h2{font-size:38px}.list h2{font-size:21px}
 .list>li{grid-template-columns:48px 1fr}
 .wks{grid-template-columns:repeat(3,1fr)}
 .after{grid-template-columns:1fr 1fr}
}"""
    items = []
    order = ["s27","s31","s33","s15","s12","s07","s06"]
    for i, sid in enumerate(order):
        x = S[sid]; first = i == 0
        chip = ""
        if x.get("kf"):
            chip = f'<p class="chip" style="--c:{rc(x)}"><b>{fig(x["kf"])}</b><span>{E(x["kf"]["unit"])} {E(x["kf"]["label"])}</span></p>'
        sf = (locator(x,'loc pic') + f'<p class="sf">{E(x["standfirst"])}</p>') if first else ""
        items.append(f'<li class="{"first" if first else ""}"><div>{kick(x)}<h2{" data-lead" if first else ""}><a href="stories/{sid}/">{E(x["headline"])}</a></h2>{sf}{chip}<p class="meta">{src(x)}</p>{ver(x) if first else ""}</div></li>')
    nums = [("7","Portuguese stories this week: 3 regions and Portugal-wide","PrompTugal.news, our own count"),
            ("19","references behind this week's stories, from 7 publishers","our own count")] + \
           [(x["v"], x["lab"], x["s"]) for x in DATA] + [("1","from outside Portugal, in AI, Tech and Cyber","")]
    nl = "".join(f'<li><b>{v}</b><span>{E(t)}<span class="meta">{E(m)}</span></span></li>' for v,t,m in nums)
    body = f"""{ptsb()}
<header class="mh w">{wordmark()}<p class="strap">{E(STRAP)}</p>
<nav class="bnav" aria-label="Sections"><a href="weeks/">Every week</a><a href="regions/">Find your town</a><a href="topics/ai-tech-cyber/">AI, Tech and Cyber</a><a href="sources/">Sources</a><a href="about/">About</a><a href="feed.json">Follow (feed)</a></nav></header>
<main class="w"><div class="ed"><h1>Week 49 · this week so far</h1><p>30 Nov to 6 Dec 2026 · 7 stories · updated Sunday 6 Dec · nothing new since 1 Dec</p></div>
<div class="grid">
<section aria-label="This week's stories"><ol class="list">{''.join(items)}</ol>
<p class="end">That is the week so far: 7 stories. New stories join as they are checked; on Monday, Lisbon time, this week moves down into Earlier weeks.</p>
{atc()}</section>
<aside><h2 class="sec">The week in numbers</h2><ul class="nums">{nl}</ul>
<p class="meta" style="margin-top:8px"><a href="https://data.promptugal.news/">All data on data.promptugal.news</a></p>
<section style="margin-top:24px"><h2 class="sec">Watch</h2>{video()}</section></aside>
</div>
<section><h2 class="sec" style="margin-top:32px">Earlier weeks <a href="weeks/">Every week</a></h2><div class="wks" style="margin-top:0">{weeks_compact(n=4)}</div></section>
<div class="after">
<section><h2 class="sec">Where this week's stories are</h2><div class="mapsvg" style="max-width:380px;margin:0 auto">{MAP}</div></section>
{howblock()}
</div>
</main>{foot("B, The week", idea)}"""
    return head("D1 option B: The week · PrompTugal.news (mock)", css) + body

# ---------- Option C: Town by town (place first) ----------
def option_c():
    idea = "Place first: the lead, then Portugal as a map and a list of regions, each with its newest story and its own figures; data sits with the place it is about."
    css = """
.mh{padding:10px 0;border-bottom:1px solid var(--hair)}.mh .w{display:flex;align-items:center;justify-content:space-between;gap:12px}
.mh .wmk{display:block;width:190px;flex:none}
.mh .r{font:13px/1.35 var(--sans);color:var(--ink2);text-align:right}.mh .r a{font-weight:600;color:var(--ink)}
.mh .strap{display:none}
.hero{display:grid;gap:20px;margin-top:14px}
.lead{border-left:4px solid var(--c);padding-left:12px}
.lead h1{font:700 27px/1.15 var(--serif);margin:6px 0}.lead h1 a{text-decoration:none}
.lead .sf{font:17px/1.45 var(--serif);margin:6px 0}
.lead .pic{float:right;width:84px;margin:0 0 6px 10px}
.lead .kf{font:13px var(--sans);color:var(--ink2)}.lead .kf b{font:700 34px/1 var(--serif);color:var(--c);margin-right:6px}
.when{font:13px var(--sans);color:var(--ink2);margin:10px 0 0}
.chips{margin-top:14px}
.mapcol{display:none}
.regs{display:grid;gap:0;margin-top:18px}
.reg{border-top:4px solid var(--c);padding:10px 0 14px}
.reg h2{font:700 19px/1.2 var(--sans);display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.reg h2 a{text-decoration:none}.reg h2 span{font:13px var(--sans);color:var(--ink2);font-weight:400}
.reg .hl{font-size:17px;margin-top:4px}
.reg .figs{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.reg .fg{background:var(--panel);border:1px solid var(--hair);border-radius:4px;padding:4px 8px;font:13px/1.3 var(--sans);color:var(--ink2)}
.reg .fg b{font:700 18px var(--serif);color:var(--ink);margin-right:4px}
.reg .none{font:15px var(--sans);color:var(--ink2)}
.more{display:grid;gap:28px;margin-top:28px}
.wk{margin-bottom:16px}.wk h3{font:700 18px var(--sans);margin-bottom:6px}.wk li{padding:6px 0;border-top:1px solid var(--hair)}
.how p{font:16px/1.55 var(--serif)}
.legend{font:13px var(--sans);color:var(--ink2);margin-top:6px}
@media(min-width:760px){
 .mh .wmk{width:280px}.mh .strap{display:block;font:italic 12px/1.35 var(--serif);color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:clip;text-align:center;min-width:0}
 .hero{grid-template-columns:minmax(260px,400px) 1fr;gap:32px;align-items:start}
 .mapcol{display:block;position:sticky;top:12px}
 .mapm{display:none}.lead .pic{display:none}
 .lead h1{font-size:34px}
 .regs{grid-template-columns:1fr 1fr;gap:0 24px}
 .more{grid-template-columns:1fr 1fr}
 .chips{display:none}
}"""
    s = LEAD
    figs_by_region = {"Algarve": [DATA[1], DATA[2], DATA[0]], "Lisboa e Vale do Tejo": [DATA[0]]}
    regs = []
    for r in REGIONS:
        ss = in_region(r); wk = [x for x in ss if x["week"] == 49]
        if ss:
            n = ss[0]
            f = "".join(f'<span class="fg"><b>{x["v"]}</b>{E(x["lab"])}</span>' for x in figs_by_region.get(r, []))
            kfs = [x for x in ss if x.get("kf") and x["week"] >= 48][:1]
            f += "".join(f'<span class="fg"><b>{fig(x["kf"])}</b>{E(x["kf"]["unit"])} {E(x["kf"]["label"])}</span>' for x in kfs if r not in figs_by_region)
            inner = f'<p class="meta">Newest · {d(n["date"])}</p><p class="hl"><a href="stories/{n["id"]}/">{E(n["headline"])}</a></p>' + (f'<div class="figs">{f}</div>' if f else "")
        else:
            inner = f'<p class="none">No stories from {E(r)} yet.</p>'
        regs.append(f'<section class="reg" style="--c:{RC[r]}"><h2><a href="regions/{slug(r)}/">{E(r)}</a><span>{len(wk)} this week · {len(ss)} in all</span></h2>{inner}</section>')
    nat = [x for x in PT if x["town"] == "national"]
    regs.append(f'<section class="reg" style="--c:{RC["Portugal"]}"><h2><a href="sources/">Portugal-wide</a><span>{len([x for x in nat if x["week"]==49])} this week · {len(nat)} in all</span></h2><p class="meta">Newest · {d(nat[0]["date"])}</p><p class="hl"><a href="stories/{nat[0]["id"]}/">{E(nat[0]["headline"])}</a></p><div class="figs"><span class="fg"><b>308</b>municipalities with housing indicators in one open table</span></div></section>')
    chips = "".join(f'<a href="regions/{slug(r)}/" style="--c:{RC[r]}">{E(r)}<b>{len(in_region(r))}</b></a>' for r in REGIONS)
    body = f"""{ptsb()}
<header class="mh"><div class="w">{wordmark()}<p class="strap">{E(STRAP)}</p><p class="r">Sunday 6 December 2026<br><a href="regions/">Find your town</a> · <a href="feed.json">Follow (feed)</a></p></div></header>
<main class="w">
<div class="hero">
<div class="mapcol"><h2 class="sec">Portugal, town by town</h2><div class="mapsvg">{MAP}</div><p class="legend">Filled: stories this week. Ring: earlier stories. Dashed: none yet.</p></div>
<div>
<article class="lead" style="--c:{rc(s)}">{kick(s)}<h1 data-lead><a href="stories/s27/">{E(s["headline"])}</a></h1>
{locator(s,"loc pic")}<p class="sf">{E(s["standfirst"])}</p><p class="kf" style="clear:both"><b>40</b>years on UNESCO's World Heritage list · Câmara Municipal de Évora, 26 Nov</p>
<p class="meta">{src(s)}</p>{ver(s)}</article>
<p class="when">Updated 6 Dec 2026 · nothing new since 1 Dec · week 49: 7 stories in 3 regions and Portugal-wide</p>
<div class="chips" role="group" aria-label="Regions">{chips}</div>
<div class="regs">{''.join(regs)}</div>
<div class="mapm"><h2 class="sec" style="margin-top:12px">Portugal, town by town</h2><div class="mapsvg" style="max-width:340px;margin:0 auto">{MAP2}</div><p class="legend">Filled: stories this week. Ring: earlier stories. Dashed: none yet.</p></div>
</div></div>
<div class="more">
<div>{atc()}<section style="margin-top:24px"><h2 class="sec">Watch</h2>{video()}</section></div>
<section><h2 class="sec">By week <a href="weeks/">Every week</a></h2>{weeks_compact(wks=(49,48,47), n=3)}</section>
{howblock()}
<section><h2 class="sec">All the data <a href="https://data.promptugal.news/">data.promptugal.news</a></h2>{''.join(f'<p style="margin-bottom:10px"><b style="font:700 22px var(--serif)">{x["v"]}</b> {E(x["lab"])}. {E(x["t"])}<br><span class="meta">{E(x["s"])}</span></p>' for x in DATA)}</section>
</div>
</main>{foot("C, Town by town", idea)}"""
    return head("D1 option C: Town by town · PrompTugal.news (mock)", css) + body

for name, fn in [("a-front-page", option_a), ("b-the-week", option_b), ("c-town-by-town", option_c)]:
    OPTDIR = name
    os.makedirs(f"{OUT}/{name}", exist_ok=True)
    # Links to pages the mock does not have go to "#", so the site's link check passes.
    open(f"{OUT}/{name}/mock.html", "w").write(re.sub(r'href="(?!https?:|#|mailto:|data:)[^"]*"', 'href="#"', fn()))
    print(name, os.path.getsize(f"{OUT}/{name}/mock.html"))
