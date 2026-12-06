"""Render the emoji time-lapse video frames (PIL + numpy) and pipe them into ffmpeg.
Inputs: work/f/%05d.jpg (15 fps, list area 1080x1705), work/full/t<src>.png (full-res freezes).
Outputs: out/v0.1/video_noaudio.mp4, out/v0.1/speedmap.json, out/v0.1/cards.json."""
import json, math, subprocess, sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(__file__))
from timeline import build, CARDS, SEGMENTS, SRC_LEN, FPS, WALL_START

W, H = 1080, 1920
BAR = 215                      # top bar height
LIST_H = 1705                  # list area (source y 760..2796 scaled by 1080/1290)
SRC_Y0, SRC_W = 760, 1290
SC = 1080 / 1290
OUT = 'out/v0.1'
FI = '/usr/share/fonts/opentype/inter/'
EMOJI_FONT = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'


def font(name, size):
    return ImageFont.truetype(FI + name, size)

F_LABEL = font('Inter-SemiBold.otf', 30)
F_CLOCK = font('Inter-Bold.otf', 112)
F_SMALL = font('Inter-Medium.otf', 30)
F_BADGE = font('Inter-ExtraBold.otf', 52)
F_CAP = font('Inter-ExtraBold.otf', 60)
F_CARD_T = font('Inter-Bold.otf', 46)
F_CARD_H = font('Inter-SemiBold.otf', 28)
F_CARD_L = font('Inter-SemiBold.otf', 40)
F_END1 = font('Inter-Black.otf', 150)
F_END2 = font('Inter-ExtraBold.otf', 70)
F_END3 = font('Inter-Bold.otf', 62)
TNUM = ['tnum']

_emoji_cache = {}
def emoji_img(ch, size):
    key = (ch, size)
    if key not in _emoji_cache:
        f = ImageFont.truetype(EMOJI_FONT, 109)
        im = Image.new('RGBA', (160, 160), (0, 0, 0, 0))
        ImageDraw.Draw(im).text((8, 8), ch, font=f, embedded_color=True)
        im = im.crop(im.getbbox())
        r = size / max(im.size)
        _emoji_cache[key] = im.resize((max(1, int(im.width * r)), max(1, int(im.height * r))), Image.LANCZOS)
    return _emoji_cache[key]

_src_cache = {}
def src_frame(s):
    i = int(round(s * 15))
    i = min(max(i, 0), 2137)
    if i not in _src_cache:
        if len(_src_cache) > 64:
            _src_cache.clear()
        _src_cache[i] = np.asarray(Image.open(f'work/f/{i+1:05d}.jpg').convert('RGB'), dtype=np.float32)
    return _src_cache[i]

_full_cache = {}
def full_frame(src):
    if src not in _full_cache:
        _full_cache[src] = Image.open(f'work/full/t{src}.png').convert('RGB')
    return _full_cache[src]


def ease(x):
    x = min(max(x, 0), 1)
    return x * x * (3 - 2 * x)


