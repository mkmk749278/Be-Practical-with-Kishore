#!/usr/bin/env python3
"""Write projects/<slug>/media/clip_durations.json (seconds per prepared clip) for the Remotion kit's fitRate().

  python3 tools/clip_durations.py projects/<slug>
"""
import json
import subprocess
import sys
from pathlib import Path

film = Path(sys.argv[1])
out = {}
for p in sorted((film / "assets/media/clips").glob("*.mp4")):
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True).stdout.strip()
    if d:
        out[p.stem] = round(float(d), 3)
(film / "media/clip_durations.json").write_text(json.dumps(out, indent=1) + "\n")
print(f"{len(out)} clips")
