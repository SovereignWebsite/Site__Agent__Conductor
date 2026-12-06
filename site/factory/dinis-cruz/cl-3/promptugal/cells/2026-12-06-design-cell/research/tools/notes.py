# Usage (from research/): python3 -I tools/notes.py  -> writes R2-<site>/notes.md from observed.json + measures.json
import json, glob, os
for d in sorted(glob.glob('R2-*/')):
    d = d.rstrip('/'); ob = json.load(open(f'{d}/observed.json'))
    m = json.load(open(f'{d}/measures.json')) if os.path.exists(f'{d}/measures.json') else None
    L = [f"# {ob['site']} ({ob['url']})", '',
         f"Kind: {ob.get('kind')}. Access at capture: **{ob.get('access')}**. Reached: {'yes' if ob.get('reached') else 'no'}. Captured {(m or {}).get('captured_utc','')[:16].replace('T',' ')} UTC by cl-3.promptugal.research@dinis.", '']
    L += ['**What a first-time reader sees.** ' + (ob.get('what_reader_sees') or ''), '']
    if ob.get('region_served'): L += ['**Edition served.** ' + ob['region_served'], '']
    if ob.get('freshness_visible'): L += ['**Freshness on the front.** ' + ob['freshness_visible'], '']
    if ob.get('reached'):
        r = {w: x for w, x in json.load(open('R2.json')) and []} if False else None
        L += ['| Measure | 390 px | 1280 px |', '|---|---|---|']
        rows = [x for x in json.load(open('R2.json')) if x['slug'] == ob['slug']][0]
        a, b = rows['w390'], rows['w1280']
        def f(k, u=''):
            return f"| {k} | {a[k] if a[k] is not None else 'n/a'}{u} | {b[k] if b[k] is not None else 'n/a'}{u} |"
        for k, lab in [('chrome_px', 'Header and nav bottom (px)'), ('chrome_pct', 'Share of first screen (%)'), ('lead_top_px', 'Lead headline top (px)'), ('first_picture_top_px', 'First picture top (px, by eye)'), ('page_height_px', 'Page height (px)'), ('images_total', '<img> elements'), ('kb', 'Response bytes in first seconds (KB, approximate)'), ('requests', 'Requests'), ('load_event_ms', 'Load event (ms)')]:
            L.append(f(k).replace(k, lab, 1))
        L += ['', f"Top advert above the masthead or lead: {ob.get('top_advert_px')} px. Time elements on the page: {rows.get('time_elements')}.", '']
    if ob.get('minor_overlays'): L += ['**Smaller overlays (not blocking).** ' + ob['minor_overlays'], '']
    if ob.get('notes'): L += ['**Notes.** ' + ob['notes'], '']
    L += ['Files: `measures.json` (raw), `observed.json` (by hand), ' + ('`390.png`, `1280.png` (first two screens).' if os.path.exists(f'{d}/390.png') else 'no screenshot kept.'),
          'Positions marked by eye were corrected after looking at the PNGs; the automatic values are in `measures.json`.']
    open(f'{d}/notes.md', 'w').write('\n'.join(L) + '\n')
print('ok')
