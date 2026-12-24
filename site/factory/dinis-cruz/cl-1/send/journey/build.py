#!/usr/bin/env python3
"""Build journey/index.html: the four journeys of Send, as they are and as they should be. Use: python3 journey/build.py
The pictures and counts come from walk.mjs, run in a checkout of the Send site: SEND_API=<API checkout> OUT=<folder> node walk.mjs"""
import html, json, os, re
H = os.path.dirname(os.path.abspath(__file__)); e = lambda s: html.escape(str(s), quote=True); steps = {s["id"]: s for s in json.load(open(H + "/steps.json"))}
T, A = "The journeys of Send", "Four journeys, step by step: what a person sees today, and what they should see. If this, then that."
head = open(f"{H}/../decisions/index.html", encoding="utf-8").read().split("</head>")[0].replace("/send/decisions/", "/send/journey/")
head = re.sub(r"(<title>)[^<]*", rf"\g<1>{T}", head); head = re.sub(r'((?:og|twitter):title" content=")[^"]*', rf"\g<1>{T}", head); head = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', rf"\g<1>{A}", head)
head = head.replace("</style>", """main{max-width:1180px}.row{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 12px}.row figure{flex:0 0 200px;margin:0}.row img{width:200px;height:auto;border:1px solid var(--line);border-radius:14px;display:block}.row figcaption{font-size:.92rem;margin-top:6px}.row figcaption b{display:block}
.wide{overflow-x:auto}table{border-collapse:collapse;width:100%}td,th{text-align:left;vertical-align:top;padding:9px 10px;border-top:1px solid var(--line)}pre{overflow-x:auto;line-height:1.35;font-size:.86rem}.next{border-left:4px solid var(--a);padding-left:12px}</style>""")
RULES = [("Drops, pastes or chooses a file", "Send a file", "The file, how to send it, one button", "secrets, pictures to open, drawings, passphrase words"),
 ("Types or pastes a text", "Share a secret", "The text, the drawing, the six words, one button", "files, Google Drive, vaults, access keys"),
 ("Drops or pastes a picture that Send made", "Open", "The picture, and the words if it asks for them", "everything about sending"),
 ("Pastes a link of Send, or arrives with one", "Open", "One card and one button: Open it", "the form for pictures, the table, everything about sending"),
 ("Drops a picture that Send did not make", "Send a file", "As any file. One line: this one has no secret in it", "the same as for a file")]
J = [("a", "Send a file", ["a1", "a2", "a3", "a4", "a5"], "Two pages, and the choice \"file or secret\" is asked twice. With a file chosen, the page still has the secret, the vaults, the passphrase and one person on it. Without an access key the warning comes before the file.",
  ["Home. Drop, paste or choose the file, in the box", "The box grows. The file's name, and two or three large cards: a link, your own Google Drive. One is chosen already", "Press Send", "The link: Copy, Share, QR code, Take it back"]),
 ("b", "Share a secret", ["b1", "b2", "b3"], "The best of the four: one thing on each screen. But the field stands below the drawings on a phone, and the button is out of sight.",
  ["Home. Type or paste the password, in the box", "The box grows. The drawing with your secret in it, and the six words", "The picture: Copy, Share, Save", "The words, to say on a call"]),
 ("c", "Get a file", ["c1", "c2"], "The worst of the four. Whoever opens a link sees a form for pictures and texts. The file itself is far below, with words such as \"ciphertext\". After the press it goes to the downloads, and the page shows only its name.",
  ["The link opens one card: Somebody sent you a file. Open it", "The file is there to see. Save, Share"]),
 ("d", "Get a secret", ["d1", "d2", "d3", "d4"], "Two pages open pictures, /open/ and /secret/, and they look different. From the picture on, it is clear.",
  ["Drop or paste the picture on any page of Send, or open the address on it", "The picture stands there, and asks for the words", "The secret: Copy, Hide"])]
fig = lambda k: f'<figure><img src="now/{k}.webp" width="320" height="692" loading="lazy" alt="{e(steps[k]["what"])}, on a phone"><figcaption><b>{e(steps[k]["what"])}</b>{steps[k]["words"]} words, {steps[k]["controls"]} things to press, {steps[k]["screens"]} screens long</figcaption></figure>'
rows = "".join(f"<tr><td><strong>{e(a)}</strong></td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>" for a, b, c, d in RULES)
body = "".join(f'<section aria-labelledby="{i}"><h2 id="{i}">{e(t)}</h2><p>{e(w)}</p><h3>Today</h3><div class="row" tabindex="0" role="region" aria-label="{e(t)}, today">{"".join(map(fig, s))}</div><div class="next"><h3>As it should be</h3><ol>{"".join(f"<li>{e(x)}</li>" for x in n)}</ol></div></section>' for i, t, s, w, n in J)
open(H + "/index.html", "w", encoding="utf-8").write(head + f'''</head>
<body>
<main>
<h1>{T}</h1>
<p class="lede">There are four: send a file, share a secret, get a file, get a secret. This is each one on a phone, as it is in v0.1.43, and as it should be.</p>
<section aria-labelledby="rule"><h2 id="rule">If this, then that</h2>
<p><strong>One box takes everything.</strong> Drop it, paste it, choose it or type it. The page sees what it is and changes at once. From then on it shows that journey, and nothing of the other three.</p>
<div class="wide" tabindex="0" role="region" aria-label="The rules"><table><thead><tr><th scope="col">If somebody</th><th scope="col">Then the journey is</th><th scope="col">They see</th><th scope="col">They do not see</th></tr></thead><tbody>{rows}</tbody></table></div>
<ul><li>Nothing is sent, opened or fetched before a press.</li><li>Every step has a way back, "Start again", and the home page is still there.</li><li>On a phone there is a button "Paste", because there is no Ctrl and V.</li><li>One question on each screen, and an answer that is good already.</li></ul></section>
{body}
<section aria-labelledby="test"><h2 id="test">How we know that it works</h2><p>Synthetic users walk the four journeys on the new version before it goes live, with no help. We count presses, seconds, and where they stop. The targets for a phone: a file or a secret on its way in at most four presses, and what somebody got on the screen after one, or two with a passphrase.</p></section>
<footer><p>The tasks: <a href="https://github.com/SovereignWebsite/Issues__Send/issues/92">the journeys (92)</a>, <a href="https://github.com/SovereignWebsite/Issues__Send/issues/385">the first screen (385)</a>, <a href="https://github.com/SovereignWebsite/Issues__Send/issues/393">open a link (393)</a>. The pictures are made by a program, with made-up things and a server in memory. Kept by cl-1.send.conductor@dinis.</p></footer>
</main>
</body>
</html>
''')
print("journeys", len(J), "steps", len(steps))
