#!/usr/bin/env python3
"""Our own rail sounds, made from noise and decaying tones (no recording: Freesound refused the cloud, 2 JAN).
Run from the film folder. Writes assets/sfx/rail.wav (60 s: the two-beat clack of a bogie over joints, with a low rumble),
assets/sfx/pulse15.wav (fifteen ticks a second), assets/sfx/rain.wav, assets/sfx/steam.wav."""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
g = np.random.default_rng(160)
out = "assets/sfx/"


def band(x, lo, hi, n=2):
    return signal.sosfilt(signal.butter(n, [lo, hi], "band", fs=SR, output="sos"), x)


def save(name, x, peak=0.5):
    x = x / np.abs(x).max() * peak
    f = int(0.02 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    wavfile.write(out + name, SR, (x * 32767).astype(np.int16))


def clack(v):
    n = int(0.22 * SR); t = np.arange(n) / SR
    body = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((92, 1.0, 26), (168, .6, 34), (410, .22, 60), (980, .08, 95)))
    hit = band(g.standard_normal(n), 300, 2600) * np.exp(-t * 90) * 0.55
    return v * (body + hit)


D = 60
x = np.zeros(D * SR)
# one joint: the two wheels of a bogie, then the two of the next coach's: ta-dak ... ta-dak
t = 0.1
while t < D - 0.8:
    for dt, v in ((0, 1.0), (0.13, 0.86), (0.40, 0.72), (0.53, 0.62)):
        k = int((t + dt + g.normal(0, 0.004)) * SR); c = clack(v * g.uniform(0.88, 1.05)); e = min(len(x), k + len(c)); x[k:e] += c[: e - k]
    t += 1.28 * g.uniform(0.93, 1.07)  # joints are never evenly spaced (Gemini heard a metronome in r02)
rum = band(g.standard_normal(len(x)), 35, 190) * (1 + 0.25 * np.sin(2 * np.pi * 0.21 * np.arange(len(x)) / SR))
air = band(g.standard_normal(len(x)), 300, 1500)
save("rail.wav", 0.5 * x / np.abs(x).max() + 0.022 * rum / np.std(rum) + 0.003 * air / np.std(air))

p = np.zeros(int(4.6 * SR)); n = int(0.045 * SR); tt = np.arange(n) / SR
tick = (np.sin(2 * np.pi * 150 * tt) + 0.35 * np.sin(2 * np.pi * 620 * tt)) * np.exp(-tt * 85)
for k in range(int(4.4 * 15)):
    i = int(k / 15 * SR); p[i:i + n] += tick * (1.0 if k % 15 == 0 else 0.7)
save("pulse15.wav", p)

r = band(g.standard_normal(10 * SR), 900, 7500) * 0.5
for _ in range(900):
    i = g.integers(0, 10 * SR - 900); u = np.arange(900) / SR; r[i:i + 900] += g.uniform(.5, 2.4) * np.sin(2 * np.pi * g.uniform(1500, 4200) * u) * np.exp(-u * 260)
save("rain.wav", r, 0.4)
save("steam.wav", band(g.standard_normal(5 * SR), 2500, 9000) * np.hanning(5 * SR) ** 0.5, 0.3)

# a train coming into a platform: the joints come slower, the motors wind down
n = 18 * SR; u = np.arange(n) / SR; s = np.zeros(n); t = 0.1; gap = 0.95
while t < 16.5:
    for dt, v in ((0, 1.0), (0.10 * gap / 0.95, 0.86), (0.31 * gap, 0.72), (0.41 * gap, 0.62)):
        k = int((t + dt + g.normal(0, 0.006)) * SR); c = clack(v * g.uniform(0.75, 1.05)); e = min(n, k + len(c)); s[k:e] += c[: e - k]
    t += gap * g.uniform(0.94, 1.06); gap *= 1.07
fr = 90 + 330 * np.exp(-u / 7); ph = 2 * np.pi * np.cumsum(fr) / SR
hum = (np.sin(ph) + 0.4 * np.sin(2 * ph + 0.4) + 0.15 * np.sin(3.01 * ph)) * np.linspace(1, 0.25, n) * (1 + 0.1 * np.sin(2 * np.pi * 3.1 * u))
rum2 = band(g.standard_normal(n), 35, 160) * np.linspace(1, 0.3, n)
save("rail_slow.wav", 0.5 * s / np.abs(s).max() + 0.018 * hum + 0.02 * rum2 / np.std(rum2))
