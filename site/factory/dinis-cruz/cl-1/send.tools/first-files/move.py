#!/usr/bin/env python3
"""Makes v0.1.0 of Site__Tool__Kit and of Site__Tool__Video-Recorder from SGraph-AI__Tools, the same each time (Apache 2.0, both sides).

  python3 move.py <checkout of SGraph-AI__Tools at a905a5c> <empty folder>

Every change of the code stands here, and each one has to fit exactly, else nothing is made. The rest of a file is only looked through for addresses:
/core/... and /components/... become kit/... (a part of Kit) or a relative one (an engine of the recorder). The page says which Kit that is, in its import map."""
import hashlib, json, os, re, shutil, subprocess, sys
from pathlib import Path

SOURCE, VERSION, KIT = 'a905a5cae8498d3f104234353b229c4c5c0af6e5', 'v0.1.0', 'https://kit.tool.sovereignweb.site/v0.1.0/'
src, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(); static = src / 'sgraph_ai_tools__static'
if subprocess.check_output(['git', '-C', src, 'rev-parse', 'HEAD'], text=True).strip() != SOURCE: sys.exit(f'the checkout is not at {SOURCE}')
if out.exists() and any(out.iterdir()): sys.exit(f'{out} is not empty')

TO_KIT = {'sg-layout': 'core/sg-layout/v0.1.0', 'sg-tool-api': 'core/sg-tool-api/v0/v0.1/v0.1.0', 'manifest-loader': 'core/manifest-loader/v0/v0.1/v0.1.0', 'send-crypto': 'core/send-crypto/v1/v1.0/v1.0.1',
          'base': 'components/base/v1/v1.0/v1.0.0', 'tokens': 'components/tokens/v1/v1.0/v1.0.0', **{n: f'components/tool-api/{n}/v0/v0.1/v0.1.0' for n in ('sg-tool-api-explorer', 'sg-tool-api-console', 'sg-tool-api-manifest')}}
ENGINES = {'sg-capture': 'core/sg-capture/v0/v0.1/v0.1.1', 'sg-recorder': 'core/sg-recorder/v0/v0.1/v0.1.0', 'sg-video-recorder': 'core/sg-video-recorder/v0/v0.1/v0.1.2',
           **{n: f'components/{n}/v0/v0.1/v0.1.0' for n in ('sg-audio-viz', 'sg-recording-size', 'sg-video-player')}}
# reached by nothing: save-vault.js loads the vault client and no code calls it; the two others are old panes
LEFT = {'api/save-vault.js', 'ui/ui-export.js', 'ui/ui-api-pane.js', 'styles/export.css', 'styles/api-pane.css'}

kit, rec = out / 'Kit' / 'site' / VERSION, out / 'Video-Recorder' / 'site' / VERSION
def change(file, old, new, times=1):
    t = file.read_text(); n = t.count(old)
    if n != times: sys.exit(f'{file.name}: {n} times and not {times}: {old[:70]!r}')
    file.write_text(t.replace(old, new))
def cut(file, first, last):
    """Takes away from `first` up to `last`, which stays."""
    t = file.read_text(); a = t.index(first); b = t.index(last, a); assert t.count(first) == 1, first; file.write_text(t[:a] + t[b:])

for name, at in TO_KIT.items(): shutil.copytree(static / at, kit / name)
for v in sorted((static / 'tools/v0/v0.1').iterdir(), key=lambda p: [int(x) for x in p.name[1:].split('.')]):          # each version of the tools holds only what changed in it
    if (v / 'en-gb/video-recorder').is_dir(): shutil.copytree(v / 'en-gb/video-recorder', rec, dirs_exist_ok=True)
for name, at in ENGINES.items(): shutil.copytree(static / at, rec / 'engines' / name)
for f in LEFT: (rec / f).unlink()

def addresses(root):
    for f in root.rglob('*'):
        if f.suffix not in ('.js', '.json', '.html', '.css', '.md'): continue
        t = new = f.read_text()
        for name, at in TO_KIT.items(): new = new.replace(f'/{at}/', f'kit/{name}/')
        for name, at in ENGINES.items(): new = new.replace(f'/{at}/', ('./' if f.name == 'manifest.json' and f.parent == root else './' if (d := os.path.relpath(root, f.parent)) == '.' else f'{d}/') + f'engines/{name}/')
        if new != t: f.write_text(new)
addresses(kit); addresses(rec)

# Kit: a part of Kit in the list of a tool is found through the import map of the page
change(kit / 'manifest-loader/manifest-loader.js', "  if (path.startsWith('http') || path.startsWith('/')) return path;\n", "  if (path.startsWith('kit/')) return import.meta.resolve(path);\n  if (path.startsWith('http') || path.startsWith('/')) return path;\n")

