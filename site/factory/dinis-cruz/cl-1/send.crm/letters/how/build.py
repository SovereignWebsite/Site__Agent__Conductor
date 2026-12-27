"""Makes index.html from pages.txt (the words of the 17 pages) and files.json (the files in the public vault, with their SHA-256).
python3 build.py <folder of the vault>   reads the files again; without a folder it only makes the page again. The large files are in the vault and not in Git."""
import hashlib, html, json, pathlib, re, sys
here = pathlib.Path(__file__).parent; e = html.escape
if len(sys.argv) > 1:
    root = pathlib.Path(sys.argv[1]); fs = sorted(p for p in (root / 'letters').rglob('*') if p.is_file())
    d = json.loads((here / 'files.json').read_text()); d['files'] = {str(p.relative_to(root)): {'bytes': p.stat().st_size, 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for p in fs}
    (here / 'files.json').write_text(json.dumps(d, indent=1) + '\n')
d = json.loads((here / 'files.json').read_text()); PDF = 'letters/the-letters-are-the-message.pdf'
pages = [l.split(' | ') for l in (here / 'pages.txt').read_text().splitlines() if l.strip()]; n = len(pages)
assert n == 17 and all(f'letters/pages/{i:02}.webp' in d['files'] for i in range(1, n + 1)) and d['key'].startswith('sgit_public_read_')
slides = '\n'.join(f'<li data-file="letters/pages/{i:02}.webp" data-alt="{e(f"Page {i}: {t} {x}".strip())}"><span class="wait">Page {i} of {n}</span></li>' for i, (k, t, x) in enumerate(pages, 1))
words = '\n'.join(f'<li><p class="kick">{e(k)}</p><h3>{e(t)}</h3>{f"<p>{e(x)}</p>" if x else ""}</li>' for k, t, x in pages)
mb = f"{d['files'][PDF]['bytes'] / 1e6:.1f} MB"; URL = 'https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letters/how/'
page = (here / 'page.html.txt').read_text()
for a, b in {'@SLIDES@': slides, '@WORDS@': words, '@MB@': mb, '@URL@': URL, '@KEY@': d['key'], '@AT@': d['endpoint'], '@N@': str(n), '@PARTS@': e(json.dumps({PDF: sorted(f for f in d['files'] if f.startswith('letters/parts/'))}, separators=(',', ':'))), '@SUMS@': e(json.dumps({k: v['sha256'] for k, v in d['files'].items()}, separators=(',', ':')))}.items(): page = page.replace(a, b)
assert not re.search(r'@[A-Z]+@', page); (here / 'index.html').write_text(page); print('made', len(page), 'characters')
