"""Original music and sound design for the hero film.

128 BPM, 16 bars = 30 s, loops seamlessly. The music is synthesised here from
scratch; the few recorded one-shots in sfx/ are Remotion's stock effects
(https://remotion.media). All cues are in beats and mirror src/Showreel.tsx.

    python soundtrack.py out/soundtrack.wav
"""

import os
import sys

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, resample_poly, sosfilt

SR = 48000
BPM = 128
BEAT = 60 / BPM
BEATS = 64
LEN = BEATS * BEAT
TAIL = 4.0
N = int((LEN + TAIL) * SR)
rng = np.random.default_rng(7)


def t_(d):
    return np.arange(int(d * SR)) / SR


def filt(x, kind, freq, order=2):
    return sosfilt(butter(order, freq, kind, fs=SR, output="sos"), x, axis=0)


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def saw(f, t, phase=0.0):
    return 2 * ((f * t + phase) % 1) - 1


class Bus:
    def __init__(self):
        self.x = np.zeros((N, 2))

    def add(self, sig, at, gain=1.0, pan=0.0):
        """Mono or stereo signal, equal-power pan (-1..1)."""
        if sig.ndim == 1:
            a = (pan + 1) * np.pi / 4
            sig = np.stack([sig * np.cos(a), sig * np.sin(a)], 1) * 1.414
        i = int(round(at * SR))
        n = min(len(sig), N - i)
        if n > 0:
            self.x[i : i + n] += sig[:n] * gain


def reverb(x, seconds=1.8, bright=6000):
    t = t_(seconds)
    ir = rng.standard_normal((len(t), 2)) * np.exp(-t * 6.9 / seconds)[:, None]
    ir = filt(filt(ir, "low", bright), "high", 250)
    ir /= np.sqrt((ir**2).sum(0))
    return np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in (0, 1)], 1)


def pingpong(x, time, feedback=0.42, taps=6):
    out = np.zeros_like(x)
    d = int(time * SR)
    mono = x.mean(1)
    for k in range(1, taps + 1):
        out[d * k :, k % 2] += mono[: len(x) - d * k] * feedback**k
    return out


# ---------------------------------------------------------------- instruments
def pluck(f, d=0.42, cutoff=1.0):
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (5 + 5.5 * k / cutoff)) for k in range(1, 12))
    return x * np.minimum(1, t / 0.002) * np.minimum(1, (d - t) / 0.02)


def bell(f, d=1.6):
    t = t_(d)
    mod = np.sin(2 * np.pi * f * 3.01 * t) * 1.6 * np.exp(-t * 7)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 3.2) * np.minimum(1, t / 0.003)


def pad(notes, d):
    t = t_(d + 0.6)
    env = np.minimum(1, t / 0.25) * np.clip((d + 0.6 - t) / 0.6, 0, 1)
    out = np.zeros((len(t), 2))
    for n in notes:
        for det, c in ((-0.09, 0), (0.07, 1), (0.02, 0), (-0.03, 1)):
            out[:, c] += saw(midi(n + det), t, rng.random())
    return filt(out, "low", 1500) * env[:, None] / len(notes)


def bass(f, d):
    t = t_(d)
    x = np.sin(2 * np.pi * f * t) + 0.35 * filt(saw(f, t), "low", 500)
    return np.tanh(x * 1.3) * np.minimum(1, t / 0.006) * np.minimum(1, (d - t) / 0.03)


def kick():
    t = t_(0.34)
    x = np.sin(2 * np.pi * (46 * t + 118 / 32 * (1 - np.exp(-t * 32)))) * np.exp(-t * 9.5)
    return np.tanh(1.6 * x) + 0.18 * rng.standard_normal(len(t)) * np.exp(-t * 420)


def clap():
    t = t_(0.24)
    env = sum(np.where(t >= o, np.exp(-(t - o) * 130), 0) for o in (0, 0.011, 0.022)) * 0.5
    env += np.where(t >= 0.03, np.exp(-(t - 0.03) * 21), 0)
    return filt(rng.standard_normal(len(t)), "band", [900, 5200]) * env


