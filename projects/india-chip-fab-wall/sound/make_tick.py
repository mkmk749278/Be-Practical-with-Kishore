#!/usr/bin/env python3
"""The film's motif (plan §5): the scanner's wafer stage stepping die to die, a soft mechanical tick. Made here,
deterministic, so it is ours: a short damped click (a stage's linear-motor step) with a low body, low-passed so
1–4 kHz stays the voice's (PLAYBOOK §12). Writes assets/sfx/tick.wav and tick_falter.wav (the bridge: the step
starts, sags in pitch and stops short, like a tool losing its voltage).

  python3 sound/make_tick.py    (run from projects/india-chip-fab-wall)
"""
import wave
from pathlib import Path

import numpy as np
from scipy import signal

SR = 48000
rng = np.random.default_rng(193)


def tick(pitch=1.0, dur=0.22, sag=0.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 420 * pitch * (1 - sag * t / dur)                      # the body: a damped low tone (falls when it sags)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.035)
    click = rng.standard_normal(n) * np.exp(-t / 0.004)         # the contact: a very short noise burst
    click = signal.sosfilt(signal.butter(2, [900, 2600], btype="band", fs=SR, output="sos"), click)
    x = 0.8 * body + 0.35 * click
    x = signal.sosfilt(signal.butter(4, 1600, btype="low", fs=SR, output="sos"), x)
    x *= np.minimum(1, np.arange(n) / (0.0015 * SR))            # no click at the very start
    return x / np.max(np.abs(x)) * 0.5


def write(path, x):
    st = np.stack([x, x * 0.97], 1)
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype("<i2").tobytes())


out = Path("assets/sfx")
write(out / "tick.wav", tick())
# the falter: two quick steps, the second sagging and cut short
a, b = tick(1.0, 0.18), tick(0.92, 0.30, sag=0.45)
gap = np.zeros(int(0.11 * SR))
write(out / "tick_falter.wav", np.concatenate([a, gap, b * 0.8]))
print("tick.wav, tick_falter.wav")
