#!/usr/bin/env python3
"""Open designed silences between sentences of an approved take, without touching a word (PLAYBOOK §6, §7).

  python3 tools/vo_pauses.py projects/<slug> --in assets/vo/take.wav --pause 5:1.2 36:1.6 ... \
      --out assets/vo/<slug>_film.wav --timing vo/timing.json --timing-out vo/timing_film.json

Each --pause S:SEC adds SEC seconds of room tone after sentence S (1-based, as in vo/timing.json), cut in at the
quietest 10 ms frame between the end of S and the start of S+1, with 8 ms fades either side, so no breath or word
is split. Room tone is the take's own quietest pauses, shaped noise at their level (as scripts/vo_rejoin.py), never
digital zero. The timing file is shifted to match: every word and sentence after a pause moves by its length, and
f0/f1 are recomputed at the file's fps. Prints where each pause went.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from vo_rejoin import frame_db, room_tone  # noqa: E402

SR = 44100


def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("film")
    ap.add_argument("--in", dest="inp", required=True)
    ap.add_argument("--pause", nargs="+", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--timing", default="vo/timing.json")
    ap.add_argument("--timing-out", default="vo/timing_film.json")
    a = ap.parse_args()
    film = Path(a.film)
    x = load(film / a.inp)
    T = json.loads((film / a.timing).read_text())
    S = T["sentences"]
    fps = T["fps"]
    pauses = sorted((int(p.split(":")[0]), float(p.split(":")[1])) for p in a.pause)
    db, n = frame_db(x, SR)
    rng = np.random.default_rng(7)
    cuts = []  # (sample, seconds)
    for s, sec in pauses:
        e, nx = S[s - 1]["end"], S[s]["start"]
        i0, i1 = int(e / 0.010), max(int(e / 0.010) + 1, int(nx / 0.010))
        k = i0 + int(np.argmin(db[i0:i1]))
        cuts.append((k * n + n // 2, sec, s))
    out, last = [], 0
    f8 = int(0.008 * SR)
    for c, sec, s in cuts:
        seg = x[last:c].copy()
        seg[-f8:] *= np.linspace(1, 0, f8) * 0.9 + 0.1
        out.append(seg)
        tone = room_tone([x], SR, sec, rng)
        tone[:f8] *= np.linspace(0, 1, f8)
        tone[-f8:] *= np.linspace(1, 0, f8)
        out.append(tone)
        last = c
        print(f"after S{s}: +{sec:.2f} s at {c / SR:.3f} s of the take")
    tail = x[last:].copy()
    tail[:f8] *= np.linspace(0, 1, f8) * 0.9 + 0.1
    out.append(tail)
    y = np.concatenate(out).astype(np.float32)
    o = film / a.out
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a",
                    "pcm_s16le", str(o)], input=y.tobytes(), check=True)

    def shift(t):
        return t + sum(sec for c, sec, s in cuts if c / SR <= t)

    for w in T["words"]:
        w["start"], w["end"] = round(shift(w["start"]), 3), round(shift(w["end"]), 3)
        w["f0"], w["f1"] = round(w["start"] * fps), round(w["end"] * fps)
    for s in S:
        s["start"], s["end"] = round(shift(s["start"]), 3), round(shift(s["end"]), 3)
        s["f0"], s["f1"] = round(s["start"] * fps), round(s["end"] * fps)
    T["duration"] = round(len(y) / SR, 3)
    # the film's length moves with the pauses: a stale one cut the sound 32 s short at the join (28 DEC 2026)
    T["durationInFrames"] = T["renderFrames"] = int(np.ceil(T["duration"] * fps)) + round(T.get("outro", 0) * fps)
    T["pauses"] = [{"after": s, "seconds": sec, "at": round(c / SR, 3)} for c, sec, s in cuts]
    (film / a.timing_out).write_text(json.dumps(T))
    print(f"{o}: {T['duration']} s (take {len(x) / SR:.3f} s)")


if __name__ == "__main__":
    main()