def hat(d=0.05):
    t = t_(d * 3)
    return filt(rng.standard_normal(len(t)), "high", 7800) * np.exp(-t / d * 1.8)


def stab(notes, d, cutoff=2600):
    """Wide detuned saw chord with a fast filter close."""
    t = t_(d + 0.12)
    x = np.zeros((len(t), 2))
    for n in notes:
        for k, det in enumerate((-0.14, -0.08, -0.03, 0.03, 0.08, 0.14)):
            x[:, k % 2] += saw(midi(n + det), t, rng.random())
    bright = filt(x, "low", cutoff * 2)
    dark = filt(x, "low", cutoff * 0.35)
    e = np.exp(-t * 9)[:, None]
    amp = np.minimum(1, t / 0.003) * np.clip((d + 0.12 - t) / 0.12, 0, 1)
    return (bright * e + dark * (1 - e)) * amp[:, None] / len(notes)


def reese(f, d):
    t = t_(d)
    x = saw(f * 0.994, t) + saw(f * 1.006, t, 0.3)
    x = filt(x, "low", 420) + 0.9 * np.sin(2 * np.pi * f * t)
    return np.tanh(x * 1.5) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.02)


# ----------------------------------------------------------------------- music
CHORDS = [  # Fm  Db  Ab  Eb, one bar each
    (41, [53, 56, 60, 63]),
    (37, [53, 56, 61, 65]),
    (44, [51, 56, 60, 63]),
    (39, [51, 55, 58, 63]),
]
arp, pads, low, drums, lead, fx = Bus(), Bus(), Bus(), Bus(), Bus(), Bus()
kicks = []
K, C, HATS = kick(), clap(), [hat(0.035) for _ in range(6)]
OPEN = hat(0.11)


def b_(bus, sig, beat, gain=1.0, pan=0.0):
    bus.add(sig, beat * BEAT, gain, pan)


def on(beat, *spans):
    return any(a <= beat < z for a, z in spans)


FULL = [(6, 14.5), (16, 47), (52.25, 56)]  # four on the floor
HALF = [(2, 6), (56, 61.9)]
STAB = [0, 0.75, 1.5, 2.5, 3.25]

for bar in range(16):
    t0 = bar * 4
    root, notes = CHORDS[bar % 4]
    calm = bar in (0, 12, 15)
    b_(pads, pad(notes, 4 * BEAT), t0, 0.55 if calm else 0.38)

    for k in range(16):  # sixteenth-note plucks
        at = t0 + k / 4
        if on(at, (14.5, 16), (47, 48), (51.75, 52.25)) or (bar in (0, 15) and k % 2):
            continue
        n = notes[[0, 2, 1, 3, 2, 3, 1, 2][k % 8]] + 12 * (1 + (k % 8 in (3, 5)))
        g = (0.62 + 0.38 * (k % 4 == 0)) * (0.8 if calm else 1)
        b_(arp, pluck(midi(n), 0.34, 0.75 + 0.05 * bar), at, 0.26 * g, 0.55 * np.sin(k * 1.9))

    for s in STAB:
        at = t0 + s
        if on(at, *FULL):
            b_(pads, stab([n + 12 for n in notes], 0.2, 1500 + 130 * min(bar, 11)), at, 0.6)
        elif on(at, *HALF) and s in (0, 2.5):
            b_(pads, stab([n + 12 for n in notes], 0.5, 1300), at, 0.5)

    f = midi(root)
    for k in range(8):
        at = t0 + k / 2
        if on(at, *FULL):
            b_(low, reese(f * (2 if k == 7 else 1), 0.19 if k % 2 else 0.1), at, 0.62 if k % 2 else 0.36)
    if on(t0, *HALF) or bar == 1:
        b_(low, bass(f, 1.8 * BEAT), t0 if bar != 1 else 4, 0.6)
        b_(low, bass(f, 1.2 * BEAT), t0 + 2.5 if bar != 1 else 6.5, 0.5) if bar != 1 else None

