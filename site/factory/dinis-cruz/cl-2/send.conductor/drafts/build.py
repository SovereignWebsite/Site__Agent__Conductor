#!/usr/bin/env python3
"""Build index.html from drafts.json: python3 build.py. The films stay in the public vault, and the page plays them from there."""
import json, os
from html import escape as e
here = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(os.path.join(here, "drafts.json"), encoding="utf-8")); V = D["vault"]
URL = "https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send.conductor/drafts/"
T, A = "Films and carousels to approve", "Every draft film and carousel for SGit Send. Nothing is posted before Dinis says yes."
gh = "https://github.com/SovereignWebsite/Issues__Send/issues/"
def say(x):
    what = x.get("say", f'The carousel "{x["title"]}"')
    return f'''<p class="act"><button type="button" class="go" data-say="{e(what)} ({e(x["id"])}): yes, it may be posted.">Copy: yes, post it</button>
<button type="button" data-say="{e(what)} ({e(x["id"])}): please change this: ">Copy: change this</button></p>'''
def film(x):
    return f'''<section aria-labelledby="f{x["id"]}"><h3 id="f{x["id"]}">{e(x["title"])}</h3><p class="state{" old" if x.get("old") else ""}">{e(x["state"])}</p>
<div class="screen"><img src="{x["img"]}" width="960" height="540" alt="{e(x["alt"])}"></div>
<p>{e(x["about"])} <a href="{gh}{x["issue"]}">Comment on issue {x["issue"]}</a></p>
<p class="act"><button type="button" class="go" data-play="wide.mp4" data-folder="{x["folder"]}">Play, wide</button> <button type="button" data-play="tall.mp4" data-folder="{x["folder"]}">Play, tall</button></p>
<p class="note" role="status"></p>{"" if x.get("old") else say(x)}</section>'''
def carousel(x):
    return f'''<section aria-labelledby="c{x["id"]}"><h3 id="c{x["id"]}">{e(x["title"])}</h3><p class="state">{e(x["state"])}</p>
<a href="{x["img"]}"><img src="{x["img"]}" alt="All pictures of the carousel {e(x["title"])}, side by side" loading="lazy"></a>
<p>{e(x["about"])} <a href="{gh}{x["issue"]}">Comment on issue {x["issue"]}</a></p>
<p class="act"><button type="button" data-save="all.pdf" data-folder="{x["folder"]}">Open it large, as a PDF</button></p><p class="note" role="status"></p>{say(x)}</section>'''
meta = "".join(f'<meta {k}="{n}" content="{e(v)}">\n' for k, n, v in (("name", "description", A), ("property", "og:type", "website"), ("property", "og:site_name", "conductor.b"), ("property", "og:locale", "en_GB"), ("property", "og:url", URL),
    ("property", "og:title", T), ("property", "og:description", A), ("property", "og:image", "https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg"), ("property", "og:image:type", "image/jpeg"), ("property", "og:image:width", "1200"),
    ("property", "og:image:height", "630"), ("property", "og:image:alt", "conductor.b"), ("name", "twitter:card", "summary_large_image"), ("name", "twitter:title", T), ("name", "twitter:description", A), ("name", "twitter:image", "https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg")))
