#!/usr/bin/env python3
"""Puts the one menu of Send's admin pages into pages of this site. Run it after a page is made; running it twice changes nothing.

    python3 menu.py                       the pages of this area
    python3 menu.py ../../send.crm/asked/index.html     any other page, by its owner

On a computer the menu stands on the left and stays. On a phone it is one line at the top that opens. No script."""
import html, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; SITE = HERE.parents[4]
PAGES = ['decisions', 'status', 'activity', 'kpis', 'agents', 'compare']
CSS = '''<!-- menu css --><style>
.sm{background:#0b1f35;color:#e8eef6;font:16px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.sm a{color:inherit;text-decoration:none}.sm a:hover{text-decoration:underline}.sm a:focus-visible,.sm summary:focus-visible{outline:3px solid #57d3b8;outline-offset:2px}
.sm-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 16px}
.sm-home{display:inline-flex;align-items:center;min-height:44px;font-weight:700}.sm-side{display:none}
.sm summary{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid #5b7390;border-radius:10px;cursor:pointer;list-style:none;font-weight:600}.sm summary::-webkit-details-marker{display:none}
.sm details[open]{flex-basis:100%}.sm-top:has(details[open]){flex-wrap:wrap}
.sm .sm-h{margin:16px 12px 4px;font-size:.8rem;font-weight:600;letter-spacing:.04em;color:#a9bacd}
.sm ul{list-style:none;margin:0;padding:0}.sm li{margin:0}.sm li a{display:flex;align-items:center;min-height:44px;padding:6px 12px;border-radius:10px}.sm [aria-current]{background:#0f766e;color:#fff;font-weight:600}
@media (min-width:1100px){body{padding-left:264px}.sm-top{display:none}.sm-side{display:block;position:fixed;inset:0 auto 0 0;background:#0b1f35;width:264px;padding:18px 14px;overflow-y:auto}.sm-side li a{min-height:38px}.sm-side .sm-home{padding:0 12px;font-size:1.1rem}}
@media print{.sm{display:none}body{padding-left:0}}
</style><!-- /menu css -->
'''
def nav(here):
    m = json.loads((HERE / 'menu.json').read_text()); e = html.escape
    def groups():
        out = ''
        for g in m['groups']:
            links = ''.join(f'<li><a href="{e(l["href"])}"{" aria-current=" + chr(34) + "page" + chr(34) if l["href"] == here else ""}>{e(l["title"])}</a></li>' for l in g['links'])
            out += (f'<p class="sm-h">{e(g["title"])}</p>' if g['title'] else '') + f'<ul>{links}</ul>'
        return out
    home = f'<a class="sm-home" href="{e(m["home"]["href"])}">{e(m["home"]["title"])}</a>'
    return (f'<!-- menu --><div class="sm"><nav class="sm-side" aria-label="Send admin">{home}{groups()}</nav>'
            f'<nav class="sm-top" aria-label="Send admin, short">{home}<details><summary>Menu</summary>{groups()}</details></nav></div><!-- /menu -->\n')
def put(path):
    path = pathlib.Path(path).resolve(); t = old = path.read_text()
    here = '/' + str(path.parent.relative_to(SITE)) + '/'
    t = re.sub(r'<!-- menu css -->.*?<!-- /menu css -->\n?', '', t, flags=re.S); t = re.sub(r'<!-- menu -->.*?<!-- /menu -->\n?', '', t, flags=re.S)
    assert t.count('</head>') == 1 and len(re.findall(r'<body[^>]*>\n?', t)) == 1, f'{path}: no head or body to put the menu in'
    t = t.replace('</head>', CSS + '</head>'); t = re.sub(r'<body[^>]*>\n?', lambda b: b.group(0).rstrip('\n') + '\n' + nav(here), t)
    if t != old: path.write_text(t)
    return here
if __name__ == '__main__':
    for p in sys.argv[1:] or [HERE.parent / d / 'index.html' for d in PAGES]: print('menu in', put(p))
