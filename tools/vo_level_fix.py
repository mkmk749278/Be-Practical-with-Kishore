#!/usr/bin/env python3
"""Give an enhanced take the raw take's own level back at a named spot (no word is replaced; only the volume moves).

  python3 tools/vo_level_fix.py RAW ENH OUT.wav T0-T1 [T0-T1 ...]      seconds in the take
Inside each span the 20 ms level of ENH is raised to RAW's (up to 14 dB), with a smooth curve. Why: Resemble Enhance dropped
"the first new jet" by 10 dB for 0.2 s (tejas-radar, 22 DEC 2026; found by scripts/vo_ab_check.py).
"""
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from vo_ab_check import SR, load  # noqa: E402

raw, enh = load(sys.argv[1]), load(sys.argv[2])
H = int(.02 * SR)
gain = np.zeros(len(enh))
for span in sys.argv[4:]:
    t0, t1 = map(float, span.split("-"))
    i0, k = int(t0 * SR), int((t1 - t0) / .02)
    def lev(x):
        return np.array([20 * np.log10(np.sqrt((x[i0 + j * H:i0 + (j + 1) * H] ** 2).mean()) + 1e-6) for j in range(k)])
    g = np.clip(lev(raw) - lev(enh), 0, 14)
    g = np.convolve(np.r_[g[0], g, g[-1]], [.25, .5, .25], "valid")
    g[0] = g[-1] = 0
    gain[i0:i0 + k * H] = np.interp(np.arange(k * H), (np.arange(k) + .5) * H, g)
    print(span, "dB:", g.round(1).tolist())
y = (enh * 10 ** (gain / 20)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", sys.argv[3]], input=y.tobytes(), check=True)
