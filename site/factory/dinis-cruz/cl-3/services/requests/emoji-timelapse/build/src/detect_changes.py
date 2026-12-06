"""Frame-difference change detection on the session list area.
Writes out/v0.1/changes.json: per-frame mean abs diff (15 fps) and top moments."""
import json, sys, glob
import numpy as np
from PIL import Image
files = sorted(glob.glob('work/f/*.jpg'))
prev = None; diffs = []
for f in files:
    a = np.asarray(Image.open(f).convert('L').resize((270, 426)), dtype=np.int16)
    a = a[:390]  # ignore bottom strip under floating buttons
    diffs.append(0.0 if prev is None else float(np.abs(a - prev).mean()))
    prev = a
d = np.array(diffs)
# smooth over 1 s windows and pick peaks separated by >= 12 s
win = 15
s = np.convolve(d, np.ones(win), 'same')
order = np.argsort(-s); picks = []
for i in order:
    if all(abs(i - p) > 12*15 for p in picks) and 4*15 < i < len(d) - 6*15:
        picks.append(int(i))
    if len(picks) >= 8: break
moments = sorted([{'t': round(p/15, 2), 'score': round(float(s[p]), 2)} for p in picks], key=lambda m: m['t'])
json.dump({'fps': 15, 'diff': [round(x, 3) for x in diffs], 'moments': moments}, open('out/v0.1/changes.json', 'w'))
for m in moments: print(m)
# per-second summary
for sec in range(0, len(d)//15 + 1):
    v = d[sec*15:(sec+1)*15].sum()
    print(sec, round(v,1), '#'*int(min(v,80)), end='\n')
