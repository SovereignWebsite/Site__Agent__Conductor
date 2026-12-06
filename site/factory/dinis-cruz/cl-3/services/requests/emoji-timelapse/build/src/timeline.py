"""Edit decision list for the emoji time-lapse (v0.1).
Segments:
  ('play', src_from, src_to, v_start, v_end)  speed ramps linearly in output time;
                                              duration = 2*|span|/(|v0|+|v1|)
  ('pause', src, dur)                          comic hard stop (scratch)
  ('explain', card_index, dur)                 freeze + zoom + card (src from cards)
  ('end', dur)                                 end titles on the last frame
Captions: (out_start, out_end, text) are attached by segment index below.
"""
SRC_LEN = 142.5
FPS = 30
WALL_START = (19, 36, 44)  # from the recording's file name; matches the status bar

# rows: title centre y in full-res source pixels (962 + 213*row), read by eye
CARDS = [
    dict(src=6.5, row_y=962 + 213*2, title='cl-3.maestro@dinis (gen 6)',
         emojis=[('🟡', 'Health: needs Dinis in this session'),
                 ('🙋', 'Activity: needs Dinis in this session'),
                 ('📬', 'An answer Dinis has not seen yet'),
                 ('🎼', 'Role: maestro')]),
    dict(src=27.5, row_y=962 + 213*6, title='cl-3.abp@dinis (gen 2)',
         emojis=[('🟣', 'Health: onboarding'),
                 ('⏳', 'Activity: waiting on an agent or on Dinis'),
                 ('🪪', 'Licensed: passed the licence round')]),
    dict(src=66.5, row_y=962 + 213*3, title='cl-3.jml@dinis (gen 2)',
         emojis=[('🟢', 'Health: healthy'),
                 ('⏳', 'Activity: waiting on an agent or on Dinis'),
                 ('♻️', 'Recycling soon: context getting full'),
                 ('🪪', 'Licensed: passed the licence round')]),
    dict(src=105.5, row_y=962 + 213*2, title='cl-3.conductor@dinis (gen 6)',
         emojis=[('🟢', 'Health: healthy'),
                 ('⏳', 'Activity: waiting on an agent or on Dinis'),
                 ('🧭', 'Role: conductor')]),
]
EXPLAIN = 5.4

SEGMENTS = [
    ('play', 0.0, 3.5, 1, 1, 'How long did this really take?'),
    ('play', 3.5, 6.5, 1, 1, 'This is real time...'),
    ('pause', 6.5, 0.5, None),
    ('explain', 0, EXPLAIN, None),
    ('play', 6.5, 12.0, 1, 24, 'So let us speed it up'),
    ('play', 12.0, 17.0, 24, 24, 'So let us speed it up'),
    ('play', 17.0, 24.3, 24, 1, None),
    ('play', 24.3, 26.3, 1, 1, 'Rows swap as sessions update'),
    ('pause', 26.3, 0.4, 'Wait, what moved?'),
    ('play', 26.3, 24.8, -6, -6, 'Wait, what moved?'),
    ('play', 24.8, 27.5, 1, 1, 'Once more, in real time'),
    ('pause', 27.5, 0.4, None),
    ('explain', 1, EXPLAIN, None),
    ('play', 27.5, 33.0, 1, 24, None),
    ('play', 33.0, 44.0, 24, 24, None),
    ('play', 44.0, 49.4, 24, 1, None),
    ('play', 49.4, 51.0, 1, 1, 'Real time again'),
    ('pause', 51.0, 0.6, 'Nope. Too slow.'),
    ('play', 51.0, 56.0, 1, 12, 'Nope. Too slow.'),
    ('play', 56.0, 61.0, 12, 4, None),
    ('play', 61.0, 66.5, 4, 4, 'A burst of updates'),
    ('pause', 66.5, 0.4, None),
    ('explain', 2, EXPLAIN, None),
    ('play', 66.5, 72.0, 1, 24, None),
    ('play', 72.0, 94.0, 24, 24, None),
    ('play', 94.0, 100.3, 24, 1, None),
    ('play', 100.3, 103.5, 1, 1, 'Each emoji is a status'),
    ('play', 103.5, 105.5, 1, 4, None),
    ('pause', 105.5, 0.4, None),
    ('explain', 3, EXPLAIN, None),
    ('play', 105.5, 111.0, 1, 24, 'Nearly there'),
    ('play', 111.0, 138.0, 24, 24, 'Nearly there'),
    ('play', 138.0, 142.4, 24, 1, None),
    ('pause', 142.4, 1.0, None),
    ('end', 6.0, None),
]


def build():
    """Return per-output-frame list of dicts: t, src, speed, mode, card, k (0..1 progress), caption."""
    frames = []
    t = 0.0
    seg_ranges = []
    for i, seg in enumerate(SEGMENTS):
        kind = seg[0]
        if kind == 'play':
            _, a, b, v0, v1, cap = seg
            dur = 2 * abs(b - a) / (abs(v0) + abs(v1))
        elif kind == 'pause':
            _, a, dur, cap = seg
        elif kind == 'explain':
            _, ci, dur, cap = seg
        else:
            _, dur, cap = seg
        seg_ranges.append((t, t + dur, seg))
        t += dur
    total = t
    n = int(round(total * FPS))
    j = 0
    last_src = 0.0
    for f in range(n):
        tt = (f + 0.5) / FPS
        while j < len(seg_ranges) - 1 and tt >= seg_ranges[j][1]:
            j += 1
        t0, t1, seg = seg_ranges[j]
        tau = tt - t0
        dur = t1 - t0
        k = min(max(tau / dur, 0), 1)
        kind = seg[0]
        d = dict(t=round(tt, 4), mode=kind, card=None, k=round(k, 4), seg=j, caption=None,
                 seg_t=round(tau, 4), seg_dur=round(dur, 4))
        if kind == 'play':
            _, a, b, v0, v1, cap = seg
            sgn = 1 if b >= a else -1
            av0, av1 = abs(v0), abs(v1)
            s = a + sgn * (av0 * tau + (av1 - av0) * tau * tau / (2 * dur))
            v = sgn * (av0 + (av1 - av0) * k)
            d.update(src=s, speed=v, caption=cap)
            if v < 0:
                d['mode'] = 'rewind'
        elif kind == 'pause':
            d.update(src=seg[1], speed=0, caption=seg[3])
        elif kind == 'explain':
            c = CARDS[seg[1]]
            d.update(src=c['src'], speed=0, card=seg[1])
        else:
            d.update(src=last_src, speed=0)
        d['src'] = round(min(max(d['src'], 0), SRC_LEN - 0.1), 4)
        d['speed'] = round(d['speed'], 3)
        last_src = d['src']
        frames.append(d)
    return frames, seg_ranges, total


if __name__ == '__main__':
    fr, sr, total = build()
    print('total', round(total, 2), 'frames', len(fr), 'last src', fr[-1]['src'])
    for t0, t1, seg in sr:
        print(f'{t0:6.2f}-{t1:6.2f}  {seg[:5]}')
