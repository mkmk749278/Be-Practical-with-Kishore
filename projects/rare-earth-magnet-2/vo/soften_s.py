"""Soften the two "s" sounds the enhance left sharp (vo_ab_check: +8 and +9 dB over the raw take): 5-12 kHz down 6 dB for about 0.15 s."""
import sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
src, dst = sys.argv[1:3]
x, r = sf.read(src)
hi = sosfiltfilt(butter(4, [5000, 12000], "band", fs=r, output="sos"), x)
g = np.zeros(len(x))
for t in map(float, sys.argv[3:]):
    a, b = int((t - .25) * r), int((t + .25) * r)
    e = np.convolve(hi[a:b] ** 2, np.ones(int(.05 * r)) / int(.05 * r), "same")
    c = a + int(e.argmax())
    n = int(.09 * r)
    g[c - n:c + n] = np.maximum(g[c - n:c + n], np.minimum(1, 1.6 * np.hanning(2 * n)))
    print(f"{t} -> centre {c / r:.2f} s, band {10 * np.log10(e.max()):.1f} dB")
sf.write(dst, x - hi * g * (1 - 10 ** (-6 / 20)), r, subtype="PCM_24")