for b in range(BEATS):
    if on(b, *FULL):
        b_(drums, K, b, 1.0)
        kicks.append(b * BEAT)
        if b % 2:
            b_(drums, C, b, 0.46)
        b_(drums, OPEN, b + 0.5, 0.15, 0.2)
        for q in range(4):
            b_(drums, HATS[(b * 4 + q) % 6], b + q / 4 + (0.012 if q % 2 else 0), 0.07 + 0.05 * (q == 2), -0.25)
    elif on(b, *HALF):
        if b % 4 in (0, 2) or b == 2:
            b_(drums, K, b, 1.0)
            kicks.append(b * BEAT)
        if b % 4 == 3 or b == 5:
            b_(drums, C, b, 0.4)
        b_(drums, HATS[b % 6], b + 0.5, 0.1, 0.3)
for b in (22.75, 29.5, 34.75, 35.25, 35.5):
    b_(drums, K, b, 0.8)
    b_(drums, C, b + 0.25, 0.22)
for a, z in ((14.5, 15.75), (29, 30), (46.5, 47.9), (50.5, 51.9)):  # snare rolls into the drops
    n = int((z - a) * 8)
    for k in range(n):
        b_(drums, C, a + k / 8, 0.06 + 0.3 * (k / n) ** 1.6)

HOOK = [(0, 72), (0.75, 75), (1.5, 77), (2.5, 75), (3.25, 72), (4, 77), (4.75, 80), (5.5, 79), (6.5, 75)]
for start in (16, 24, 32, 40):
    for b, n in HOOK:
        b_(lead, bell(midi(n), 1.0), start + b, 0.17, 0.25)
        b_(lead, bell(midi(n + 12), 0.6), start + b, 0.05, -0.3)
for b, n in [(0, 77), (0.25, 80), (0.5, 84), (0.75, 87), (2, 84), (3, 80), (4, 84)]:
    b_(lead, bell(midi(n), 2.0), 56 + b, 0.2, -0.2)
for b, n in enumerate((68, 72, 75, 80)):
    b_(lead, bell(midi(n), 1.8), 48 + b * 0.5, 0.2, 0.2)

duck = np.ones(N)
for at in kicks:  # side-chain so the kick breathes through everything else
    i = int(at * SR)
    e = 1 - 0.72 * np.exp(-t_(0.4) * 10)
    duck[i : i + len(e)] = np.minimum(duck[i : i + len(e)], e[: N - i])
duck = duck[:, None]


# --------------------------------------------------------------- sound effects
def load(name):
    sr, x = wavfile.read(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx", f"{name}.wav"))
    x = x.astype(np.float64) / (np.iinfo(x.dtype).max if x.dtype.kind == "i" else 1)
    g = np.gcd(sr, SR)
    x = resample_poly(x, SR // g, sr // g, axis=0)
    level = np.abs(x) if x.ndim == 1 else np.abs(x).max(1)
    x = x / level.max()
    # Drop the silence before the hit, otherwise every cue lands late.
    return x[max(0, int(np.argmax(level > 0.06 * level.max())) - 48) :]


def whoosh(d, lo=350, hi=4200, peak=0.62):
    """Noise swept through a band; loudest at `peak` of its length."""
    t = t_(d)
    u = t / d
    env = np.where(u < peak, (u / peak) ** 2.2, ((1 - u) / (1 - peak)) ** 1.6)
    out = np.zeros((len(t), 2))
    bands = np.geomspace(lo, hi, 9)
    centre = np.interp(u, [0, peak, 1], [0, 8, 3])
    for k, f in enumerate(bands):
        w = np.exp(-((centre - k) ** 2) / 2.2)
        out += filt(rng.standard_normal((len(t), 2)), "band", [f * 0.8, f * 1.25]) * w[:, None]
    pan = np.linspace(-0.5, 0.5, len(t))
    out *= np.stack([1 - np.clip(pan, 0, 1), 1 + np.clip(pan, -1, 0)], 1)
    return out / np.abs(out).max() * env[:, None]


def pop(f=520, d=0.09):
    t = t_(d)
    return np.sin(2 * np.pi * (f * t + f * 0.9 * t**2 / d)) * np.exp(-t * 38) * np.minimum(1, t / 0.002)


def thock(f=190):
    t = t_(0.11)
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 55) + 0.35 * filt(rng.standard_normal(len(t)), "band", [1500, 5000]) * np.exp(-t * 190)


def impact():
    t = t_(1.5)
    x = np.sin(2 * np.pi * (38 * t + 2.2 * (1 - np.exp(-t * 18)))) * np.exp(-t * 3.6)
    air = filt(rng.standard_normal((len(t), 2)), "band", [300, 5000]) * np.exp(-t * 5)[:, None]
    return np.tanh(1.4 * x)[:, None] + 0.16 * air


def riser(d):
    t = t_(d)
    u = (t / d)[:, None]
    n = rng.standard_normal((len(t), 2))
    return (filt(n, "band", [500, 1800]) * (1 - u) + filt(n, "band", [2500, 9000]) * u) * u**2.4


def zap(d=0.16, hi=2400, lo=140):
    t = t_(d)
    f = lo + (hi - lo) * np.exp(-t * 34)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 20)


