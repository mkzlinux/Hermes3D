"""Synthesise the sound effects and music bed (numpy/scipy only, no samples)."""
import json
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.ndimage import gaussian_filter1d
from scipy.signal import butter, fftconvolve, sosfilt

ROOT = Path(__file__).resolve().parent.parent
SR, TOTAL = 48000, 60
rng = np.random.default_rng(1)
T = json.loads((ROOT / "src/timeline.json").read_text())


def secs(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def band(x, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
def low(x, f): return sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)
def norm(x): return x / (np.abs(x).max() + 1e-9)
def tone(f, d): return np.sin(2 * np.pi * f * secs(d))


def fade(x, attack, release):
    env = np.ones(len(x))
    a, r = int(attack * SR), int(release * SR)
    if a: env[:a] = np.linspace(0, 1, a) ** 2
    if r: env[-r:] *= np.linspace(1, 0, r) ** 2
    return x * env


def mix_in(track, at, x, gain, pan=0.0):
    i = int(at * SR)
    x = x[: max(0, track.shape[0] - i)]
    track[i:i + len(x), 0] += x * gain * np.sqrt(1 - pan)
    track[i:i + len(x), 1] += x * gain * np.sqrt(1 + pan)


def sweep(f0, f1, d):
    return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (secs(d) / d)) / SR)


def whoosh(d, lo=300, hi=3000):
    n, t = noise(d), secs(d) / d
    return norm((band(n, lo, lo * 3) * (1 - t) + band(n, hi / 3, hi) * t) * np.sin(np.pi * t) ** 2)


def pop(f=420): return sweep(f, f * 2.1, .14) * np.exp(-secs(.14) * 32)
def bubble(f): return sweep(f, f * 1.7, .11) * np.exp(-secs(.11) * 28)
def step(): return norm(low(noise(.16), 260) * np.exp(-secs(.16) * 30))
def rumble(d): return norm(low(noise(d), 110) * (1 + .5 * tone(9, d)))


def bell(f, d=1.6):
    t = secs(d)
    partials = [(1, 1, 3), (2.76, .4, 6), (5.4, .2, 10)]
    return norm(sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for m, a, k in partials))


def pluck(f, d=1.4):
    t = secs(d)
    return (tone(f, d) + .35 * tone(2 * f, d) * np.exp(-t * 6) + .12 * tone(3 * f, d) * np.exp(-t * 12)) * np.exp(-t * 3.6)


def splash(d=1.0):
    t = secs(d)
    return norm(band(noise(d), 500, 6000) * np.exp(-t * 5) + .6 * low(noise(d), 300) * np.exp(-t * 7))


def boom(d=2.4):
    t = secs(d)
    return norm(sweep(95, 34, d) * np.exp(-t * 2.2) + .3 * low(noise(d), 700) * np.exp(-t * 8))


def chirp():
    out = np.zeros(int(.42 * SR))
    for k in range(3):
        note = fade(sweep(rng.uniform(2600, 3200), rng.uniform(3900, 4600), .07), .01, .03)
        i = int(k * .12 * SR)
        out[i:i + len(note)] += note
    return out


def reverb(x, d=1.8, wet=.25):
    out = x.copy()
    for ch in range(2):
        ir = band(noise(d), 200, 6000) * np.exp(-secs(d) * 3.4)
        ir /= np.sqrt((ir ** 2).sum())
        out[:, ch] += wet * fftconvolve(x[:, ch], ir)[: len(x)]
    return out


fx = np.zeros((TOTAL * SR, 2))
water = np.zeros_like(fx)
music = np.zeros_like(fx)


def hit(at, x, gain, pan=0.0): mix_in(fx, at, x, gain, pan)


def sea(a, b, gain):
    d = b - a
    mix_in(water, a, fade(norm(band(noise(d), 150, 1500)) * (.55 + .45 * tone(.23, d)), 1, .8), gain)


# Darkness: deep drone, water, title and voice ripple
hit(0, fade(norm(low(noise(14.7), 90)), 1.5, .5), .16)
hit(0, fade(sum(tone(f, 14.7) for f in (55, 82.4, 55.4)) / 3, 2, .4), .13)
sea(0, 14.8, .10)
hit(.35, whoosh(.7), .16)
hit(4.1, bell(330, 2.4), .16)
hit(6.7, fade(band(noise(1.5), 1800, 5200) * tone(5, 1.5) ** 2, .05, .1), .07)
for at, f in ((9.0, 300), (10.5, 240), (11.95, 420), (12.95, 480)): hit(at, pop(f), .28)

# Let there be light
hit(13.75, fade(whoosh(2, 400, 9000)[:SR], .5, .02), .30)
hit(14.75, boom(), .62)
for k, f in enumerate((523, 659, 784, 1047, 1319, 1568)): hit(14.8 + k * .06, bell(f, 2.4), .13, (k - 2.5) / 4)
hit(15.9, whoosh(.8), .20)
hit(16.35, pop(), .25, -.4)
hit(16.6, pop(300), .25, .4)

# The waters split
sea(17.3, 26.6, .13)
hit(17.3, whoosh(1.1, 200, 2500), .34)
hit(18.15, pop(), .22)
hit(18.75, splash(1.6), .36)
hit(18.75, whoosh(1.3), .28)
for k in range(9): hit(19.7 + k * .1, bubble(rng.uniform(600, 1300)), .16, rng.uniform(-.7, .7))
hit(20.2, pop(520), .22)
hit(20.45, pop(320), .22)

