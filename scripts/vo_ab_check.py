#!/usr/bin/env python3
"""A/B check of an enhanced take against the raw one (PLAYBOOK §7): offset, loudness, bands, and every spot that changed.

Usage: python3 scripts/vo_ab_check.py RAW ENH [sentences.json]
"""
import json
import subprocess
import sys

import numpy as np

SR, N = 44100, 4410     # 100 ms


def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(float)


def main():
    a, b = load(sys.argv[1]), load(sys.argv[2])
    S = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else []

    def env(x):
        return np.sqrt(np.convolve(x * x, np.ones(44) / 44, "same"))[::44]

    ea, eb = env(a), env(b)
    n = min(len(ea), len(eb))
    for t0 in (0, n // 2, n - 60000):       # offset at start, middle, end: any drift shows
        x, y = ea[t0:t0 + 60000], eb[t0:t0 + 60000]
        m = min(len(x), len(y))
        x, y = x[:m] - x[:m].mean(), y[:m] - y[:m].mean()
        c = {k: float((x[200:-200] * y[200 + k:m - 200 + k]).sum()) for k in range(-150, 151)}
        k = max(c, key=c.get)
        print(f"offset near {t0 * 44 / SR:5.0f} s: {k * 44 / SR * 1000:+.0f} ms, match {c[k] / np.sqrt((x**2).sum() * (y**2).sum()):.3f}")
    print(f"length {len(a) / SR:.2f} -> {len(b) / SR:.2f} s")
    k = round(k * 44)
    b = b[k:] if k > 0 else np.r_[np.zeros(-k), b]
    m = min(len(a), len(b)) // N
    w = np.hanning(N)
    fa, fb = (np.abs(np.fft.rfft(x[:m * N].reshape(m, N) * w, axis=1)) ** 2 for x in (a, b))
    f = np.fft.rfftfreq(N, 1 / SR)

    def db(F, lo, hi):
        return 10 * np.log10(F[:, (f >= lo) & (f < hi)].sum(1) + 1e-9)

    full_a, full_b = db(fa, 60, 20000), db(fb, 60, 20000)
    voiced = full_a > np.percentile(full_a, 30)
    gain = float(np.median((full_b - full_a)[voiced]))
    print(f"median level change {gain:+.1f} dB; band balance against it:")
    for lo, hi in ((60, 250), (250, 2000), (2000, 6000), (6000, 10000), (10000, 16000), (16000, 20000)):
        d = float(np.median((db(fb, lo, hi) - db(fa, lo, hi))[voiced])) - gain
        print(f"  {lo:5}-{hi:5} Hz {d:+.1f} dB")
    quiet = full_a < np.percentile(full_a, 6)
    print(f"noise in the pauses under the voice: raw {np.median(full_a[voiced]) - np.median(full_a[quiet]):.0f} dB, enhanced {np.median(full_b[voiced]) - np.median(full_b[quiet]):.0f} dB")

    def where(i):
        t = i * 0.1
        return next((s["en"][:60] for s in S if s["start"] - .1 <= t <= s["end"] + .1), "(pause)")

    for name, lo, hi in (("whole voice", 60, 20000), ("s, f, th sounds (5-12 kHz)", 5000, 12000)):
        A, B = db(fa, lo, hi), db(fb, lo, hi)
        d = B - A
        loud = A > np.percentile(A, 60)
        d = d - np.median(d[loud])
        bad = [i for i in np.where((np.abs(d) > 8) & (loud | (B > np.percentile(B, 60))))[0]]
        print(f"{name}: {len(bad)} windows of 0.1 s over 8 dB")
        for i in sorted(bad, key=lambda i: -abs(d[i]))[:10]:
            print(f"   {int(i // 600)}:{i % 600 / 10:04.1f} {d[i]:+.0f} dB  {where(i)}")


if __name__ == "__main__":
    main()
