#!/usr/bin/env python3
"""Makes v0.1.0 of Site__Tool__Video-Recorder from taken/video-recorder of the site of Send, branch send-416-copy (by cl-1.send.dev, Issues__Send #416).

  python3 release-recorder.py <checkout at 76b8140> <empty folder>

That work keeps the copy and our changes apart, and an import map of 25 lines brings them together. Here each file that the page loads stands once, in one place, and asks for the
others by a relative address. So there is no import map, and the policy of the page has no hash to keep. No line of code changes but the addresses in imports, the address of the
ticker's worker, and the page itself; what does not fit exactly stops the script."""
import hashlib, json, posixpath, re, shutil, subprocess, sys
from pathlib import Path

COMMIT, VERSION, AT = '76b8140a93eb87c7b0a52085ad6b10f80ca5b7e7', 'v0.1.0', 'https://video-recorder.tool.sovereignweb.site/'
src, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(); vr = src / 'taken/video-recorder'
if subprocess.check_output(['git', '-C', src, 'rev-parse', 'HEAD'], text=True).strip() != COMMIT or subprocess.check_output(['git', '-C', src, 'status', '--porcelain', '--', 'taken'], text=True): sys.exit(f'not a clean checkout at {COMMIT}')
if out.exists() and any(out.iterdir()): sys.exit(f'{out} is not empty')
subprocess.run([sys.executable, vr / 'ours/make.py', 'check'], check=True)

UI, OURS = 'en-gb/video-recorder/', {'components/base/v1/v1.0/v1.0.0/sg-component.js': 'sg-component.js', 'en-gb/video-recorder/ui/ui-recording-tab.js': 'ui-recording-tab.js'}
PATCHED = set(json.loads((vr / 'ours/patches.json').read_text())['files'])
def place(p):
    """Where a file of theirs stands in the release: without the version folders, because the release has one version."""
    if p in OURS: return 'app/' + OURS[p]          # first: the same module in two places would be two lists of what is not saved
    if p.startswith(UI): return p[len(UI):]
    kind, name, *_, file = p.split('/'); return f'engines/{name}/{file}'
def source(p): return vr / 'ours' / OURS[p] if p in OURS else vr / 'ours/patched' / p if p in PATCHED else vr / 'copy/files' / p
def asked(spec, by):
    """The place in the release that an import means. by: the path of the file that asks, as it was in theirs; None for a file of ours."""
    if spec.startswith('recorder/patched/'): return place(spec[len('recorder/patched/'):])
    if spec.startswith('recorder/'): return 'app/' + spec[len('recorder/'):]
    if spec.startswith('/'): return place(spec[1:])
    return place(posixpath.normpath(posixpath.join(posixpath.dirname(by), spec)))

files, todo = {}, [('app/recorder-api.js', vr / 'ours/recorder-api.js', None)]
IMPORT = re.compile(r'''^((?:import|export)\b[^'"\n]*?\bfrom\s+|import\s+|\} from )(['"])([^'"\n]+)\2''', re.M)
back = {}
for p in [str(f.relative_to(vr / 'copy/files')) for f in (vr / 'copy/files').rglob('*.js')] + list(OURS): back[place(p)] = p
while todo:
    at, file, by = todo.pop()
    if at in files: continue
    text = file.read_text()
    def turn(m):
        to = asked(m[3], by)
        todo.append((to, source(back[to]), back[to]) if to in back else (to, vr / 'ours' / to[len('app/'):], None))
        rel = posixpath.relpath(to, posixpath.dirname(at)); return f"{m[1]}{m[2]}{rel if rel.startswith('.') else './' + rel}{m[2]}"
    files[at] = IMPORT.sub(turn, text)
def once(at, old, new):
    if files[at].count(old) != 1: sys.exit(f'{at}: not exactly once: {old[:70]}')
    files[at] = files[at].replace(old, new)
once('app/markup.js', "new URL(import.meta.resolve('recorder/ticker-worker.js')).href", "new URL('./ticker-worker.js', import.meta.url).href")
files['app/ticker-worker.js'] = (vr / 'ours/ticker-worker.js').read_text(); files['app/recorder.css'] = (vr / 'ours/recorder.css').read_text()
STYLES = {'core/sg-layout/v0.1.0/sg-layout.css': None, UI + 'styles/recorder.css': None, UI + 'styles/controls.css': None, UI + 'styles/preview.css': None}
for s in STYLES: files[place(s)] = (vr / 'copy/files' / s).read_text()

