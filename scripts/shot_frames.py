#!/usr/bin/env python3
"""Print one frame per shot (85% in, so every label has landed) for a film whose shot list lives in Remotion.
  python3 scripts/shot_frames.py <remotion dir> [k n]   → comma list for remotion_stills.mjs (part k of n)"""
import subprocess
import sys
d = sys.argv[1]
js = "import {SHOTS} from './src/scenes/film';import {DURATION} from './src/timing';const a=SHOTS.map(s=>s.at).sort((x,y)=>x-y);console.log(a.map((x,i)=>Math.round(x+((a[i+1]??DURATION)-x)*.85)).join(','))"
r = subprocess.run(["npx", "esbuild", "--bundle", "--platform=node", "--loader:.tsx=tsx", "--log-level=error"], input=js, capture_output=True, text=True, cwd=d)
o = subprocess.run(["node", "-"], input=r.stdout, capture_output=True, text=True, cwd=d)
f = o.stdout.strip().split("\n")[-1].split(",")
if len(sys.argv) > 3:
    k, n = int(sys.argv[2]), int(sys.argv[3])
    f = f[len(f) * k // n:len(f) * (k + 1) // n]
print(",".join(f))
print(r.stderr[:400], o.stderr[:400], file=sys.stderr)