page = f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{T}</title>
{meta}<link rel="canonical" href="{URL}">
<meta name="referrer" content="no-referrer">
<style>
:root{{--bg:#f7f6f2;--card:#fff;--ink:#1d1f24;--mute:#555b67;--line:#c9ccd3;--a:#0b6b66;--on:#fff}}
@media (prefers-color-scheme:dark){{:root{{--bg:#121417;--card:#1b1e23;--ink:#e9eaee;--mute:#a3a9b5;--line:#3a3f48;--a:#5fd6cc;--on:#10131a}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
main{{max-width:820px;margin:0 auto;padding:24px 16px 48px}}h1{{font-size:1.7rem;line-height:1.2;margin:0 0 8px}}h2{{font-size:1.3rem;margin:32px 0 12px}}h3{{font-size:1.15rem;margin:0}}
.lede,.note,footer{{color:var(--mute)}}.note:empty{{display:none}}section{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin:0 0 20px}}
.state{{margin:2px 0 12px;font-weight:600;color:var(--a)}}.state.old{{color:var(--mute)}}img,video{{display:block;width:100%;height:auto;border-radius:10px;background:#091f32}}video.tall{{width:auto;max-width:100%;max-height:80vh;margin:0 auto}}
a{{color:var(--a)}}.act{{display:flex;flex-wrap:wrap;gap:8px}}button{{min-height:44px;padding:10px 16px;border-radius:10px;font:inherit;font-weight:600;background:none;color:var(--ink);border:1px solid var(--mute);cursor:pointer}}
button.go{{background:var(--a);color:var(--on);border-color:var(--a)}}button:disabled{{cursor:progress;opacity:.75}}
</style>
</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede"><strong>Nothing here is posted before Dinis says yes.</strong> Press a button to copy your answer, then paste it <a href="{D["session"]}">in the session of cl-2.send.conductor</a>. This page is public, and everything in it is made up.</p>
<h2>Films</h2>
{"".join(film(x) for x in D["films"])}
<h2>Carousels</h2>
{"".join(carousel(x) for x in D["carousels"])}
<h2>Designs to look at</h2>
<section aria-labelledby="cards"><h3 id="cards">The drawing is the message</h3><p class="state">New. One card to look at. Not live yet</p>
<a href="img/ring.jpg"><img src="img/ring.jpg" width="960" height="1200" alt="A card with a drawing of Saturn. Its wide ring is made of thousands of small marks in four colours. Below, a key says 00, 01, 10 and 11 for dark, violet, gold and cream. The words say: An encrypted message, for Lamp, a test agent."></a>
<p>The ring holds a real encrypted message, with the colour key in the picture and no block below. It still opened after we made it smaller, as chats do. No real chat was tried yet. The other five drawings follow if you like this one. <a href="{gh}300">Comment on issue 300</a></p>
<p class="act"><button type="button" class="go" data-say="The card with Saturn (300): yes, make the other five the same way.">Copy: yes, make the others</button>
<button type="button" data-say="The card with Saturn (300): please change this: ">Copy: change this</button></p></section>
<footer><p>The films and PDFs come from <a href="https://send.sgit.ai/open/#{V["read_key"]}">a public vault</a>: your browser fetches them and unlocks them. Checked {D["checked"]} by cl-2.send.conductor@dinis.</p></footer>
</main>
<script type="module">
let open = null
const vault = () => open ||= (async () => {{
  const v = await import({json.dumps(V["api"])}); await v.ready()
  return [v, await v.openReadOnly(v.client({{ endpoint: {json.dumps(V["endpoint"])} }}), {json.dumps(V["read_key"])})]
}})().catch(e => {{ open = null; throw e }})
const file = async b => {{ const [v, box] = await vault(); return v.readFile(box, b.dataset.folder, b.dataset.play || b.dataset.save) }}
async function busy(b, work) {{
  const note = b.closest('section').querySelector('.note'); b.disabled = true; note.textContent = 'Fetching it from the vault. This takes a few seconds.'
  try {{ note.textContent = await work() || '' }} catch (e) {{ note.textContent = 'It did not arrive: ' + e.message + '. Please try again.' }} finally {{ b.disabled = false }}
}}
for (const b of document.querySelectorAll('[data-play]')) b.onclick = () => busy(b, async () => {{
  const src = URL.createObjectURL(new Blob([await file(b)], {{ type: 'video/mp4' }})), film = document.createElement('video')
  film.controls = true; film.playsInline = true; film.src = src; film.className = b.dataset.play.startsWith('tall') ? 'tall' : ''
  film.setAttribute('aria-label', b.closest('section').querySelector('h3').textContent)
  b.closest('section').querySelector('.screen').replaceChildren(film)
  await film.play().catch(() => {{}}); return film.paused ? 'Ready. Press play.' : ''
}})
for (const b of document.querySelectorAll('[data-save]')) b.onclick = () => busy(b, async () => {{
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([await file(b)], {{ type: 'application/pdf' }})); a.download = b.dataset.folder.slice(1) + '.pdf'; a.click(); return 'Saved as ' + a.download + '.'
}})
for (const b of document.querySelectorAll('[data-say]')) b.onclick = async () => {{
  const old = b.textContent; try {{ await navigator.clipboard.writeText(b.dataset.say); b.textContent = 'Copied' }} catch {{ b.textContent = b.dataset.say }}
  setTimeout(() => {{ b.textContent = old }}, 4000)
}}
</script>
</body>
</html>
'''
open(os.path.join(here, "index.html"), "w", encoding="utf-8").write(page); print("index.html", len(page))
