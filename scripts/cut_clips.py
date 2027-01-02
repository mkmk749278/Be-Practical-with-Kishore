#!/usr/bin/env python3
"""Cut projects/<slug>/media/clips.tsv (name, source under assets/, start, end, crop, note[, decimate=6 for 25 fps material padded to 30]) into
assets/media/clips/<name>.mp4 (1920x1080, 60 fps, muted, bitrate-capped), four at a time, and write
media/clip_durations.json for Remotion.   python3 scripts/cut_clips.py projects/<slug> [name ...]
"""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

film, only = Path(sys.argv[1]), set(sys.argv[2:])
out = film / "assets/media/clips"
out.mkdir(parents=True, exist_ok=True)
rows = [l.split("\t") for l in (film / "media/clips.tsv").read_text().splitlines() if l and l[0] != "#"]


def cut(r):
    n, s, a, b, c = r[:5]
    # the limit is for credited third-party excerpts; footage/px/ holds only Pixabay-licensed stock (PLAYBOOK §11), which has none
    if float(b) - float(a) > 4.81 and not s.startswith("footage/px/"):
        return f"{n}: over 4.8 s of source"
    pad = f"{r[6]}," if len(r) > 6 and r[6].startswith("decimate") else ""  # the padding's repeated frame judders on a pan (tejas-radar r03)
    vf = pad.replace("=", "=cycle=", 1) + (f"crop={c}," if c else "") + "scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=60,format=yuv420p"
    p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", a, "-t", str(float(b) - float(a)), "-i", str(film / "assets" / s), "-an", "-vf", vf, "-c:v",
                        "libx264", "-preset", "veryfast", "-crf", "16", "-maxrate", "25M", "-bufsize", "50M", str(out / f"{n}.mp4")], capture_output=True, text=True)
    return f"{n}: {p.stderr.strip()}" if p.returncode else None


with ThreadPoolExecutor(4) as ex:
    bad = [e for e in ex.map(cut, [r for r in rows if not only or r[0] in only]) if e]
dur = {f.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout), 3) for f in sorted(out.glob("*.mp4"))}
(film / "media/clip_durations.json").write_text(json.dumps(dur, indent=1) + "\n")
print(len(dur), "clips", *bad, sep="\n")
sys.exit(bool(bad))
