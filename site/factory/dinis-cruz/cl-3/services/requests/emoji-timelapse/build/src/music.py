"""Original synthesised soundtrack for the emoji time-lapse (numpy only, no samples).
Comic chase tune: sax-like lead, oom-pah bass, kick/snare/hats, its own melody (written for this video).
Tempo follows the speed badge from out/v0.1/speedmap.json; SFX at its events.
Writes out/v0.1/audio.wav (44.1 kHz, 16-bit stereo)."""
import json, wave, math
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
sm = json.load(open('out/v0.1/speedmap.json'))
DUR = sm['duration']
N = int(DUR * SR) + SR // 2
frames = sm['frames']
ft = np.array([f['t'] for f in frames])
fspeed = np.array([abs(f['speed']) for f in frames])
fmode = [f['mode'] for f in frames]

# ---- tempo curve ----------------------------------------------------------
def bpm_for(mode, v):
    if mode == 'play':
        return 116 + 74 * math.log(max(v, 1)) / math.log(24)   # x1 116, x4 147, x12 172, x24 190
    if mode in ('explain', 'end'):
        return 112
    return 0.0  # pause / rewind: the band stops

fbpm = np.array([bpm_for(m, v) for m, v in zip(fmode, fspeed)])
# music gains per section: (lead, drums, bass)
GAINS = {'play': (1.0, 1.0, 1.0), 'explain': (0.0, 0.45, 0.6), 'end': (0.0, 0.35, 0.5),
         'pause': (0, 0, 0), 'rewind': (0, 0, 0)}
t = np.arange(N) / SR
idx = np.clip(np.searchsorted(ft, t) , 0, len(ft) - 1)
bpm = fbpm[idx]
# smooth tempo a little (0.12 s) so ramps glide, but keep hard stops hard
k = int(0.12 * SR)
ker = np.ones(k) / k
bpm_s = np.convolve(bpm, ker, 'same')
bpm_s[bpm == 0] = 0
beat = np.cumsum(bpm_s / 60.0 / SR)          # beat position per sample

def gain_curve(i):
    g = np.array([GAINS[m][i] for m in fmode])[idx]
    k2 = int(0.02 * SR)
    return np.convolve(g, np.ones(k2) / k2, 'same')
g_lead, g_drum, g_bass = gain_curve(0), gain_curve(1), gain_curve(2)

def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)

NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
def n2m(s):
    return 12 * (int(s[-1]) + 1) + NOTE[s[:-1]]

# ---- the tune (8 bars of eighth notes; '-' holds, '.' rests) ---------------
MELODY = [
    'G4 C5 E5 G5 A5 G5 E5 C5',
    'A4 C5 F5 A5 G5 F5 C5 A4',
    'B4 D5 G5 B5 A5 G5 F#5 F5',
    'E5 . G5 . C6 - . .',
    'E5 E5 D#5 E5 G5 E5 D5 C5',
    'A4 C5 E5 A5 G#5 A5 B5 C6',
    'A5 F5 D5 B4 G5 F5 E5 D5',
    'C5 G4 E4 G4 C5 - . .',
]
CHORDS = [['C'], ['F'], ['G'], ['C'], ['C'], ['A'], ['F', 'G'], ['C']]
CHORD_NOTES = {'C': (48, [60, 64, 67]), 'F': (41, [60, 65, 69]), 'G': (43, [59, 62, 67]),
               'A': (45, [60, 64, 69])}

mel_events = []  # (eighth index within 64, length eighths, midi)
for b, bar in enumerate(MELODY):
    toks = bar.split()
    for i, tk in enumerate(toks):
        if tk in '.-':
            continue
        ln = 1
        while i + ln < len(toks) and toks[i + ln] == '-':
            ln += 1
        mel_events.append((b * 8 + i, ln, n2m(tk)))

def time_at_beat(bp):
    j = np.searchsorted(beat, bp)
    return j if j < N else None

def local_beat_sec(j):
    b = bpm_s[min(j, N - 1)]
    return 60.0 / b if b > 0 else 0.5