# The recorder: its own page and header, and no "Publish" and "YouTube Editor" until those tools have moved (Dinis Cruz, 29 December 2026: "Hide them for now")
page = rec / 'index.html'
change(page, '  <script type="module" src="https://dev.sgraph.ai/_common/js/components/sg-site-header/v1/v1.0/v1.0.6/sg-site-header.js"></script>\n', f'  <script type="importmap">{{"imports": {{"kit/": "{KIT}"}}}}</script>\n')
cut(page, '  <sg-site-header site="Send">', '\n  <div id="layout-wrap"'); change(page, '<body>\n', '<body>\n  <header class="tool-top"><h1>Video Recorder</h1><p>Records the screen, the camera and sound in this browser.</p></header>\n')
change(page, '<div id="layout-wrap" style="flex:1;overflow:hidden;display:flex;flex-direction:column;"></div>', '<main id="layout-wrap" style="flex:1;overflow:hidden;display:flex;flex-direction:column;"></main>')          # a page has one main part, for a screen reader
change(page, '<title>Video Recorder — tools.sgraph.ai</title>', '<title>Video Recorder: screen, camera and sound, in your browser</title>')
change(page, '    body { display: flex; flex-direction: column; }\n', '    body { display: flex; flex-direction: column; }\n    .tool-top { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; padding: 8px 16px; }\n    .tool-top h1 { font-size: 18px; margin: 0; }\n    .tool-top p { font-size: 13px; margin: 0; color: #a9b4c4; }\n')
TITLE, ABOUT, AT = 'Video Recorder: screen, camera and sound, in your browser', 'Records the screen, the camera and sound in this browser, in nine ways, and saves the film on your device.', 'https://video-recorder.tool.sovereignweb.site/'
tags = [('name', 'description', ABOUT), *(('property', 'og:' + k, v) for k, v in (('type', 'website'), ('site_name', 'Video Recorder'), ('locale', 'en_GB'), ('url', f'{AT}{VERSION}/'), ('title', TITLE), ('description', ABOUT), ('image', f'{AT}assets/share/card-1200x630.jpg'), ('image:type', 'image/jpeg'), ('image:width', '1200'), ('image:height', '630'), ('image:alt', 'Video Recorder'))),
        *(('name', 'twitter:' + k, v) for k, v in (('card', 'summary_large_image'), ('title', TITLE), ('description', ABOUT), ('image', f'{AT}assets/share/card-1200x630.jpg')))]
change(page, '</title>\n', '</title>\n' + ''.join(f'  <meta {a}="{k}" content="{v}">\n' for a, k, v in tags))
tab = rec / 'ui/ui-recording-tab.js'
cut(tab, "import { sendToPublisher } ", '\n'); change(tab, "import { sendToYouTubeEditor } from '../../youtube-editor/handoff/sg-youtube-handoff.js';\n", ''); change(tab, "save-sg-send.js';\n\n", "save-sg-send.js';\n")
cut(tab, '                <div class="rec-tab__section">\n                    <div class="rec-tab__section-title">Publish</div>', '            </div>\n        </div>\n    `;')
t = tab.read_text(); a = t.index('    // ── Hand-offs'); b = t.index('    // ── SG/Send share'); tab.write_text(t[:a] + t[b:])
api = rec / 'api/recorder-api.js'
cut(api, '/**\n * Build the shared handoff payload', '// ─── Registration + activation'); change(api, "\n    .register('sendToPublisher',     sendToPublisherApi,     { async: true })\n    .register('sendToYouTubeEditor', sendToYouTubeEditorApi, { async: true });", ';')
m = json.loads((rec / 'manifest.json').read_text()); gone = ('sg-video', 'sg-site-header')          # listed, and loaded by nothing
for k in ('core', 'shared'): m['dependencies'][k] = [d for d in m['dependencies'].get(k, []) if d['module'] not in gone]
m['version'], m['kit'], m['source'] = VERSION[1:], KIT, f'SGraph-AI__Tools {SOURCE[:7]}, video-recorder v{m["version"]}'
m['api']['note'] = re.sub(r' New: Publish button.*$', '', m['api']['note']); (rec / 'manifest.json').write_text(json.dumps(m, indent=2, ensure_ascii=False) + '\n')
change(rec / 'skills/SKILL-browser.md', 'https://tools.sgraph.ai/tools/v0/v0.1/v0.1.48/en-gb/video-recorder/', f'https://video-recorder.tool.sovereignweb.site/{VERSION}/')

# Nothing may point to a place that is not there
for root in (kit, rec):
    for f in root.rglob('*.js'):
        for ref in re.findall(r'''(?:from|import)\s*\(?\s*['"]([^'"]+)['"]''', re.sub(r'/\*.*?\*/', '', f.read_text(), flags=re.S)):
            if ref.startswith('@') or ref.startswith('http'): continue
            at = kit / ref[4:] if ref.startswith('kit/') else f.parent / ref
            if not at.resolve().is_file(): sys.exit(f'{f.relative_to(out)} asks for {ref}, and that is not there')
        if re.search(r'''['"]/(core|components)/''', re.sub(r'/\*.*?\*/', '', f.read_text(), flags=re.S)): sys.exit(f'{f.relative_to(out)} still has an old address')

for root in (kit, rec):
    shutil.copy(src / 'LICENSE', root.parent.parent / 'LICENSE')
    files = {str(f.relative_to(root)): hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(root.rglob('*')) if f.is_file()}
    (root / 'files.json').write_text(json.dumps({'version': VERSION, 'source': f'https://github.com/the-cyber-boardroom/SGraph-AI__Tools at {SOURCE}', 'licence': 'Apache-2.0', 'sha256': files}, indent=1) + '\n'); print(root.parent.parent.name, len(files), 'files', sum(f.stat().st_size for f in root.rglob('*')) // 1024, 'KB')
