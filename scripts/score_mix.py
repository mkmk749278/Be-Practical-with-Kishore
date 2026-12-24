#!/usr/bin/env python3
"""Score, SFX and voice for a film, mixed and mastered (PLAYBOOK §12).

  .venv/bin/python scripts/score_mix.py films/<slug> [--out films/<slug>/assets/mix]

Reads films/<slug>/vo/timing.json (sentence/word anchors), sound/score.json (music slots, room tones),
sound/sfx.json (cues) and assets/music/** (tracks by title, see sound/music_manifest.csv), and the voice
assets/vo/vo_full.wav. Writes to OUT: bed.wav, sfx.wav, voice.wav (48 kHz stereo stems) and mix.wav, the master:
stereo made explicitly, music ducked under the voice (−11 dB under speech, back up in pauses with 0.5 s ramps),
one static gain to −14 LUFS, a −1 dBTP limiter, measured twice (PLAYBOOK §12). Prints the measurements.

Anchors: a number (film seconds), 'end', 's:<id>' (sentence start), 'e:<id>' (sentence end), 'w:<id>:<word>' (start
of that word in that sentence), each optionally '+N' or '-N' seconds.
SFX are synthesized here (deterministic, seeded): no third-party library is licensed yet.
"""
import argparse
import csv
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000


def decode(path: Path) -> np.ndarray:
    """Any audio file → float32 stereo at SR, shape (n, 2)."""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()


def ffilter(x: np.ndarray, af: str) -> np.ndarray:
    """Run a stereo float32 buffer through an ffmpeg audio filter chain (EQ, compressor), same length back."""
    x = np.ascontiguousarray(x, dtype=np.float32)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", af,
                          "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], input=x.tobytes(), check=True,
                         capture_output=True).stdout
    y = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
    return np.pad(y, ((0, max(0, len(x) - len(y))), (0, 0)))[: len(x)].copy()


def shape_cue(x: np.ndarray, c: dict) -> np.ndarray:
    """A cue's own EQ and length (27 NOV, Gemini cut audit r3: diagram cues low-passed so 1-4 kHz stays the voice's):
    "lowpass"/"highpass": Hz, "bandpass": [lo, hi] Hz, "dur": seconds kept, with a "fade_out" (s, default 0.1)."""
    st = x if x.ndim == 2 else np.stack([x, x], 1)
    if "highpass" in c:
        st = signal.sosfilt(signal.butter(4, c["highpass"], btype="high", fs=SR, output="sos"), st, axis=0)
    if "lowpass" in c:
        st = signal.sosfilt(signal.butter(4, c["lowpass"], btype="low", fs=SR, output="sos"), st, axis=0)
    if "bandpass" in c:
        st = signal.sosfilt(signal.butter(4, c["bandpass"], btype="band", fs=SR, output="sos"), st, axis=0)
    if "dur" in c:
        st = st[: int(c["dur"] * SR)].copy()
        k = min(len(st), int(c.get("fade_out", 0.1) * SR))
        st[len(st) - k:] *= (np.cos(np.linspace(0, np.pi / 2, k)) ** 2)[:, None]
    return st.astype(np.float32)


def db(x: float) -> float:
    return 10 ** (x / 20)


class Anchors:
    def __init__(self, timing: dict):
        # two timing formats: older films carry sentence "id" and word "s"; tools/word_times.py writes 0-based
        # "i" and "sent" (grid-7pm on): both read as 1-based sentence ids here, as in the word map
        # vo_lock.py (india-electronics-71-parts on) writes 0-based "id" and word "s": shift those to 1-based too
        z = 1 if min(s.get("id", 1) for s in timing["sentences"]) == 0 else 0
        self.s = {(s["id"] + z if "id" in s else s["i"] + 1): s for s in timing["sentences"]}
        self.words = [{**w, "s": w["s"] + z} if "s" in w else {**w, "s": w["sent"] + 1} for w in timing["words"]]
        self.dur = timing["duration"]

    def __call__(self, a) -> float:
        if isinstance(a, (int, float)):
            return float(a)
        m = re.match(r"^(end|[sew]:[^+\-]+?)([+\-][0-9.]+)?$", a)
        if not m:
            raise ValueError(f"bad anchor {a}")
        base, off = m.group(1), float(m.group(2) or 0)
        if base == "end":
            t = self.dur
        elif base.startswith("s:"):
            t = self.s[int(base[2:])]["start"]
        elif base.startswith("e:"):
            t = self.s[int(base[2:])]["end"]
        else:
            _, sid, word = base.split(":", 2)
            ws = [w for w in self.words if w["s"] == int(sid) and re.sub(r"\W", "", w["w"]).lower() == word.lower()]
            if not ws:
                raise ValueError(f"no word {word!r} in sentence {sid}")
            t = ws[0]["start"]
        return t + off


