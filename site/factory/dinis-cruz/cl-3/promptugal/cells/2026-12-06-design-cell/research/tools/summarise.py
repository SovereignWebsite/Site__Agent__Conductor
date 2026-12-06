# Usage (from research/): python3 -I tools/summarise.py
# Builds R2.json from R1-promptugal-home and every R2-<site>/ folder: measures.json (raw) + observed.json (by hand).
# observed.json may hold "checked": {"390": {"chrome_px":..,"lead_top_px":..}, "1280": {...}} to correct a heuristic after looking at the PNG.
import json, os, glob
rows = []
def view(m, ck, w):
    v = (m or {}).get('views', {}).get(str(w)) or {}
    me = v.get('measures') or {}
    c = (ck or {}).get(str(w), {})
    lead = me.get('lead_story') or {}
    ov = [o for o in me.get('overlays', []) if o.get('top', 0) < me.get('viewport', {}).get('h', 0)]
    vh = (me.get('viewport') or {}).get('h') or (844 if w == 390 else 800)
    chrome = c.get('chrome_px', me.get('chrome_bottom_px'))
    return {
        'chrome_px': chrome,
        'chrome_pct': round(min(chrome, vh) / vh * 100) if chrome is not None else None,
        'lead_top_px': c.get('lead_top_px', lead.get('top')),
        'lead_checked_by_eye': 'lead_top_px' in c,
        'first_picture_top_px': c.get('first_picture_top_px'),
        'page_height_px': (me.get('page_height_px') if (me.get('page_height_px') or 0) > vh + 20 else None),
        'images_total': me.get('images_total'),
        'kb': v.get('kb'), 'requests': v.get('requests'), 'load_event_ms': v.get('load_event_ms'),
        'overlay_on_first_screen': bool(c.get('overlay', bool(ov))),
        'http_status': v.get('http_status'),
    }
for d in ['R1-promptugal-home'] + sorted(glob.glob('R2-*/')):
    d = d.rstrip('/')
    if not os.path.isdir(d): continue
    ob = json.load(open(f'{d}/observed.json'))
    m = json.load(open(f'{d}/measures.json')) if os.path.exists(f'{d}/measures.json') else None
    ck = ob.get('checked')
    reached = ob.get('reached', True)
    row = {k: ob.get(k) for k in ('site', 'slug', 'url', 'kind', 'reached', 'access', 'consent_wall', 'paywall')}
    row['captured_utc'] = (m or {}).get('captured_utc')
    if reached:
        row['w390'] = view(m, ck, 390); row['w1280'] = view(m, ck, 1280)
        me = ((m or {}).get('views', {}).get('1280') or {}).get('measures') or {}
        row['time_elements'] = me.get('time_elements')
    else:
        row['w390'] = None; row['w1280'] = None; row['time_elements'] = None
    for k in ('top_advert_px', 'minor_overlays', 'region_served', 'freshness_visible', 'what_reader_sees', 'notes'):
        row[k] = ob.get(k)
    rows.append(row)
json.dump(rows, open('R2.json', 'w'), indent=1, ensure_ascii=False)
print(len(rows), 'rows')