# Land and plants
hit(22.25, pop(), .22)
hit(23.05, fade(rumble(1.5), .15, .5), .42)
hit(23.2, splash(1.2), .22)
for k in range(13): hit(24.6 + k * .1, pop(330 * 2 ** ((0, 2, 4, 7, 9, 12)[k % 6] / 12)), .21, rng.uniform(-.6, .6))

# Forming / filling chart
hit(26.4, whoosh(.7), .26)
for k in range(3): hit(26.9 + k * .22, pop(400 + 60 * k), .22, (1 - k) * .5)
for k in range(3): hit(28.8 + k * .2, pop(260), .20, (k - 1) * .5)
hit(30.35, whoosh(.7), .28)

# Sun, moon, stars
hit(31.1, pop(), .22)
hit(32.0, bell(392, 2), .28, -.5)
hit(32.65, bell(294, 2), .24, .4)
for k in range(12): hit(33.2 + k * .08, bell(1200 * 2 ** ((0, 2, 4, 7, 9)[k % 5] / 12), .9), .085, rng.uniform(0, .9))

# Sea creatures and birds
hit(35.0, splash(1.3), .34)
sea(35.1, 40.2, .13)
hit(35.9, pop(), .22)
for k in range(24): hit(36.7 + k * .11, bubble(rng.uniform(450, 1200)), .15, rng.uniform(-.8, .8))
whale = np.sin(2 * np.pi * np.cumsum(170 + 70 * tone(.55, 1.7) + 5 * tone(5, 1.7)) / SR)
hit(37.0, fade(whale, .4, .6), .10)
for k in range(6): hit(38 + k * .27, chirp(), .10, -.8 + k * .3)

# Land animals, then people
hit(39.6, whoosh(.8), .26)
hit(40.5, pop(), .22)
for k, d in enumerate((0, .22, .44, .62, .76)): hit(41.4 + d, pop(260 + 70 * k), .26, (-.6, .6, .4, -.3, .2)[k])
for k in range(6): hit(41.5 + k * .19, step(), .36, (-.5, .5)[k % 2])
hit(44.5, pop(440), .30, -.1)
hit(45.0, pop(554), .30, .1)
for k, f in enumerate((523, 659, 784, 1047)): hit(45.9 + k * .09, bell(f, 2), .11, (k - 1.5) / 3)

# Pattern
hit(47.6, whoosh(.7), .26)
for k, at in enumerate((49.45, 50.65, 51.8)):
    hit(at, whoosh(.35), .20, (k - 1) * .5)
    hit(at + .28, bell((523, 659, 784)[k], 1.6), .24, (k - 1) * .5)

# Very good
hit(52.95, whoosh(.9, 300, 5000), .28)
sea(53, 60, .06)
for k in range(5): hit(53.9 + k * .5, chirp(), .06, -.6 + k * .3)
for at in (54.6, 55.75, 56.5): hit(at, splash(.6), .11)
hit(56.5, boom(1.8), .30)
for k, f in enumerate((523, 659, 784, 1047, 1319)): hit(56.5 + k * .05, bell(f, 3), .16, (k - 2) / 3)

# Music: silent in the dark, then a gentle kalimba that thickens as the world fills
BEAT, MUSIC_START, MUSIC_END = .5, 15.25, 57.0
CHORDS = [(262, 330, 392, 523), (220, 262, 330, 440), (175, 220, 262, 349), (196, 247, 294, 392)]
for bar in range(21):
    at, chord = MUSIC_START + bar * 4 * BEAT, CHORDS[bar % 4]
    if at >= MUSIC_END: break
    pad = sum(tone(f / 2, 2.6) + .5 * tone(f / 2 * 1.004, 2.6) for f in chord[:3])
    mix_in(music, at, fade(pad / 4.5, .6, .8), .20)
    pattern = (0, 2, 1, 3, 2, 1, 3, 2) if bar > 7 else (0, None, 2, None, 1, None, 3, None)
    for k, n in enumerate(pattern):
        when = at + k * BEAT / 2
        if n is not None and when < MUSIC_END: mix_in(music, when, pluck(chord[n] * 2), .17, (-.3, .3)[k % 2])
for f in (131, 262, 330, 392, 523): mix_in(music, 57.25, fade(pluck(f, 2.6), .005, .8), .16)

# Lower the music and sea while the narrator speaks
voice, voice_sr = sf.read(ROOT / "public/audio/voice.wav")
talk = np.zeros(TOTAL * SR)
for s in T.values(): talk[int((s["start"] - .1) * SR): int((s["end"] + .15) * SR)] = 1
duck = (1 - .5 * gaussian_filter1d(talk, .09 * SR, truncate=3))[:, None]
ending = np.ones((TOTAL * SR, 1))
ending[-SR:, 0] = np.linspace(1, 0, SR)
effects = (reverb(fx) * (1 - .6 * (1 - duck)) + water * duck) * ending
effects *= .85 / max(.85, np.abs(effects).max())
bed = reverb(music, 2, .3) * duck * .55 * ending
sf.write(ROOT / "public/audio/effects.wav", effects, SR, subtype="PCM_16")
sf.write(ROOT / "public/audio/music.wav", bed, SR, subtype="PCM_16")


def level(x): return 20 * np.log10(np.sqrt((x[talk > .5] ** 2).mean()) + 1e-9)


speech = np.interp(np.arange(TOTAL * SR) / SR, np.arange(len(voice)) / voice_sr, voice)
print(f"during speech: voice {level(speech):.1f} dB, effects {level(effects.mean(1)):.1f} dB, music {level(bed.mean(1)):.1f} dB")
