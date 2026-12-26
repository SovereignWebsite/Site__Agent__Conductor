#!/usr/bin/env python3
"""Build index.html from kpis.json. Use: python3 kpis/build.py"""
import datetime, html, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "kpis.json"), encoding="utf-8"))
SITE = "https://conductor.agents.sovereignweb.site"
URL, IMG = SITE + "/factory/dinis-cruz/cl-1/send/kpis/", SITE + "/assets/share/card-1200x630.jpg"
T, A = "Is Send working? Seven numbers", "Seven numbers that tell us if Send is working, week by week: what each one means, how it is counted, and its goal."
NOT = "not counted yet"
e = lambda s: html.escape(str(s), quote=True)
issue = lambda n: f'<a href="https://github.com/SovereignWebsite/Issues__Send/issues/{int(n)}">issue {int(n)}</a>'


def day(s):
    d = datetime.date.fromisoformat(s)
    return f"{d.day} {d:%b}"


def weeks(n):
    w = sorted(n["weeks"], key=lambda x: x["week"])
    for x in w:
        if type(x["value"]) is not int or x["value"] < 0:
            raise SystemExit(f'{n["name"]}, week {x["week"]}: the value must be a whole number. Leave the week out if it was not counted.')
    return w


def bars(n):
    """The last eight counted weeks, one bar each, with its value above and its Monday below."""
    w = weeks(n)[-8:]
    if not w:
        return ""
    top, wide, out = max(x["value"] for x in w) or 1, 40 * len(w), ""
    for i, x in enumerate(w):
        h, mid = round(56 * x["value"] / top, 1), 40 * i + 20
        out += f'<rect x="{mid - 14}" y="{76 - h}" width="28" height="{h}" rx="3"/><text x="{mid}" y="{70 - h}">{x["value"]}</text><text x="{mid}" y="92">{day(x["week"])}</text>'
    say = ", ".join(f'{day(x["week"])}: {x["value"]}' for x in w)
    return f'<svg role="img" aria-label="Week by week. {e(say)}" width="{wide}" height="98" viewBox="0 0 {wide} 98">{out}</svg>'


def goal(n):
    g = n["goal"]
    if g is None:
        return "set after four weeks of numbers"
    return f'{e(g["value"])} a week. If we miss it: {e(g["if_missed"])}'


def card(k, n):
    w = weeks(n)
    now = f'<strong class="v">{w[-1]["value"]}</strong> in the week of {day(w[-1]["week"])}' if w else f'<span class="not">{NOT}</span>'
    today = "" if w else f'<dt>Today</dt><dd>{e(n["today"])}</dd>'
    return f'''<section aria-labelledby="{n["id"]}">
<h2 id="{n["id"]}"><span class="n">{k}</span>{e(n["name"])}</h2>
<p>{e(n["meaning"])}</p>
<p>{now}</p>
{bars(n)}
<dl><dt>How</dt><dd>{e(n["how"])}</dd>{today}<dt>Goal</dt><dd>{goal(n)}</dd><dt>Work</dt><dd>{issue(n["issue"])}</dd></dl>
</section>'''


def step(p):
    got = [N[i] for i in p["numbers"]]
    if any(weeks(n) for n in got):
        val = "<br>".join((f'{e(n["name"])}: ' if len(got) > 1 else "") + (f'<strong>{weeks(n)[-1]["value"]}</strong> ({day(weeks(n)[-1]["week"])})' if weeks(n) else NOT) for n in got)
    else:
        val = NOT + (f', {issue(p["issue"])}' if "issue" in p else "")
    return f'<li><b>{e(p["step"])} <small>{e(p["unit"])}</small></b><span>{val}</span></li>'


N = {n["id"]: n for n in D["numbers"]}
counted = sum(bool(n["weeks"]) for n in D["numbers"])
total = len(D["numbers"])
state = f"None of the {total} is counted yet." if not counted else f"All {total} are counted." if counted == total else f"{counted} of the {total} {'is' if counted == 1 else 'are'} counted so far."
meta = "".join(f'<meta {a}="{k}" content="{e(v)}">\n' for a, k, v in [
    ("name", "description", A), ("property", "og:type", "website"), ("property", "og:site_name", "conductor.b"), ("property", "og:locale", "en_GB"),
    ("property", "og:url", URL), ("property", "og:title", T), ("property", "og:description", A), ("property", "og:image", IMG),
    ("property", "og:image:type", "image/jpeg"), ("property", "og:image:width", "1200"), ("property", "og:image:height", "630"), ("property", "og:image:alt", "conductor.b"),
    ("name", "twitter:card", "summary_large_image"), ("name", "twitter:title", T), ("name", "twitter:description", A), ("name", "twitter:image", IMG)])
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{T}</title>
{meta}<link rel="canonical" href="{URL}">
<meta name="referrer" content="no-referrer">
<style>
:root{{--bg:#f7f6f2;--card:#fff;--ink:#1d1f24;--mute:#555b67;--line:#c9ccd3;--a:#1f5bc4;--on:#fff;--soft:#eef1f7}}
@media (prefers-color-scheme:dark){{:root{{--bg:#121417;--card:#1b1e23;--ink:#e9eaee;--mute:#a3a9b5;--line:#3a3f48;--a:#7fadff;--on:#10131a;--soft:#242830}}}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
main{{max-width:760px;margin:0 auto;padding:24px 16px 48px}}
h1{{font-size:1.6rem;line-height:1.25;margin:0 0 8px}}h2{{font-size:1.2rem;margin:0}}p{{margin:8px 0}}a{{color:var(--a)}}
.lede,footer,dt{{color:var(--mute)}}
section{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:0 0 16px}}
.n{{display:inline-block;min-width:1.7em;height:1.7em;border-radius:50%;background:var(--a);color:var(--on);text-align:center;font-size:.85rem;line-height:1.7em;margin-right:8px}}
.not{{display:inline-block;padding:2px 10px;border:1px dashed var(--mute);border-radius:8px;background:var(--soft)}}.v{{font-size:1.6rem}}
.path{{list-style:none;margin:16px 0;padding:0}}
.path li{{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px;padding:8px 14px;background:var(--card);border:1px solid var(--line);border-radius:10px}}
.path li+li{{margin-top:8px}}.path small{{color:var(--mute);font-weight:400}}
.path span{{color:var(--mute)}}
dl{{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:12px 0 0;font-size:.95rem}}dd{{margin:0}}
svg{{display:block;max-width:100%;height:auto}}rect{{fill:var(--a)}}text{{fill:var(--ink);font-size:12px;text-anchor:middle}}
</style>
</head>
<body>
<main>
<h1>Is Send working?</h1>
<p class="lede">Seven numbers will tell us. <strong>{state}</strong> Last checked {e(day(D["checked_at"]))} {e(D["checked_at"][:4])}.</p>
<ol class="path">{"".join(step(p) for p in D["path"])}</ol>
<p><strong>These are five different things, and not one group of people.</strong> One visit can lead to several sends, and somebody may open one a week later. So the difference between two of them does not say how many people stopped.</p>
<p><strong>We know devices, and not who people are.</strong> One person with a phone and a computer counts as two.</p>
{"".join(card(k, n) for k, n in enumerate(D["numbers"], 1))}
<footer><p>Agents and test runs are counted apart from people. The whole plan is {issue(200)}. See also <a href="../decisions/">what waits for Dinis</a>. Kept by cl-1.send.conductor@dinis, from <a href="kpis.json">kpis.json</a>.</p></footer>
</main>
</body>
</html>
''')
print(counted, "of", total, "counted")
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
