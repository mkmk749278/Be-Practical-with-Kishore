#!/usr/bin/env python3
"""Measured checks on a rendered cut (review-cut step 1; PLAYBOOK §13.1), about a minute for a six-minute film.
python3 scripts/cut_check.py <cut.mp4>
Flash frames (darker or brighter than both neighbours), short shots, frozen holds, repeated frames, loudness, lengths."""
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
f = sys.argv[1]
W, H = 160, 90


def run(*c):
    return subprocess.run(c, capture_output=True, text=True).stderr


def frames():
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    out, prev = [], None
    while True:
        b = p.stdout.read(W * H)
        if len(b) < W * H:
            break
        a = np.frombuffer(b, np.uint8).astype(np.int16)
        out.append((a.mean(), 0 if prev is None else np.abs(a - prev).mean()))
        prev = a
    return np.array(out)


with ThreadPoolExecutor(3) as ex:
    fr = ex.submit(frames)
    lo = ex.submit(run, "ffmpeg", "-hide_banner", "-nostats", "-i", f, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-")
    fz = ex.submit(run, "ffmpeg", "-hide_banner", "-nostats", "-i", f, "-an", "-vf", "scale=854:480,freezedetect=n=0.002:d=1.5", "-f", "null", "-")
x, loud, freeze = fr.result(), lo.result(), fz.result()
fps = 60
mm = lambda i: f"{int(i / fps // 60)}:{i / fps % 60:05.2f}"
m, d = x[:, 0], x[:, 1]
print(f"{len(x)} frames, {len(x) / fps:.2f} s")
for w in (1, 2, 3):
    for i in range(1, len(m) - w):
        a, c, b = m[i - 1], m[i:i + w], m[i + w]
        if c.max() < 0.45 * min(a, b) or c.min() > 2.2 * max(a, b) + 6:
            print(f"FLASH {w} frame(s) at {mm(i)}")
cuts = [i for i in range(1, len(d)) if d[i] > 12 and d[i] > 4 * np.median(d[max(0, i - 15):i + 16])]
print("hard cuts:", len(cuts))
for a, b in zip(cuts, cuts[1:]):
    if b - a < 25:
        print(f"SHORT {b - a} frames at {mm(a)}")
rep = d < 1e-9
run_ = 0
for i, r in enumerate(list(rep) + [False]):
    if r:
        run_ += 1
    else:
        if run_ >= 12:
            print(f"STILL {run_} identical frames at {mm(i - run_)}")
        run_ = 0
# judder: every other frame repeated while the picture moves
for i in range(0, len(d) - 60, 60):
    s = d[i:i + 60]
    if 0.2 < (s < 0.15 * max(s.mean(), 1e-6)).mean() < 0.8 and s.mean() > 0.4:
        print(f"JUDDER? {mm(i)} ({(s < 0.15 * s.mean()).mean():.0%} of frames near-repeated)")
for l in re.findall(r"freeze_(?:start|duration): [\d.]+", freeze):
    print("FREEZE", l)
I, P = re.findall(r"I:\s+(-?[\d.]+) LUFS", loud), re.findall(r"Peak:\s+(-?[\d.]+)", loud)
print(f"loudness {I[-1]} LUFS, peak {P[-1]} dBFS" if I and P else "NO SOUND in this file")