def slam(f=70):
    """A card hitting the table."""
    t = t_(0.32)
    x = np.sin(2 * np.pi * (f * t + 3.2 * (1 - np.exp(-t * 40)))) * np.exp(-t * 15)
    paper = filt(rng.standard_normal(len(t)), "band", [900, 6500]) * np.exp(-t * 60)
    return np.tanh(1.5 * x) + 0.55 * paper


CLICK, SWITCH, PAGE, SHUTTER, WHIP = map(load, ("mouse-click", "switch", "page-turn", "shutter-modern", "whip"))


def sweep(land, d, g, lo=350, hi=4200):
    """Whoosh that peaks when the move lands (beats), length in seconds."""
    fx.add(whoosh(d, lo, hi), land * BEAT - d * 0.62, g * 1.2)


# PORTFOLIO: one tick per letter, then the rows slam in
for k in range(9):
    b_(fx, zap(0.1, 1500 + 130 * k, 220), 0.12 + k * 0.17, 0.34, -0.6 + 0.15 * k)
    b_(fx, SWITCH, 0.2 + k * 0.17, 0.28, -0.6 + 0.15 * k)
    b_(fx, pop(1100 + 50 * k, 0.03), 62.1 + k * 0.12, 0.16, -0.6 + 0.15 * k)
sweep(2.2, 0.6, 0.34)
# portrait blocks: sparse at first, dense at the end
for k in range(46):
    u = (k / 45) ** 0.75
    b_(fx, thock(240 + 420 * rng.random()), 3 + 2.7 * u, 0.12 + 0.12 * u, rng.uniform(-0.8, 0.8))
sweep(5.4, 1.3, 0.24, 900, 8000)
sweep(6.6, 0.6, 0.3)
for at in (6.5, 7):
    b_(fx, WHIP, at, 0.3, -0.4)
for at in (7.5, 7.75):
    b_(fx, pop(620), at, 0.42, -0.5)
for k, at in enumerate((8, 9, 10)):  # marker strokes
    sweep(at + 0.35, 0.34, 0.26, 1400, 7000)
    b_(fx, zap(0.12, 900 + 200 * k, 300), at + 0.45, 0.22, 0.5)
for k in range(8):  # cards fan open
    b_(fx, PAGE, 12 + k * 0.09, 0.42, -0.7 + 0.2 * k)
sweep(15.5, 0.9, 0.42)
for k in range(4):  # phones rise
    sweep(16.3 + k * 0.22, 0.42, 0.13)
sweep(20.3, 0.7, 0.32)
for k in range(5):  # screen comes apart
    b_(fx, pop(420 * 1.122 ** (2 * k), 0.12), 20.55 + k * 0.12, 0.4, 0.4)
for k in range(3):
    b_(fx, pop(620 + 70 * k), 21 + k * 0.5, 0.36, -0.5)
