#!/usr/bin/env python3
"""How much of a film is real footage, 3D and drawn, and which picture comes back (PLAYBOOK §10.1a; the owner's "visuals
repeated" note, 12 DEC).  python3 scripts/shot_mix.py projects/<slug>/remotion [drawn-name-regex]
A shot is 3D when its clip is hero_* or kv_*, real when it is any other clip (name@frame), else drawn."""
import collections
import subprocess
import sys
d = sys.argv[1]
js = "import {SHOTS} from './src/scenes/film';import {DURATION} from './src/timing';const a=SHOTS.slice().sort((x,y)=>x.at-y.at);a.forEach((s,i)=>console.log(s.name.split('@')[0],s.name.includes('@')?1:0,((a[i+1]?.at??DURATION)-s.at)/60,s.at/60))"
r = subprocess.run(["npx", "esbuild", "--bundle", "--platform=node", "--log-level=error"], input=js, capture_output=True, text=True, cwd=d)
o = subprocess.run(["node", "-"], input=r.stdout, capture_output=True, text=True, cwd=d).stdout.split("\n")
k, uses = collections.Counter(), collections.defaultdict(list)
for l in filter(None, o):
    n, clip, dur, at = l.split()
    kind = "drawn" if clip == "0" else "3D" if n.startswith(("hero_", "kv_")) else "real"
    k[kind] += float(dur)
    uses[n].append(round(float(at)))
t = sum(k.values())
print("  ".join(f"{a} {100 * b / t:.0f}%" for a, b in k.most_common()))
for n, v in sorted(uses.items(), key=lambda x: -len(x[1])):
    if len(v) > 1:
        print(f"  {n} x{len(v)}: {v}")