out_l = np.zeros(N); out_r = np.zeros(N)
def add(sig, j, pan=0.0, gain=None):
    if j is None or j >= N:
        return
    e = min(N, j + len(sig))
    s = sig[:e - j]
    if gain is not None:
        s = s * gain[j:e]
    out_l[j:e] += s * (1 - pan) * 0.5 * 2 ** 0.5
    out_r[j:e] += s * (1 + pan) * 0.5 * 2 ** 0.5

def env_adsr(n, a=0.01, d=0.08, s=0.7, r=0.05):
    tt = np.arange(n) / SR
    L = n / SR
    e = np.where(tt < a, tt / a, np.where(tt < a + d, 1 - (1 - s) * (tt - a) / d, s))
    rel = np.clip((L - tt) / r, 0, 1)
    return e * rel

def sax(m, dur):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    f0 = mtof(m)
    scoop = -0.9 * np.exp(-tt / 0.035)                    # semitones, slides up into the note
    vib = 0.18 * np.sin(2 * np.pi * 5.6 * tt) * np.clip((tt - 0.12) / 0.15, 0, 1)
    f = f0 * 2 ** ((scoop + vib) / 12)
    ph = 2 * np.pi * np.cumsum(f) / SR
    sig = np.zeros(n)
    for h in range(1, 14):
        if f0 * h > 9000:
            break
        amp = (1 / h ** 0.85) * (1.4 if 1000 < f0 * h < 2200 else 1.0)
        sig += amp * np.sin(h * ph)
    breath = rng.standard_normal(n) * 0.05
    breath = np.convolve(breath, np.ones(6) / 6, 'same')
    sig = np.tanh(1.6 * sig / 3) + breath
    return sig * env_adsr(n, 0.015, 0.1, 0.75, 0.04) * 0.30

def bass_note(m, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    f = mtof(m)
    sig = np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) + 0.15 * np.sign(np.sin(2 * np.pi * f * tt))
    return sig * np.exp(-tt / 0.18) * env_adsr(n, 0.004, 0.05, 1, 0.02) * 0.42

def chord_stab(ms, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.zeros(n)
    for m in ms:
        f = mtof(m)
        ph = 2 * np.pi * f * tt
        sig += np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)
    return sig / len(ms) * np.exp(-tt / 0.07) * env_adsr(n, 0.003, 0.03, 1, 0.02) * 0.22

def kick():
    n = int(0.25 * SR); tt = np.arange(n) / SR
    f = 50 + 90 * np.exp(-tt / 0.03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.09) * 0.6

def snare():
    n = int(0.18 * SR); tt = np.arange(n) / SR
    nz = rng.standard_normal(n)
    nz = nz - np.convolve(nz, np.ones(4) / 4, 'same')
    return (0.6 * nz * np.exp(-tt / 0.05) + 0.4 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / 0.03)) * 0.35

def hat():
    n = int(0.05 * SR); tt = np.arange(n) / SR
    nz = rng.standard_normal(n)
    nz = nz - np.convolve(nz, np.ones(3) / 3, 'same')
    return nz * np.exp(-tt / 0.012) * 0.12

KICK, SNARE, HAT = kick(), snare(), hat()

# ---- schedule by eighth notes on the variable-tempo beat grid -------------
total_eighths = int(beat[-1] * 2) + 1
for e8 in range(total_eighths):
    j = time_at_beat(e8 / 2.0)
    if j is None:
        break
    bs = local_beat_sec(j)
    pos = e8 % 64
    bar = pos // 8
    in_bar = pos % 8
    beat_in_bar = in_bar // 2
    # drums
    if in_bar % 2 == 0:
        add(KICK if beat_in_bar in (0, 2) else SNARE, j, 0.0, g_drum)
    add(HAT, j, 0.35, g_drum)
    # oom-pah
    ch = CHORDS[bar][0] if len(CHORDS[bar]) == 1 or beat_in_bar < 2 else CHORDS[bar][1]
    root, triad = CHORD_NOTES[ch]
    if in_bar % 2 == 0:
        if beat_in_bar in (0, 2):
            add(bass_note(root + (0 if beat_in_bar == 0 else 7) - 12 * (root > 45), bs * 0.9), j, 0.0, g_bass)
        else:
            add(chord_stab(triad, bs * 0.6), j, -0.3, g_bass)