# ---------------------------------------------------------------- synthesized SFX (mono, then panned centre)
def _env(n: int, attack: float, decay: float) -> np.ndarray:
    t = np.arange(n) / SR
    return np.minimum(1, t / max(attack, 1e-4)) * np.exp(-t / decay)


def _band(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    sos = signal.butter(4, [lo, hi], btype="band", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def _low(x: np.ndarray, hi: float, order: int = 4) -> np.ndarray:
    return signal.sosfilt(signal.butter(order, hi, btype="low", fs=SR, output="sos"), x)


def synth(name: str, seed: int, dur: float = 0) -> np.ndarray:
    rng = np.random.default_rng(seed)
    if name == "impact_low":
        n = int(2.2 * SR)
        t = np.arange(n) / SR
        f = 70 * np.exp(-t * 1.4) + 32
        boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * _env(n, 0.004, 0.55)
        thud = _low(rng.standard_normal(n), 900) * _env(n, 0.001, 0.06)
        return boom * 0.9 + thud * 0.5
    if name == "metal_slam":
        n = int(2.0 * SR)
        t = np.arange(n) / SR
        ring = sum(np.sin(2 * np.pi * fr * t + rng.uniform(0, 6)) * a * np.exp(-t / d)
                   for fr, a, d in [(187, 0.5, 0.9), (431, 0.35, 0.6), (763, 0.25, 0.45), (1287, 0.18, 0.3), (2213, 0.1, 0.18)])
        hit = _band(rng.standard_normal(n), 300, 6000) * _env(n, 0.0005, 0.03)
        return synth("impact_low", seed + 1)[:n] * 0.7 + ring * 0.6 + hit * 0.8
    if name == "paper_tear":
        n = int(0.6 * SR)
        x = _band(rng.standard_normal(n), 1500, 9000)
        grains = (rng.random(n) < 0.004).astype(float)
        grains = np.convolve(grains, np.hanning(120), mode="same")
        shape = np.sin(np.linspace(0, np.pi, n)) ** 0.6
        return x * (0.3 + grains * 2.5) * shape * 0.6
    if name == "counter_land":
        n = int(1.2 * SR)
        t = np.arange(n) / SR
        click = _band(rng.standard_normal(n), 2000, 8000) * _env(n, 0.0003, 0.012)
        thump = np.sin(2 * np.pi * 95 * t) * _env(n, 0.002, 0.12)
        bell = (np.sin(2 * np.pi * 1318 * t) + 0.5 * np.sin(2 * np.pi * 1976 * t)) * _env(n, 0.003, 0.35) * 0.25
        return click * 0.8 + thump * 0.8 + bell
    if name == "glint":
        n = int(1.1 * SR)
        t = np.arange(n) / SR
        x = sum(np.sin(2 * np.pi * fr * t + rng.uniform(0, 6)) for fr in (3520, 4186, 5274, 6272)) / 4
        trem = 0.6 + 0.4 * np.sin(2 * np.pi * 14 * t)
        return x * trem * _env(n, 0.06, 0.32) * 0.5
    if name == "riser":
        n = int(1.25 * SR)
        x = rng.standard_normal(n)
        out = np.zeros(n)
        for i, c in enumerate(np.linspace(300, 4000, 10)):
            seg = slice(i * n // 10, (i + 1) * n // 10)
            out[seg] = _band(x, c * 0.7, c * 1.3)[seg]
        return out * np.linspace(0, 1, n) ** 2 * 0.7
    if name == "sparks":
        n = int(0.9 * SR)
        grains = (rng.random(n) < 0.002).astype(float) * rng.uniform(0.3, 1, n)
        x = np.convolve(grains, np.hanning(60), mode="same")
        x = _band(x + 0.05 * rng.standard_normal(n), 2500, 12000)
        return x * np.exp(-np.arange(n) / SR / 0.3) * 3
    if name == "whoosh":
        n = int(0.9 * SR)
        x = rng.standard_normal(n)
        out = np.zeros(n)
        cs = np.concatenate([np.linspace(400, 2500, 5), np.linspace(2500, 600, 5)])
        for i, c in enumerate(cs):
            seg = slice(i * n // 10, (i + 1) * n // 10)
            out[seg] = _band(x, c * 0.6, c * 1.4)[seg]
        return out * np.sin(np.linspace(0, np.pi, n)) ** 1.5 * 0.6
    if name == "ember_tail":
        n = int(2.5 * SR)
        x = _low(rng.standard_normal(n), 250)
        crackle = np.convolve((rng.random(n) < 0.0008).astype(float), np.hanning(40), mode="same")
        return (x * 0.6 + _band(crackle, 2000, 8000) * 2) * _env(n, 0.3, 0.9)
    # ---- v8 foley (both outside reviews: "no room to breathe", foley buried): beds take `dur`, hits are short
    if name == "loom":  # shuttle clatter and a heavy beat, about 2.2 picks a second
        n = int(dur * SR)
        out = np.zeros(n)
        hit = _band(rng.standard_normal(int(0.08 * SR)), 600, 5000) * _env(int(0.08 * SR), 0.0005, 0.018)
        thud = np.sin(2 * np.pi * 70 * np.arange(int(0.2 * SR)) / SR) * _env(int(0.2 * SR), 0.002, 0.05)
        t = 0.0
        while t < dur - 0.3:
            i = int(t * SR)
            out[i:i + len(hit)] += hit * rng.uniform(0.6, 1.0)
            j = i + int(0.11 * SR)
            out[j:j + len(thud)] += thud[: max(0, min(len(thud), n - j))] * 0.8
            t += 0.45 + rng.uniform(-0.03, 0.03)
        out += _low(rng.standard_normal(n), 300) * 0.05
        return _fade(out, dur)
    if name == "harbour":  # water lapping and a slow rigging creak
        n = int(dur * SR)
        lap = _band(rng.standard_normal(n), 120, 1400) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * np.arange(n) / SR + rng.uniform(0, 6))) ** 2
        creak = np.zeros(n)
        for c in np.arange(rng.uniform(0.5, 2), dur - 1, rng.uniform(2.5, 4)):
            m = int(0.6 * SR)
            tt = np.arange(m) / SR
            f = 180 + 60 * np.sin(2 * np.pi * 1.3 * tt)
            creak[int(c * SR):int(c * SR) + m] += np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * tt / 0.6) * 0.06
        return _fade(lap * 0.5 + _band(creak, 200, 2500), dur)
    if name == "bells":  # bullock bells, jingling at a walk, and street murmur
        n = int(dur * SR)
        out = _band(rng.standard_normal(n), 200, 2500) * 0.12
        for t in np.arange(0.2, dur - 0.5, 0.33):
            m = int(0.5 * SR)
            tt = np.arange(m) / SR
            fr = rng.choice([2093, 2349, 2637]) * rng.uniform(0.98, 1.02)
            ring = (np.sin(2 * np.pi * fr * tt) + 0.4 * np.sin(2 * np.pi * fr * 2.76 * tt)) * _env(m, 0.001, 0.12)
            i = int((t + rng.uniform(-0.04, 0.04)) * SR)
            out[i:i + m] += ring[: max(0, min(m, n - i))] * rng.uniform(0.2, 0.45)
        return _fade(out, dur)
    if name in ("telegraph", "cardreader"):  # a key's dots and dashes; a card reader's fast chatter
        n = int(dur * SR)
        out = np.zeros(n)
        click = _band(rng.standard_normal(int(0.02 * SR)), 1500, 7000) * _env(int(0.02 * SR), 0.0003, 0.004)
        step = 0.07 if name == "telegraph" else 0.028
        t = 0.1
        while t < dur - 0.2:
            if name == "telegraph":
                on = rng.choice([0.07, 0.21])
                i = int(t * SR)
                out[i:i + len(click)] += click
                tone = np.sin(2 * np.pi * 700 * np.arange(int(on * SR)) / SR) * 0.12
                out[i:i + len(tone)] += tone[: max(0, min(len(tone), n - i))]
                t += on + rng.choice([0.07, 0.07, 0.21])
            else:
                i = int(t * SR)
                out[i:i + len(click)] += click * rng.uniform(0.5, 1)
                t += step * rng.uniform(0.8, 1.2)
        return _fade(out, dur)
    if name == "engine":  # a small 1930s engine: a cough, then a steady prop drone
        n = int(dur * SR)
        tt = np.arange(n) / SR
        rpm = np.clip(tt / 1.2, 0.15, 1)
        f = 38 * rpm
        firing = (np.sin(2 * np.pi * np.cumsum(f) / SR) > 0.6).astype(float)
        x = _low(firing * rng.standard_normal(n), 900) + _band(rng.standard_normal(n), 60, 400) * 0.4 * rpm
        cough = (tt < 0.9) * (rng.random(n) < 0.0004)
        x += np.convolve(cough.astype(float), np.hanning(800), mode="same") * 2
        return _fade(x, dur)
    if name == "cleanroom":  # air handling: a filtered hiss and a low fan hum
        n = int(dur * SR)
        x = _band(rng.standard_normal(n), 800, 7000) * 0.3 + np.sin(2 * np.pi * 120 * np.arange(n) / SR) * 0.05
        return _fade(x, dur)
    if name == "coin":  # a coin set down on the counter
        n = int(0.9 * SR)
        tt = np.arange(n) / SR
        ring = sum(np.sin(2 * np.pi * fr * tt) * a * np.exp(-tt / d) for fr, a, d in [(3150, 0.5, 0.25), (5200, 0.3, 0.15), (7900, 0.2, 0.08)])
        return ring + _band(rng.standard_normal(n), 2000, 9000) * _env(n, 0.0002, 0.006)
    if name == "stamp":  # a rubber stamp on paper
        n = int(0.5 * SR)
        return _low(rng.standard_normal(n), 1200) * _env(n, 0.001, 0.03) + np.sin(2 * np.pi * 110 * np.arange(n) / SR) * _env(n, 0.002, 0.05)
    if name == "vault":  # a vault tumbler turning and its bolt
        n = int(1.4 * SR)
        out = np.zeros(n)
        click = _band(rng.standard_normal(int(0.015 * SR)), 1200, 6000) * _env(int(0.015 * SR), 0.0003, 0.003)
        for k in range(8):
            i = int((0.08 + k * 0.09) * SR)
            out[i:i + len(click)] += click * 0.6
        bolt = synth("impact_low", seed + 3)[: int(0.6 * SR)] * 0.5
        out[int(0.85 * SR):int(0.85 * SR) + len(bolt)] += bolt[: n - int(0.85 * SR)]
        return out
    # ---- carrier-catapult (2026-11-13): the three-second motif (whine, thump, open wind) and the steam of 1961
    if name == "whine":  # an electric whine rising for 3 s (the catapult's stroke)
        n = int(3.0 * SR)
        t = np.arange(n) / SR
        f = 110 + 800 * (t / 3.0) ** 1.6
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = np.sin(ph) * 0.6 + np.sin(2 * ph) * 0.25 + np.sin(3 * ph) * 0.12
        hum = _band(rng.standard_normal(n), 300, 3000) * 0.08
        return (x + hum) * (np.linspace(0.15, 1, n) ** 1.5) * 0.5
    if name == "thump":  # the end of the stroke
        return synth("impact_low", seed)[: int(1.4 * SR)] * 1.1
    if name == "wind":  # open deck wind, a bed: takes `dur`
        n = int(dur * SR)
        x = _band(rng.standard_normal(n), 120, 1800)
        gust = 0.7 + 0.3 * _low(rng.standard_normal(n), 0.6, 1) / 0.02
        x = x * np.clip(gust, 0.3, 1.4)
        fade = int(min(1.0, dur / 4) * SR)
        x[:fade] *= np.linspace(0, 1, fade)
        x[-fade:] *= np.linspace(1, 0, fade)
        return x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.08
    if name == "roar":  # a rocket or ramjet burn (brahmos-3d): a crackling low roar, swelling in, takes `dur`
        n = int(max(dur, 0.8) * SR)
        tt = np.arange(n) / SR
        body = _low(np.cumsum(rng.standard_normal(n)) * 0.02, 700)
        crackle = _band(rng.standard_normal(n) * (rng.random(n) < 0.04), 300, 2500) * 0.8
        x = body / (np.sqrt(np.mean(body ** 2)) + 1e-9) * 0.25 + crackle
        x *= np.minimum(1, tt / 0.12) * (0.85 + 0.15 * _low(rng.standard_normal(n), 3) / 0.02)
        return _fade(x, max(dur, 0.8))
    if name == "two_stroke":  # an old scooter push-started (brahmos-3d): silence, a cough, then a two-stroke putter
        n = int(dur * SR)
        tt = np.arange(n) / SR
        on = np.clip((tt - 0.15) / 0.5, 0, 1)
        f = 24 + 26 * on
        firing = (np.sin(2 * np.pi * np.cumsum(f) / SR) > 0.7).astype(float) * (tt > 0.15)
        x = _band(firing * rng.standard_normal(n), 150, 2200) + _band(rng.standard_normal(n), 80, 300) * 0.25 * on
        return _fade(x, dur)
    if name == "steam_hiss":  # steam let go, 1.6 s
        n = int(1.6 * SR)
        return _band(rng.standard_normal(n), 2500, 11000) * _env(n, 0.02, 0.6) * 0.5
    if name == "sonar":  # a soft sonar ping with its echoes (navy-minesweeper), 3 s
        n = int(3.0 * SR)
        t = np.arange(n) / SR
        ping = np.sin(2 * np.pi * (1046 - 14 * t) * t) * _env(n, 0.008, 0.28)
        for d, a in ((0.42, 0.35), (0.9, 0.18), (1.5, 0.08)):
            k = int(d * SR)
            ping[k:] += a * _low(ping[: n - k].copy(), 1400)
        return ping * 0.6
    if name == "ticks":  # a ship's clock, two soft ticks a second for `dur` (navy-minesweeper: the last ship as the clock)
        n = int(dur * SR)
        x = np.zeros(n)
        for i, a in enumerate(np.arange(0, dur - 0.05, 0.5)):
            m = min(int(0.05 * SR), n - int(a * SR))
            x[int(a * SR): int(a * SR) + m] += _band(rng.standard_normal(m), 900 if i % 2 else 1300, 4200) * _env(m, 0.001, 0.012)
        return x
    if name == "clang":  # a lighter metal hit (the shuttle at the end of the 1961 stroke)
        return synth("metal_slam", seed)[: int(1.5 * SR)] * 0.7
    if name == "whistle":  # a pressure cooker's whistle, 1.4 s
        n = int(1.4 * SR)
        t = np.arange(n) / SR
        tone = np.sin(2 * np.pi * (2900 + 60 * np.sin(2 * np.pi * 7 * t)) * t) * 0.3
        air = _band(rng.standard_normal(n), 2000, 7000) * 0.35
        return (tone + air) * _env(n, 0.05, 0.5)
    if name == "sub_bed":  # a felt low floor under the score (owner's references, 11 DEC: their sub-bass sits ~25 dB
        # above ours): two soft sines a fifth apart under 60 Hz, a slow swell, no click; takes `dur`
        n = int(dur * SR)
        tt = np.arange(n) / SR
        x = np.sin(2 * np.pi * 41.2 * tt) + 0.45 * np.sin(2 * np.pi * 61.7 * tt + 1.1)
        x *= 0.8 + 0.2 * np.sin(2 * np.pi * tt / 23.0)  # breathes over 23 s, too slow to hear as a wobble
        fade = int(min(2.0, dur / 4) * SR)
        x[:fade] *= np.linspace(0, 1, fade)
        x[-fade:] *= np.linspace(1, 0, fade)
        return x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.1
    if name in ("furnace_bed", "cabin", "room"):
        n = int(dur * SR)
        x = np.cumsum(rng.standard_normal(n))  # brown
        x = signal.sosfilt(signal.butter(1, 20, btype="high", fs=SR, output="sos"), x)
        x /= np.max(np.abs(x)) + 1e-9
        hi = {"furnace_bed": 500, "cabin": 380, "room": 1200}[name]
        x = _low(x, hi, 2)
        if name == "furnace_bed":
            flick = 1 + 0.35 * _low(rng.standard_normal(n), 3, 1) / 0.05
            x = x * np.clip(flick, 0.4, 1.8)
        fade = int(min(1.2, dur / 4) * SR)
        x[:fade] *= np.linspace(0, 1, fade)
        x[-fade:] *= np.linspace(1, 0, fade)
        return x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.1
    raise ValueError(name)


def _fade(x: np.ndarray, dur: float) -> np.ndarray:
    fade = int(min(1.0, dur / 4) * SR)
    x = x.copy()
    r = np.linspace(0, 1, fade)
    if x.ndim == 2:  # stereo recordings (real SFX) as well as the mono synths
        r = r[:, None]
    x[:fade] *= r
    x[-fade:] *= r[::-1]
    return x


def place(bus: np.ndarray, x: np.ndarray, t: float, gain: float) -> None:
    i = int(round(t * SR))
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    j = min(len(bus), i + len(x))
    if j > i >= 0:
        bus[i:j] += x[: j - i] * gain


def rms_db(x: np.ndarray) -> float:
    return 20 * np.log10(np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-12)


def loudness(path: Path) -> tuple[float, float]:
    """Integrated loudness (LUFS) and true peak (dBTP) by ffmpeg ebur128."""
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    summary = err[err.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[0-9.]+) LUFS", summary).group(1))
    tp = float(re.search(r"Peak:\s+(-?[0-9.inf]+) dBFS", summary).group(1))
    return i, tp


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("film")
    ap.add_argument("--out")
    ap.add_argument("--timing", default="vo/timing.json", help="the timing file the picture uses (lch-prachand: vo/timing_film.json)")
    ap.add_argument("--voice", help="the voice file (default assets/vo/vo_full.wav, else the first WAV there)")
    args = ap.parse_args()
    film = Path(args.film)
    out = Path(args.out or film / "assets/mix")
    out.mkdir(parents=True, exist_ok=True)
    timing = json.loads((film / args.timing).read_text())
    if "durationInFrames" not in timing:  # word_times.py files: the picture runs 2 s past the last word (Film.tsx)
        timing["durationInFrames"] = int(np.ceil(timing["duration"] * timing["fps"])) + 2 * timing["fps"]
    A = Anchors(timing)
    score = json.loads((film / "sound/score.json").read_text())
    n = int(round(timing["durationInFrames"] / timing["fps"] * SR))  # exactly the picture's length
    n += int(round(float(score.get("tail_s", 0)) * SR))  # a picture tail past the timing file (electronics: the 20 s watch-next bridge)

    # ---- voice: peaks at −3 dBFS
    vpath = film / (args.voice or "assets/vo/vo_full.wav")
    if not vpath.exists():  # a film may keep only its locked render copy (phwr-700: phwr_vo_full.wav)
        vpath = sorted((film / "assets/vo").glob("*.wav"))[0]
    voice = decode(vpath)[:n]
    voice = np.pad(voice, ((0, n - len(voice)), (0, 0)))
    voice *= db(-3) / (np.max(np.abs(voice)) + 1e-9)
    if score.get("voice_filter"):  # PLAYBOOK §12 voice polish (high-pass, warmth, de-ess, 2:1–3:1 compression): a lower
        # crest factor, so the master limiter shaves less and the AAC encode does not overshoot (grid-7pm r02: +3.7 dBTP)
        voice = ffilter(voice, score["voice_filter"])
        voice *= db(-3) / (np.max(np.abs(voice)) + 1e-9)

    # ---- speech envelope → duck gain (0 dB in pauses, −10 dB under speech, 0.5 s ramps)
    hop = SR // 100
    frames = np.sqrt(np.mean(voice[: len(voice) // hop * hop, 0].reshape(-1, hop) ** 2, axis=1))
    speech = (20 * np.log10(frames + 1e-9) > -40).astype(float)
    speech = np.convolve(speech, np.ones(25), mode="same") > 0  # bridge gaps under 0.25 s
    hold = int(float(score.get("duck_hold_s", 0)) * 100)  # a gap shorter than this keeps the music where it is: it must
    # not jump up between two sentences (owner, 24 DEC, navy-minesweeper r02: "feeling like cuts rather than flow")
    edges = np.flatnonzero(np.diff(np.concatenate([[1], speech.astype(int), [1]])))
    for g0, g1 in zip(edges[::2], edges[1::2]):
        if g1 - g0 < hold:
            speech[g0:g1] = True
    duck_db = np.where(speech, float(score.get("duck_db", -11.0)), 0.0)  # score.json may set it (PLAYBOOK §12: −25 under the voice)
    ramp = int(float(score.get("duck_ramp_s", 0.5)) * 100)  # 0.5 s at 100 Hz
    duck_db = np.convolve(np.pad(duck_db, ramp, mode="edge"), np.ones(ramp) / ramp, mode="same")[ramp:-ramp]
    duck = np.repeat(db(1) ** duck_db, hop)  # 10**(dB/20)
    duck = np.pad(duck, (0, max(0, n - len(duck))), mode="edge")[:n]

    # ---- music bed: each slot at −23 dBFS RMS, faded, ducked
    tracks = {r["title"]: film / r["file"] for r in csv.DictReader((film / "sound/music_manifest.csv").open())}
    bed = np.zeros((n, 2), np.float32)
    cache: dict = {}
    for s in score["slots"]:
        t0, t1 = A(s["from"]), A(s["to"])
        if t1 <= t0:
            raise ValueError(f"empty slot {s}")
        if s["track"] not in cache:
            cache[s["track"]] = decode(tracks[s["track"]])
        src = cache[s["track"]]
        off = int(s.get("offset", 0) * SR)
        seg = src[off: off + int((t1 - t0) * SR)]
        if len(seg) < int((t1 - t0) * SR) - SR // 10:
            print(f"  ! {s['track']} runs out {((t1 - t0) * SR - len(seg)) / SR:.1f}s early in slot {s['why'][:40]}")
        seg = seg * db(float(score.get("bed_rms_db", -23)) - rms_db(seg) + s.get("gain_db", 0))
        fi, fo = int(s.get("fade_in", 1.5) * SR), int(s.get("fade_out", 1.5) * SR)
        env = np.ones(len(seg))
        # equal-power (sine/cosine) fades, so two overlapping slots cross at constant power (27 NOV, cut audit r3)
        env[: min(fi, len(env))] = np.sin(np.linspace(0, np.pi / 2, min(fi, len(env))))
        env[-min(fo, len(env)):] *= np.cos(np.linspace(0, np.pi / 2, min(fo, len(env))))
        place(bed, seg * env[:, None], t0, 1.0)
        print(f"  {t0:7.1f}–{t1:7.1f}  {s['track']}")
    if score.get("bus_filter"):  # the music bus's EQ and leveller (27 NOV, cut audit r3: swells jumped, pads vanished)
        bed = ffilter(bed, score["bus_filter"])
        if score.get("bus_rms_db") is not None:  # back to the asked level, measured where music plays
            on = np.abs(bed[:, 0]) > 1e-5
            bed *= db(score["bus_rms_db"] - rms_db(bed[on]))
    for r in score.get("rooms", []):
        t0, t1 = A(r["from"]), A(r["to"])
        if r.get("file"):  # a real room recording, looped to length with a crossfade-free tile (pick a steady bed)
            x = decode(film / r["file"])
            reps = int(np.ceil((t1 - t0) * SR / len(x)))
            x = _fade(np.tile(x, (reps, 1))[: int((t1 - t0) * SR)], 1.0)
            place(bed, x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * db(-20), t0, db(r["gain_db"] + 20))
        else:
            place(bed, synth(r["what"], 7, t1 - t0), t0, db(r["gain_db"] + 20))
    bed *= duck[:, None]
    # ---- suck-outs (owner's references, 11 DEC): the bed drops away for `len` seconds just before a reveal and comes
    # back on the hit, so the hit lands in a held breath; 80 ms in, instant back
    for so in score.get("suckouts", []):
        t1 = A(so["at"])
        i1 = int(t1 * SR)
        i0 = max(0, i1 - int(so.get("len", 0.45) * SR))
        g = np.full(i1 - i0, db(so.get("gain_db", -20)))
        r = min(len(g), int(0.08 * SR))
        g[:r] = np.linspace(1, g[0], r)
        bed[i0:i1] *= g[:, None]

    # ---- SFX
    sfx = np.zeros((n, 2), np.float32)
    for k, c in enumerate(json.loads((film / "sound/sfx.json").read_text())["cues"]):
        t0 = A(c["at"])
        if c.get("file"):  # a real recording (owner, 26 NOV: realistic machinery sounds): "file", optional "trim": [a, b] s
            x = decode(film / c["file"])
            a, b = c.get("trim", [0, len(x) / SR])
            x = x[int(a * SR): int(b * SR)]
            if "to" in c:
                x = x[: int((A(c["to"]) - t0) * SR)]
            x = _fade(x, min(0.03, len(x) / SR / 4))
        else:
            x = synth(c["sfx"], 100 + k, (A(c["to"]) - t0) if "to" in c else 0)
        if c.get("off"):  # kept in the list with its reason, not played
            continue
        x = shape_cue(x, c)
        x = x / (np.max(np.abs(x)) + 1e-9) * db(-3)
        place(sfx, x, t0, db(c["gain_db"] + 3))

    # ---- quiet zones (v8): the whole mix steps down where the film should breathe (the tragedies, the question), so
    # the loudness range opens up; 1 s ramps; the master's one static gain is applied after
    zone = np.zeros(n)
    for z in score.get("quiet", []):
        i0, i1 = int(A(z["from"]) * SR), int(A(z["to"]) * SR)
        zone[i0:i1] = np.minimum(zone[i0:i1], z["gain_db"])
    k = SR  # 1 s ramp
    if score.get("quiet"):  # moving average by cumulative sum (a 1 s kernel over the whole film)
        c = np.cumsum(np.pad(zone, (k // 2, k - k // 2), mode="edge"), dtype=np.float64)
        zone = (c[k:k + n] - c[:n]) / k
    zg = (10 ** (zone / 20))[:, None].astype(np.float32)
    voice, bed, sfx = voice * zg, bed * zg, sfx * zg

    for name, x in (("voice", voice), ("bed", bed), ("sfx", sfx)):
        wavfile.write(out / f"{name}.wav", SR, x.astype(np.float32))
    mix = voice + bed + sfx
    pre = out / "mix_pre.wav"
    wavfile.write(pre, SR, mix.astype(np.float32))

    # ---- master: one static gain to −14 LUFS, then a limiter at −2.5 dBFS run 4× oversampled, so the true peak
    # stays under −1 dBTP (26 NOV: the 48 kHz limiter let inter-sample peaks reach −0.7 dBTP); measure twice
    i0, tp0 = loudness(pre)
    gain = -14 - i0
    final = out / "mix.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(pre), "-af",
                    f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={db(-2.5):.4f}:attack=1:release=50:level=false",
                    "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(final)], check=True)
    i1, tp1 = loudness(final)
    if abs(i1 + 14) > 0.15:  # the limiter takes a little off: one corrected pass, still one static gain
        gain += -14 - i1
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(pre), "-af",
                        f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={db(-2.5):.4f}:attack=1:release=50:level=false",
                        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(final)], check=True)
        i1, tp1 = loudness(final)
    pre.unlink()
    print(f"pre-master {i0:.1f} LUFS, peak {tp0:.1f} dBFS → gain {gain:+.1f} dB → master {i1:.1f} LUFS, true peak {tp1:.1f} dBTP")


if __name__ == "__main__":
    main()
