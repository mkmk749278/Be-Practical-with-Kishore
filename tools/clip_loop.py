#!/usr/bin/env python3
"""Lengthen short prepared clips by playing them forward, then backward, repeated (PLAYBOOK §9: no frozen frame).

    python3 tools/clip_loop.py projects/<slug> [--secs 12] [--only a,b]

Reads media/loop_clips.txt (one clip name per line, # comments). Only for pictures whose motion reads the same both
ways: aerials, landscapes, screens, blurred backdrops. Never for a person's action, a falling or rising sun, or anything
with a direction (tools/clip_freeze_audit.py names the short shots). The forward cut is kept as <name>_fwd.mp4, so a
re-run after tools/prep_clips.py --force starts from the fresh clip. Run tools/clip_durations.py afterwards.
"""
import argparse
import subprocess
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("film")
ap.add_argument("--secs", type=float, default=12.0)
ap.add_argument("--only", default="", help="comma-separated names from the list")
a = ap.parse_args()
film = Path(a.film)
clips = film / "assets/media/clips"
names = [l.split("#")[0].strip() for l in (film / "media/loop_clips.txt").read_text().splitlines()]
only = set(filter(None, a.only.split(",")))
for name in filter(None, names):
    if only and name not in only:
        continue
    clip, fwd = clips / f"{name}.mp4", clips / f"{name}_fwd.mp4"
    dur = lambda p: float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                                    "-of", "csv=p=0", str(p)]).decode())
    # a looped clip is at least twice its forward cut; anything shorter is a fresh prep: take it as the forward cut
    if not fwd.exists() or dur(clip) < 2 * dur(fwd) - 0.1:
        clip.replace(fwd)
    d = dur(fwd)
    reps = max(1, int(a.secs / (2 * d)) + 1)
    # drop the end frame of each run so the turn does not hold one frame twice
    fc = (f"[0:v]split=2[a][b];[a]trim=end_frame={max(1, round(d * 60) - 1)},setpts=PTS-STARTPTS[f];"
          f"[b]reverse,trim=end_frame={max(1, round(d * 60) - 1)},setpts=PTS-STARTPTS[r];[f][r]concat=n=2:v=1[p];"
          f"[p]loop=loop={reps - 1}:size={2 * (round(d * 60) - 1)},setpts=N/60/TB[o]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(fwd), "-filter_complex", fc, "-map", "[o]", "-an",
                    "-r", "60", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-maxrate", "16M", "-bufsize",
                    "32M", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(clip)], check=True)
    out = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                                         "csv=p=0", str(clip)]).decode())
    print(f"{name}: {d:.1f}s → {out:.1f}s")