for (st, ln, m) in []:
    pass
# melody: repeat the 64-eighth loop for as long as the beat runs
loops = total_eighths // 64 + 1
for L in range(loops):
    for (st, ln, m) in mel_events:
        e8 = L * 64 + st
        j = time_at_beat(e8 / 2.0)
        if j is None:
            continue
        bs = local_beat_sec(j)
        add(sax(m, max(0.06, ln * bs / 2 * 0.92)), j, 0.05, g_lead)

# ---- sound effects --------------------------------------------------------
def sfx_scratch():
    n = int(0.42 * SR); tt = np.arange(n) / SR
    # record scratch: pitch swings up and down twice, then a brake squeal
    sw = 0.5 - 0.5 * np.cos(2 * np.pi * tt / 0.21)
    f = 180 + 900 * sw
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    nz = rng.standard_normal(n) * 0.5
    sc = (saw * 0.6 + nz * 0.4) * np.exp(-tt / 0.3)
    brake_f = 2300 - 1200 * tt / tt[-1]
    br = np.sin(2 * np.pi * np.cumsum(brake_f) / SR) * 0.25 * np.exp(-tt / 0.25)
    return (sc + br) * env_adsr(n, 0.003, 0.05, 0.9, 0.06) * 0.5

def sfx_whistle(up=True):
    n = int(0.85 * SR); tt = np.arange(n) / SR
    x = tt / tt[-1]
    f = (500 + 1300 * x) if up else (1800 - 1300 * x)
    f = f * (1 + 0.012 * np.sin(2 * np.pi * 7 * tt))
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.05 * rng.standard_normal(n)
    return sig * env_adsr(n, 0.04, 0.1, 0.9, 0.12) * 0.28

def sfx_pop():
    n = int(0.09 * SR); tt = np.arange(n) / SR
    f = 700 + 900 * np.exp(-tt / 0.015)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.03) * 0.3

def sfx_tick():
    n = int(0.03 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt / 0.004) * 0.25

def sfx_rewind(dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    chirp = 4000 * (1 - ((tt * 9) % 1)) + 300
    sig = 2 * ((np.cumsum(chirp) / SR) % 1) - 1
    return sig * 0.18 * env_adsr(n, 0.01, 0.05, 1, 0.03)

def sfx_tada():
    n = int(2.4 * SR); tt = np.arange(n) / SR
    sig = np.zeros(n)
    for i, m in enumerate([60, 64, 67, 72]):
        st = int(i * 0.07 * SR)
        s = sax(m, 2.4 - i * 0.07)
        sig[st:st + len(s)] += s * 0.8
    cym = rng.standard_normal(n)
    cym = cym - np.convolve(cym, np.ones(2) / 2, 'same')
    sig += cym * np.exp(-tt / 0.6) * 0.06
    return sig

for ev in sm['events']:
    j = int(ev['t'] * SR)
    ty = ev['type']
    if ty == 'scratch':
        add(sfx_scratch(), j, 0.0)
    elif ty == 'whistle_up':
        add(sfx_whistle(True), j, -0.1)
    elif ty == 'whistle_down':
        add(sfx_whistle(False), j, 0.1)
    elif ty == 'pop':
        add(sfx_pop(), j, 0.2)
    elif ty == 'tick':
        add(sfx_tick(), j, -0.4)
    elif ty == 'rewind':
        add(sfx_rewind(ev['dur']), j, 0.0)
    elif ty == 'tada':
        add(sfx_tada(), j, 0.0)

# ---- master ---------------------------------------------------------------
mix = np.stack([out_l, out_r], 1)[: int(DUR * SR)]
mix = mix / (np.abs(mix).max() + 1e-9) * 1.4
mix = np.tanh(mix) * 0.89
fade = int(0.8 * SR)
mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
pcm = (mix * 32767).astype(np.int16)
with wave.open('out/v0.1/audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('audio', round(len(pcm) / SR, 2), 's')