# Words and buttons that one can read: WCAG AA asks for 4.5 to 1. Grey words had 2.7 to 4.4, white on teal 3.7, white on orange 3.2
muted = re.search(r'--rec-muted:\s*([^;]+);', files['styles/recorder.css'])[1]; once('styles/recorder.css', f'{muted};', '#a3adbf;')
for at in ('styles/recorder.css', 'styles/controls.css', 'styles/preview.css'): files[at] = files[at].replace('#0d9488', '#0f766e').replace('#d97706', '#b45309')
for at in ('engines/sg-layout/sg-layout.css', 'engines/sg-layout/sg-layout.js'): once(at, '#5a6478', '#a3adbf')
for at in ('app/known.js', 'ui/ui-controls.js'): files[at] = files[at].replace('#64748b', '#a3adbf')          # both, because known.js holds the exact markup of the other
once('app/known.js', '.sg-rs__label {\\n    font-size: 12px;\\n    color: rgba(226, 232, 240, 0.6);', '.sg-rs__label {\\n    font-size: 12px;\\n    color: #b4bdcc;')
once('app/ui-recording-tab.js', ' Sending it comes when the recorder has its own address.', '')
# in a frame of another page nothing starts, as before, and there is a way out (cl-1.security.semgrep, 29 December 2026: a policy in a <meta> cannot say frame-ancestors)
once('app/recorder-api.js', "if (window.top !== window) document.body.replaceChildren(Object.assign(document.createElement('p'), { className: 'vr-from', textContent: 'The recorder does not work inside another page. Open it on its own.' }))",
     "if (window.top !== window.self) {\n    const p = document.createElement('p'), a = document.createElement('a'); p.className = 'vr-from vr-framed'; p.textContent = 'The recorder does not work inside another page. '\n    a.href = location.origin + location.pathname; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Open it on its own'; p.append(a); document.body.replaceChildren(p)\n}")
files['app/recorder.css'] += '.vr-framed { padding: 14px; font-size: 16px; }\n.vr-framed a { color: #7dd3fc; }\n'
# the whole page came up in 150 ms of fading: words with too little contrast for that time, and a check of the page that failed now and then. Now it is there at once
once('engines/sg-layout/sg-layout.js', "    background: var(--sgl-bg);\n    opacity: 0;\n    transition: opacity var(--sgl-transition-speed) ease;\n}\n.sgl-root.sgl-visible {", "    background: var(--sgl-bg);\n    opacity: 0;\n}\n.sgl-root.sgl-visible {")

TITLE, ABOUT = 'Video Recorder: screen, camera and sound, in your browser', 'Record your screen, your camera and sound in the browser, and save the film on your device. Nothing is uploaded, and there is no account.'
policy = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob:; media-src blob:; worker-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types recorder"
tags = [('name', 'description', ABOUT), *(('property', 'og:' + k, v) for k, v in (('type', 'website'), ('site_name', 'Video Recorder'), ('locale', 'en_GB'), ('url', f'{AT}{VERSION}/'), ('title', TITLE), ('description', ABOUT), ('image', f'{AT}assets/share/card-1200x630.jpg'), ('image:type', 'image/jpeg'), ('image:width', '1200'), ('image:height', '630'), ('image:alt', 'Video Recorder'))),
        *(('name', 'twitter:' + k, v) for k, v in (('card', 'summary_large_image'), ('title', TITLE), ('description', ABOUT), ('image', f'{AT}assets/share/card-1200x630.jpg')))]
files['index.html'] = (vr / 'ours/page.html').read_text()
for old, new in (('<!-- POLICY -->', f'<meta http-equiv="Content-Security-Policy" content="{policy}">'), ('<!-- IMPORTMAP -->\n', ''), ('<title>Video Recorder</title>', f'<title>{TITLE}</title>\n' + '\n'.join(f'<meta {a}="{k}" content="{v}">' for a, k, v in tags)),
                 ('<!-- STYLES -->', '\n'.join(f'<link rel="stylesheet" href="./{place(s)}">' for s in STYLES)), ('href="/ours/recorder.css"', 'href="./app/recorder.css"'), ('src="/ours/recorder-api.js"', 'src="./app/recorder-api.js"'),
                 ('<div id="layout-wrap"></div>', '<main id="layout-wrap"></main>'), ('<header class="vr-head">\n', '<header class="vr-head">\n<h1 class="vr-from">Video Recorder</h1>\n'),
                 ('The Video Recorder of SGraph-AI__Tools (Apache 2.0), taken over by Send at a fixed version, with our changes as files of our own. It records',
                 'It records'), ('you save what you recorded.</p>', 'you save what you recorded. Made from the Video Recorder of SGraph-AI__Tools (Apache 2.0).</p>')): once('index.html', old, new)

root = out / 'site' / VERSION
for at, text in files.items(): (root / at).parent.mkdir(parents=True, exist_ok=True); (root / at).write_text(text)
for f in root.rglob('*.js'):
    code = re.sub(r'/\*.*?\*/', '', f.read_text(), flags=re.S)
    for _, _, spec in IMPORT.findall(code):
        if not (f.parent / spec).resolve().is_file(): sys.exit(f'{f.relative_to(root)} asks for {spec}')
    if re.search(r'''['"](/core/|/components/|recorder/|/ours/)''', code): sys.exit(f'{f.relative_to(root)} has an old address')
names = [f.name for f in root.rglob('*.js')]; twice = {n for n in names if names.count(n) > 1} - {'recorder-events.js'}          # api/recorder-events.js only passes the other one on
if twice: sys.exit(f'there twice: {twice}')
shutil.copy(vr / 'copy/LICENSE', out / 'LICENSE')
(root / 'files.json').write_text(json.dumps({'version': VERSION, 'licence': 'Apache-2.0', 'source': ['https://github.com/the-cyber-boardroom/SGraph-AI__Tools at a905a5cae8498d3f104234353b229c4c5c0af6e5, Video Recorder v0.1.64', f'https://github.com/SGit-AI/SGit-AI__Website__Send at {COMMIT}, taken/video-recorder'],
    'sha256': {str(f.relative_to(root)): hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(root.rglob('*')) if f.is_file()}}, indent=1) + '\n')
print(len(files), 'files', sum(f.stat().st_size for f in root.rglob('*') if f.is_file()) // 1024, 'KB')
