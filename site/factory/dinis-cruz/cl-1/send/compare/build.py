#!/usr/bin/env python3
"""Build the readable pages of the comparison (issue 338) from a copy of its vault. Use: python3 compare/build.py <folder of the vault>
Each kind that has a README.md becomes compare/<kind>/index.html, with the pictures that its text shows. All else stays in the vault."""
import html, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); V = sys.argv[1]
KEY = "sgit_public_read_a9f0d287fb03f0200d2b23875a37edab5c4a59e96ec75aa96748a29380ad6acc:nr5vi4d3"; OPEN = "https://send.sgit.ai/open/#" + KEY
BASE = "/factory/dinis-cruz/cl-1/send/"; shell = open(f"{HERE}/../status/index.html", encoding="utf-8").read().split("</head>")[0]


def head(title, about, path):
    s = shell.replace("/send/status/", "/send/" + path)
    s = re.sub(r"(<title>)[^<]*", lambda m: m[1] + html.escape(title), s); s = re.sub(r'((?:og|twitter):title" content=")[^"]*', lambda m: m[1] + html.escape(title), s)
    s = re.sub(r'((?:name="description"|og:description"|twitter:description") content=")[^"]*', lambda m: m[1] + html.escape(about), s)
    return s.replace("</style>", "main{max-width:860px}main>*{max-width:100%}code{overflow-wrap:anywhere}h2{margin:30px 0 8px}img{display:block;height:auto;max-width:100%;border:1px solid var(--line);border-radius:12px}.wide{overflow-x:auto}table{border-collapse:collapse;font-size:.92rem;min-width:560px}th,td{border:1px solid var(--line);padding:8px;text-align:left;vertical-align:top}th{background:var(--soft)}li{margin:6px 0}\n</style>") + "</head>\n<body>\n<main>\n"


def line(s, up):
    s = html.escape(s, quote=False)
    s = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", lambda m: f'<img src="{m[2]}" alt="{m[1].replace(chr(34), "&quot;")}" loading="lazy">', s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", lambda m: f'<a href="{m[2] if re.match("https?:", m[2]) else up(m[2])}">{m[1]}</a>', s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s); s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"(?<![\w*])\*([^*\s][^*]*)\*(?!\w)", r"<em>\1</em>", s).replace("\\*", "*")


def page(text, up):
    out, rows = [], text.split("\n"); i = 0
    while i < len(rows):
        r = rows[i]
        if not r.strip(): i += 1; continue
        if m := re.match(r"(#+) (.*)", r): out.append(f"<h{len(m[1])}>{line(m[2], up)}</h{len(m[1])}>"); i += 1
        elif r.startswith("|"):
            t = []
            while i < len(rows) and rows[i].startswith("|"): t.append([c.strip() for c in rows[i].strip().strip("|").split("|")]); i += 1
            tr = lambda c, k: "<tr>" + "".join(f'<{k}{" scope=" + chr(34) + "col" + chr(34) if k == "th" else ""}>{line(x, up) or "&nbsp;"}</{k}>' for x in c) + "</tr>"
            out.append(f'<div class="wide" tabindex="0" role="region" aria-label="Table {sum("<table" in o for o in out) + 1}"><table><thead>{tr(t[0], "th")}</thead><tbody>{"".join(tr(c, "td") for c in t[2:])}</tbody></table></div>')
        elif m := re.match(r"(- |\d+\. )", r):
            kind, items = "ul" if r.startswith("-") else "ol", []
            while i < len(rows) and rows[i].strip():
                if n := re.match(r"(?:- |\d+\. )(.*)", rows[i]): items.append(n[1])
                else: items[-1] += "\n" + rows[i].strip()
                i += 1
            out.append(f'<{kind}>{"".join("<li>" + line(x, up).replace(chr(10), "<br>") + "</li>" for x in items)}</{kind}>')
        else:
            para = []
            while i < len(rows) and rows[i].strip() and not re.match(r"[#|]|- |\d+\. ", rows[i]): para.append(rows[i]); i += 1
            out.append(f"<p>{line(' '.join(para), up)}</p>")
    return "\n".join(out)


vault = f'<p><a class="go" href="{OPEN}">All files and pictures, in the vault</a></p>\n<p class="k">Everybody can read it. The key in the address only reads. With sgit: <code>sgit clone {KEY}</code></p>\n'
foot = '<footer><p>Kept by cl-1.send.conductor@dinis. The task: <a href="https://github.com/SovereignWebsite/Issues__Send/issues/338">issue 338</a>. <a href="{}">Where Send is today</a>.</p></footer>\n</main>\n</body>\n</html>\n'
kinds = [k for k in sorted(os.listdir(V)) if re.match(r"\d\d-", k) and os.path.exists(f"{V}/{k}/README.md")]
for k in kinds:
    text = open(f"{V}/{k}/README.md", encoding="utf-8").read(); title = re.search(r"# (.*)", text)[1]; d = f"{HERE}/{k}"; shutil.rmtree(d, ignore_errors=True); os.makedirs(d + "/pictures")
    for p in re.findall(r"!\[[^\]]*\]\((pictures/[^)]+)\)", text): shutil.copy(f"{V}/{k}/{p}", f"{d}/{p}")
    open(f"{d}/index.html", "w", encoding="utf-8").write(head(title, "Send beside other services: searches, pictures, a table, and what we should do.", f"compare/{k}/") + '<p><a href="../">How Send compares</a></p>\n' + page(text, lambda a: OPEN) + vault + foot.format("../../status/"))
text = open(f"{V}/README.md", encoding="utf-8").read().split("## How to read it")[0]
open(f"{HERE}/index.html", "w", encoding="utf-8").write(head("How Send compares", "send.sgit.ai beside other services, one kind of service at a time.", "compare/") + page(text, lambda a: a.replace("README.md", "") if a.split("/")[0] in kinds else OPEN) + vault + foot.format("../status/"))
print("pages", 1 + len(kinds))
import subprocess, sys as _sys, pathlib as _p  # the one menu of the admin pages goes in last
_h = _p.Path(__file__).resolve().parent; subprocess.run([_sys.executable, str(_h.parent / 'menu/menu.py'), str(_h / 'index.html')], check=True, stdout=subprocess.DEVNULL)