def rrect(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def fmt_clock(s):
    s = max(0, s)
    return f'{int(s)//60}:{int(s)%60:02d}'


def wall(s):
    h, m, sec = WALL_START
    tot = h * 3600 + m * 60 + sec + int(s)
    return f'{tot//3600:02d}:{(tot//60)%60:02d}:{tot%60:02d}'


def badge_style(fr):
    m, v = fr['mode'], fr['speed']
    if fr.get('end'):
        return 'THE END', (255, 255, 255), (20, 20, 20)
    if m == 'rewind':
        return 'REWIND', (156, 39, 176), (255, 255, 255)
    if m in ('pause', 'explain', 'end'):
        return 'PAUSED', (255, 202, 40), (20, 20, 20)
    if abs(v - 1) < 0.05:
        return 'x1 REAL TIME', (67, 160, 71), (255, 255, 255)
    n = max(2, int(round(v)))
    col = (251, 140, 0) if n < 12 else (229, 57, 53)
    return f'x{n}', col, (255, 255, 255)


def draw_bar(img, fr, clock_pop=0.0):
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, W, BAR), fill=(17, 17, 20))
    d.text((48, 26), 'REAL TIME', font=F_LABEL, fill=(170, 170, 180))
    col = (255, 255, 255)
    if clock_pop > 0:
        col = (int(255 - 150 * clock_pop), 255, int(255 - 150 * clock_pop))
    fsize = int(112 * (1 + 0.12 * clock_pop))
    fc = F_CLOCK if fsize == 112 else font('Inter-Bold.otf', fsize)
    d.text((44, 62 - (fsize - 112) // 2), fmt_clock(fr['src']), font=fc, fill=col, features=TNUM)
    d.text((350, 30), 'of 2:22', font=F_LABEL, fill=(120, 120, 130), features=TNUM)
    d.text((350, 150), 'phone clock ' + wall(fr['src']), font=F_SMALL, fill=(140, 140, 150), features=TNUM)
    # badge
    text, bg, fg = badge_style(fr)
    tw = d.textlength(text, font=F_BADGE)
    extra = 70 if text == 'REWIND' else 0
    bw = tw + 60 + extra
    x1 = W - 44; x0 = x1 - bw; y0, y1 = 56, 146
    rrect(d, (x0, y0, x1, y1), 45, fill=bg)
    if text == 'REWIND':
        cx, cy = x0 + 34, (y0 + y1) / 2
        for dx in (0, 28):
            d.polygon([(cx + dx, cy), (cx + dx + 28, cy - 18), (cx + dx + 28, cy + 18)], fill=fg)
    d.text((x0 + 30 + extra, (y0 + y1) / 2), text, font=F_BADGE, fill=fg, anchor='lm')
    # progress through the real recording
    p = fr['src'] / 142.0
    d.rectangle((0, BAR - 8, W, BAR), fill=(45, 45, 52))
    d.rectangle((0, BAR - 8, int(W * min(p, 1)), BAR), fill=(255, 202, 40))


def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw:
            cur = t
        else:
            lines.append(cur); cur = w
    lines.append(cur)
    return lines


def draw_caption(img, text, alpha, y=1480):
    if not text or alpha <= 0:
        return
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    lines = wrap(d, text, F_CAP, W - 160)
    lh = 76
    h = lh * len(lines) + 48
    wmax = max(d.textlength(l, font=F_CAP) for l in lines)
    x0 = (W - wmax) / 2 - 36
    rrect(d, (x0, y - h / 2, W - x0, y + h / 2), 34, fill=(17, 17, 20, int(235 * alpha)))
    for i, l in enumerate(lines):
        d.text((W / 2, y - h / 2 + 24 + lh * i + lh / 2), l, font=F_CAP, fill=(255, 255, 255, int(255 * alpha)), anchor='mm')
    img.alpha_composite(ov)


def list_area_play(fr, prev_src):
    s = fr['src']
    if fr['mode'] in ('play', 'rewind') and abs(fr['speed']) > 6 and prev_src is not None:
        # motion blur: average source frames between the previous and the current position
        ss = np.linspace(prev_src, s, 4)[1:]
        a = sum(src_frame(x) for x in ss) / len(ss)
    else:
        a = src_frame(s)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def card_window(card, z):
    """Source-space crop window interpolated between the full list and the row zoom."""
    tw = 700.0
    th = tw * LIST_H / 1080
    ty = min(max(card['row_y'] - 230, SRC_Y0), 2796 - th)
    tx = 150.0
    fw, fh, fx, fy = SRC_W, 2036.0, 0.0, float(SRC_Y0)
    w = math.exp(math.log(fw) + (math.log(tw) - math.log(fw)) * z)
    r = (fw - w) / (fw - tw) if fw != tw else 1
    x = fx + (tx - fx) * r
    y = fy + (ty - fy) * r
    h = w * LIST_H / 1080
    return x, y, w, h


def explain_frame(fr):
    card = CARDS[fr['card']]
    t, dur = fr['seg_t'], fr['seg_dur']
    zin, zout = 0.9, 0.9
    if t < zin:
        z = ease(t / zin)
    elif t > dur - zout:
        z = ease((dur - t) / zout)
    else:
        z = 1.0
    x, y, w, h = card_window(card, z)
    full = full_frame(card['src'])
    y = min(max(y, 0.0), full.height - h); x = min(max(x, 0.0), full.width - w)
    w = min(w, full.width - x); h = min(h, full.height - y)
    area = full.resize((1080, LIST_H), Image.LANCZOS, box=(x, y, x + w, y + h)).convert('RGBA')
    # card visibility
    cin = ease((t - zin) / 0.3)
    cout = ease((dur - zout - t) / 0.3)
    cv = min(cin, cout)
    sc = 1080 / w
    ry0 = (card['row_y'] - 62 - y) * sc
    ry1 = (card['row_y'] + 62 - y) * sc
    rx0 = (185 - x) * sc
    rx1 = (1270 - x) * sc
    if cv > 0:
        ov = Image.new('RGBA', area.size, (0, 0, 0, int(110 * cv)))
        d = ImageDraw.Draw(ov)
        d.rounded_rectangle((rx0, ry0, rx1, ry1), radius=30, fill=(0, 0, 0, 0))
        area.alpha_composite(ov)
        ov2 = Image.new('RGBA', area.size, (0, 0, 0, 0))
        ImageDraw.Draw(ov2).rounded_rectangle((rx0, ry0, rx1, ry1), radius=30, outline=(255, 202, 40, int(255 * cv)), width=8)
        area.alpha_composite(ov2)
    return area, cv, (ry1 + BAR)


def draw_card(img, card, cv, t_in, top_min):
    n = len(card['emojis'])
    lh = 118
    ch = 150 + n * lh + 30
    cw = W - 80
    x0 = 40
    y0 = max(top_min + 40, H - 70 - ch)
    y0 = min(y0, H - 40 - ch)
    slide = (1 - cv) * 80
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    a = int(255 * cv)
    rrect(d, (x0, y0 + slide, x0 + cw, y0 + ch + slide), 40, fill=(255, 255, 255, int(250 * cv)), outline=(17, 17, 20, a), width=4)
    d.text((x0 + 44, y0 + 34 + slide), 'WHAT THE EMOJIS MEAN', font=F_CARD_H, fill=(130, 130, 140, a))
    d.text((x0 + 44, y0 + 74 + slide), card['title'], font=F_CARD_T, fill=(17, 17, 20, a))
    img.alpha_composite(ov)
    for i, (e, label) in enumerate(card['emojis']):
        k = ease((t_in - 0.15 - 0.22 * i) / 0.25) * cv
        if k <= 0:
            continue
        yy = y0 + 150 + i * lh + slide + 10
        size = int(92 * (0.6 + 0.4 * k))
        em = emoji_img(e, 92).resize((size, size), Image.LANCZOS) if size != 92 else emoji_img(e, 92)
        em2 = em.copy(); em2.putalpha(em.getchannel('A').point(lambda p: int(p * k)))
        img.alpha_composite(em2, (int(x0 + 44 + (92 - em.width) / 2), int(yy + (92 - em.height) / 2)))
        ov3 = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(ov3).text((x0 + 168, yy + 46), label, font=F_CARD_L, fill=(17, 17, 20, int(255 * k)), anchor='lm')
        img.alpha_composite(ov3)


def end_frame(base, fr):
    t = fr['seg_t']
    im = base.filter(ImageFilter.GaussianBlur(12)).convert('RGBA')
    im.alpha_composite(Image.new('RGBA', im.size, (17, 17, 20, int(200 * ease(t / 0.5)))))
    txt = Image.new('RGBA', im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(txt)
    a1 = ease((t - 0.2) / 0.4)
    if a1 > 0:
        d.text((W / 2, 520), '2 min 22 s', font=F_END1, fill=(255, 202, 40, int(255 * a1)), anchor='mm')
        d.text((W / 2, 660), 'of real time', font=F_END2, fill=(255, 255, 255, int(255 * a1)), anchor='mm')
    a2 = ease((t - 2.2) / 0.5)
    if a2 > 0:
        lines = ['Inside Claude:', 'a team of agents,', 'one emoji at a time.']
        for i, l in enumerate(lines):
            d.text((W / 2, 960 + i * 90), l, font=F_END3, fill=(255, 255, 255, int(255 * a2)), anchor='mm')
    im.alpha_composite(txt)
    if a2 > 0:
        x = W / 2 - (3 * 110) / 2
        for i, e in enumerate(['🟢', '⏳', '🧭']):
            em = emoji_img(e, 90)
            em2 = em.copy(); em2.putalpha(em.getchannel('A').point(lambda p: int(p * a2)))
            im.alpha_composite(em2, (int(x + i * 110 + 10), 1290))
    return im


def caption_track(frames):
    """Hold each caption at least 1.4 s after it first appears."""
    caps, cur, since = [], None, -9
    for fr in frames:
        c = fr['caption']
        if c and c != cur:
            cur, since = c, fr['t']
        elif not c and cur and fr['t'] - since > 1.4:
            cur = None
        if fr['mode'] in ('explain', 'end'):
            cur = None
        caps.append((cur, since))
    return caps


def events(frames):
    ev = []
    prev = None
    for fr in frames:
        if prev is None or fr['seg'] != prev['seg']:
            m = fr['mode']
            if m == 'pause':
                ev.append(dict(t=fr['t'], type='scratch'))
            elif m == 'explain':
                ev.append(dict(t=fr['t'], type='whistle_up'))
                ev.append(dict(t=round(fr['t'] + fr['seg_dur'] - 0.9, 3), type='whistle_down'))
                for i in range(len(CARDS[fr['card']]['emojis'])):
                    ev.append(dict(t=round(fr['t'] + 0.9 + 0.15 + 0.22 * i, 3), type='pop'))
            elif m == 'rewind':
                ev.append(dict(t=fr['t'], type='rewind', dur=fr['seg_dur']))
            elif m == 'end':
                ev.append(dict(t=fr['t'], type='tada'))
        if prev is not None and fr['mode'] == 'play' and abs(fr['speed']) > 3:
            if int(fr['src'] // 5) != int(prev['src'] // 5):
                ev.append(dict(t=fr['t'], type='tick'))
        prev = fr
    return ev


def main():
    frames, seg_ranges, total = build()
    os.makedirs(OUT, exist_ok=True)
    caps = caption_track(frames)
    ev = events(frames)
    json.dump(dict(fps=FPS, duration=round(total, 3), source_length=SRC_LEN,
                   note='src = seconds into the 142.5 s source recording shown at output time t',
                   segments=[dict(out_start=round(a, 3), out_end=round(b, 3), segment=list(s)) for a, b, s in seg_ranges],
                   frames=[{k: f[k] for k in ('t', 'src', 'speed', 'mode')} for f in frames],
                   events=ev), open(f'{OUT}/speedmap.json', 'w'), ensure_ascii=False)
    json.dump([dict(card=i + 1, source_time=c['src'], source_time_clock=fmt_clock(c['src']),
                    row_title_read=c['title'], row_y_source_px=c['row_y'],
                    emojis=[dict(emoji=e, meaning=m) for e, m in c['emojis']]) for i, c in enumerate(CARDS)],
              open(f'{OUT}/cards.json', 'w'), ensure_ascii=False, indent=1)
    only = os.environ.get('ONLY')  # e.g. "12.0,20.5" renders single PNGs for checking
    targets = [float(x) for x in only.split(',')] if only else None
    ff = None
    if not targets:
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                               '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                               '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{OUT}/video_noaudio.mp4'],
                              stdin=subprocess.PIPE)
    prev_src = None
    for n, fr in enumerate(frames):
        if targets and n not in {int(x * FPS) for x in targets}:
            prev_src = fr['src']; continue
        img = Image.new('RGBA', (W, H), (247, 247, 245, 255))
        cv = 0
        if fr['mode'] == 'explain':
            area, cv, top_min = explain_frame(fr)
            img.paste(area, (0, BAR))
        else:
            area = list_area_play(fr, prev_src)
            dy = 0; dx = 0
            if fr['mode'] == 'pause' and fr['seg_t'] < 0.2:   # comic jolt on hard stop
                dx = int(18 * math.sin(fr['seg_t'] * 90) * (1 - fr['seg_t'] / 0.2))
            if fr['mode'] == 'end':
                img.paste(end_frame(area, fr), (0, BAR))
            else:
                img.paste(area, (dx, BAR))
            if fr['mode'] == 'rewind':
                ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
                for yy in range(BAR, H, 6):
                    d.line((0, yy, W, yy), fill=(80, 0, 120, 40))
                img.alpha_composite(ov)
        clock_pop = 0.0
        if fr['mode'] in ('pause', 'end') and fr['src'] >= 142.0:
            clock_pop = ease(min(fr['t'] - 50.46, 0.4) / 0.4) if fr['mode'] == 'pause' else 1.0
        fr2 = dict(fr)
        if fr['mode'] == 'end' and fr['seg_t'] > 2.2:
            fr2['end'] = True
        draw_bar(img, fr2, clock_pop)
        if fr['mode'] == 'explain' and cv > 0:
            draw_card(img, CARDS[fr['card']], cv, fr['seg_t'] - 0.9, top_min)
        cap, since = caps[n]
        if cap:
            a = ease((fr['t'] - since) / 0.15)
            draw_caption(img, cap, a, y=1000 if fr['t'] < 3.6 else 1480)
        if targets:
            img.convert('RGB').save(f'work/check_{fr["t"]:.2f}.png')
        else:
            ff.stdin.write(img.convert('RGB').tobytes())
        prev_src = fr['src']
        if n % 150 == 0:
            print('frame', n, '/', len(frames), flush=True)
    if ff:
        ff.stdin.close(); ff.wait()
    print('done', total)


if __name__ == '__main__':
    main()