sweep(23.2, 0.45, 0.24)
for k in range(12):  # posters hit the pile
    b_(fx, slam(66 + 3 * (k % 4)), 23.7 + k * 0.48 + 0.58, 0.56, 0.35)
    sweep(23.7 + k * 0.48 + 0.5, 0.26, 0.14)
sweep(30.8, 0.9, 0.42)
for k in range(14):
    b_(fx, thock(180 + 26 * k), 30.7 + k * 0.07, 0.22, -0.7 + 0.1 * k)
sweep(35.9, 0.6, 0.42)
for k, at in enumerate((38.6, 40.6, 42.6, 43.6, 44.6, 45.6)):
    b_(fx, WHIP, at + 0.25, 0.42, 0.2)
    b_(fx, SHUTTER, at + 0.55, 0.5, 0.1)
sweep(47.8, 0.7, 0.42)
sweep(51.6, 1.1, 0.46, 250, 7500)
for k in range(7):
    b_(fx, pop(380 * 1.122**k, 0.1), 52.35 + k * 0.1, 0.4, -0.6 + 0.2 * k)
sweep(55.9, 0.6, 0.42)
for k in range(6):
    b_(fx, thock(200 + 40 * k), 55.9 + k * 0.07, 0.3, -0.6 + 0.24 * k)
b_(fx, pop(520), 58, 0.42)
sweep(59.4, 0.5, 0.16)
b_(fx, CLICK, 59.94, 0.8, 0.15)
sweep(62.1, 0.7, 0.3)

for at, g in ((2, 0.6), (6, 0.7), (12, 0.42), (16, 0.75), (30, 0.62), (36, 0.42), (48, 0.62), (52.3, 0.72), (56, 0.78)):
    b_(fx, impact(), at, g)
for a, z, g in ((0.3, 2, 0.2), (3.6, 6, 0.26), (13.4, 15.85, 0.32), (28, 30, 0.2), (45.5, 47.9, 0.24), (49.4, 52.1, 0.34)):
    b_(fx, riser((z - a) * BEAT), a, g)

# ------------------------------------------------------------------------- mix
arp_wet = arp.x + 0.55 * pingpong(arp.x, 0.75 * BEAT)
music = (
    1.05 * arp_wet * (0.4 + 0.6 * duck)
    + 1.45 * filt(pads.x, "high", 170) * duck
    + 0.27 * low.x * (0.2 + 0.8 * duck)
    + 0.66 * drums.x
    + 1.7 * lead.x
)
# Quiet before each drop, loud after it.
beat_axis = np.arange(N) / SR / BEAT
level = np.interp(
    beat_axis,
    [0, 2, 2.05, 5.8, 6, 14.4, 15.9, 16, 47, 47.9, 48, 52, 52.3, 55.9, 56, 61.5, 64],
    [0.42, 0.42, 0.62, 0.62, 0.86, 0.86, 0.4, 1, 1, 0.5, 0.55, 0.42, 1.05, 1.05, 0.85, 0.6, 0.42],
)
music *= level[:, None]
send = 0.35 * arp_wet + 0.22 * pads.x + 0.75 * lead.x + 0.05 * drums.x + 0.22 * fx.x
# Music dips a little under every effect, so the effects stay readable.
follow = filt(np.abs(filt(fx.x, "high", 250)).max(1), "low", 14)
dip = 1 - 0.34 * np.clip(follow / 0.10, 0, 1)
mix = music * 0.74 * dip[:, None] + fx.x + 0.28 * reverb(send)

loop = mix[: int(LEN * SR)].copy()
loop[: int(TAIL * SR)] += mix[int(LEN * SR) :]  # wrap the tail for a clean loop
loop = filt(np.concatenate([loop[-SR:], loop]), "high", 28)[SR:]
loop = np.tanh(loop / np.abs(loop).max() * 1.7)
loop *= 0.8 / np.abs(loop).max()
out = sys.argv[1] if len(sys.argv) > 1 else "out/soundtrack.wav"
wavfile.write(out, SR, (loop * 32767).astype(np.int16))
print(out, loop.shape, "seam", float(np.abs(loop[0] - loop[-1]).max()))
