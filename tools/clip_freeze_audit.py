#!/usr/bin/env python3
"""Find shots that would hold a frozen clip (PLAYBOOK §9: no still over 1.5 s).

    python3 tools/clip_freeze_audit.py projects/<slug>

Reads the scene files in remotion/src/scenes (shots written as clip(AT, 'name', {...}) / shot(AT, ...) with AT a
pre(s0(N)) or pre(w0(N, 'word')) expression or a const naming one), vo/timing.json and media/clip_durations.json.
A shot runs from its AT to the next shot's AT (+12 frames lead). Clips play at a rate of at least 0.5, so a clip covers
at most twice its length; whatever is left over is a frozen last frame. Prints every shot whose clip runs short.
"""
import json
import re
import sys
from pathlib import Path

film = Path(sys.argv[1])
T = json.loads((film / "vo/timing.json").read_text())
S, W = T["sentences"], T["words"]
dur = json.loads((film / "media/clip_durations.json").read_text())
LEAD = 12


def s0(n):
    return S[n - 1]["f0"]


def w0(n, word):
    for w in W:
        if w["sent"] == n - 1 and re.sub(r"[^a-z0-9-]", "", w["w"].lower()).startswith(word.lower()):
            return w["f0"]
    raise KeyError((n, word))


def ev(expr, consts):
    expr = expr.strip()
    if expr in consts:
        return consts[expr]
    m = re.fullmatch(r"pre\((s0|w0)\((\d+)(?:,\s*'([^']+)')?\)\)(?:\s*([+-])\s*(\d+))?", expr)
    if not m:
        return None
    v = (s0(int(m[2])) if m[1] == "s0" else w0(int(m[2]), m[3])) - 9
    if m[4]:
        v += int(m[5]) * (1 if m[4] == "+" else -1)
    return v


AT = r"(pre\((?:s0|w0)\(\d+(?:,\s*'[^']+')?\)\)(?:\s*[+-]\s*\d+)?|[a-zA-Z_]\w*)"
rows = []
for f in sorted((film / "remotion/src/scenes").glob("p*.tsx")):
    src = f.read_text()
    consts = {}
    for m in re.finditer(r"const (\w+) = (pre\([^;]+\));", src):
        v = ev(m[2], consts)
        if v is not None:
            consts[m[1]] = v
    body = src.split("shots: [", 1)[1].split("overlays:", 1)[0]
    for m in re.finditer(r"\b(clip|shot|draw)\(" + AT + r",\s*'([^']+)'", body):
        at = ev(m[2], consts)
        if at is None:
            continue
        # clips named inside the shot's own text, up to the next shot
        rest = body[m.end():]
        nxt = re.search(r"\n\t\t(clip|shot|draw)\(", rest)
        chunk = rest[: nxt.start()] if nxt else rest
        names = [m[3]] if m[1] == "clip" else re.findall(r"name=\"([^\"]+)\"|<Clip name=\"([^\"]+)\"", chunk)
        names = [n if isinstance(n, str) else (n[0] or n[1]) for n in names]
        start = re.search(r"startAt:\s*([\d.]+)", chunk if m[1] == "clip" else chunk)
        rows.append((at, f.name, m[3], [n for n in names if n in dur], float(start[1]) if start else 0.0))
rows.sort()
bad = 0
for i, (at, fn, label, names, start) in enumerate(rows):
    end = rows[i + 1][0] if i + 1 < len(rows) else at + 300
    secs = (end - at + LEAD) / 60
    for n in names:
        cover = 2 * (dur[n] - start - 0.05)
        if secs > cover + 0.05:
            bad += 1
            print(f"{fn:16} f{at:6} {label:22} {n:10} shot {secs:4.1f}s clip {dur[n]:.1f}s → frozen {secs - cover:.1f}s")
print(f"{len(rows)} shots, {bad} short")
