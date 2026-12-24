#!/usr/bin/env python3
"""Change the opened silences of a take without touching a word, and move the film's timing with them.

  python3 scripts/vo_reflow.py projects/<slug> [--cut 73-74,127-129] --take assets/vo/enh/<take>_enh.wav --pauses vo/pauses_v3.txt --out DIR

Why (owner, 24 DEC 2026, navy-minesweeper r02): "audio feeling like cuts rather than flow". 78 silences, 59 s, had been
opened in a 184 words-a-minute take: quick speech, dead stop, quick speech. The take's own pauses are the flow; open one
only where the story turns. --cut takes whole sentences out (0-based ids); they keep their id with no length, so the film's ids stay.
Reads vo/timing_film.json (where the old silences sit) and vo/timing.json (every word, refined on the voice). Same cut
points, room tone from the take. Writes to DIR: vo_full.wav (48 kHz mono), timing.json, captions.en.srt.
"""
import argparse, json, subprocess, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from vo_pauses import SR, load, room_tone  # noqa: E402

ap = argparse.ArgumentParser()
for k in ("film", "--take", "--pauses", "--out", "--cut"):
    ap.add_argument(k)
a = ap.parse_args()
film, out = Path(a.film), Path(a.out)
out.mkdir(parents=True, exist_ok=True)
base = film / "vo/opened" if (film / "vo/opened").exists() else film / "vo"  # the timing before the reflow
old = {p["after"]: p for p in json.loads((base / "timing_film.json").read_text())["pauses"]}
T = json.loads((base / "timing.json").read_text())
new = {int(k): float(v) for k, v in (p.split(":") for p in (film / a.pauses).read_text().split())}
assert set(new) <= set(old), f"no cut point for {set(new) - set(old)}"
x, rng, segs, last, f8 = load(film / a.take), np.random.default_rng(7), [], 0, int(.008 * SR)
marks, run_old, run_new = [], 0.0, 0.0  # (old film time where the silence starts, its old length, the new length)
for s in sorted(old):
    at, was, now = old[s]["at"], old[s]["seconds"], new.get(s, 0)
    marks.append((at + run_old, was, now))
    run_old += was
    run_new += now
    if now:
        c = int(at * SR)
        seg = x[last:c].copy()
        seg[-f8:] *= np.linspace(1, .1, f8)
        tone = room_tone([x], SR, now, rng)
        tone[:f8] *= np.linspace(0, 1, f8)
        tone[-f8:] *= np.linspace(1, 0, f8)
        segs += [seg, tone]
        last = c
segs.append(x[last:])
y = np.concatenate(segs).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", "48000", str(out / "vo_full.wav")], input=y.tobytes(), check=True)


def mv(t):
    d = 0.0
    for at, was, now in marks:
        if t >= at + was - 1e-3:
            d += now - was
        elif t > at:
            d += min(now, t - at) - (t - at)
    return round(t + d, 3)


for key in ("sentences", "words", "chapters"):
    for q in T[key]:
        for k in ("start", "end"):
            if k in q:
                q[k] = mv(q[k])
                q[k + "Frame"] = round(q[k] * T["fps"])
T["duration"] = round(len(y) / SR, 3)
T["voDurationInFrames"] = round(T["duration"] * T["fps"])
T["durationInFrames"] = round((T["duration"] + T["outro"]) * T["fps"])
(out / "timing.json").write_text(json.dumps(T, indent=0, ensure_ascii=False))
gone = set()
for span in reversed((a.cut or "").split(",") if a.cut else []):
    i, j = map(int, span.split("-"))
    S = T["sentences"]
    c0, c1 = S[i]["start"] - .04, S[j + 1]["start"] - .04  # the silence before the first one stays; the join is in room tone
    n0, n1 = int(c0 * SR), int(c1 * SR)
    lead, tail = y[:n0].copy(), y[n1:].copy()
    lead[-f8:] = lead[-f8:] * np.linspace(1, 0, f8) + y[n1 - f8:n1] * np.linspace(0, 1, f8)
    y = np.concatenate([lead, tail])
    gone |= set(range(i, j + 1))
    for key in ("sentences", "words", "chapters"):
        for q in T[key]:
            for k in ("start", "end"):
                if k in q:
                    q[k] = round(q[k] if q[k] <= c0 else c0 + .04 if q[k] < c1 else q[k] - (c1 - c0), 3)
                    q[k + "Frame"] = round(q[k] * T["fps"])
    T["duration"] = round(len(y) / SR, 3)
    T["voDurationInFrames"] = round(T["duration"] * T["fps"])
    T["durationInFrames"] = round((T["duration"] + T["outro"]) * T["fps"])
    print(f"cut sentences {i}-{j}: -{c1 - c0:.2f} s")
if gone:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", "48000", str(out / "vo_full.wav")], input=y.astype(np.float32).tobytes(), check=True)
    (out / "timing.json").write_text(json.dumps(T, indent=0, ensure_ascii=False))
ts = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t // 60 % 60, t % 60, round(t * 1000) % 1000)
S = [q for i, q in enumerate(T["sentences"]) if i not in gone]
(out / "captions.en.srt").write_text("\n".join(f"{i}\n{ts(q['start'])} --> {ts(min(q['end'] + .2, S[i]['start'] if i < len(S) else T['duration']))}\n{q['text']}\n" for i, q in enumerate(S, 1)))
print(f"{len(new)} silences, +{run_new:.1f} s (was {len(old)}, +{run_old:.1f} s): {T['duration']} s, last word ends {S[-1]['end']}")
