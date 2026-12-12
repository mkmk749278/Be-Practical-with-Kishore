# Blender Cycles hero frames on a Kaggle GPU (free; Modal has no credit; owner, 12 DEC 2026: 4K straight from here).
# bpy 5.2.2 (as on the GitHub runners and Modal) in a Python 3.13 venv made with uv. The attached private dataset
# holds scripts/blender, the CC0 Tejas model and the Poly Haven cache (hero_pack.tgz). JOBS below is filled in by the
# session before each push: (shot, first, last, step). Frames land in /kaggle/working/out/<shot>/.
import glob, os, subprocess, sys, tarfile, time

JOBS = __JOBS__
ARGS = __ARGS__
t0 = time.time()
sh = lambda c: subprocess.run(c, shell=True, check=True)
sh("apt-get -qq update >/dev/null 2>&1 && apt-get -qq install -y libxrender1 libxxf86vm1 libxfixes3 libxi6 libxkbcommon0 libsm6 libgl1 libegl1 >/dev/null 2>&1 || true")
sh(f"{sys.executable} -m pip install -q uv==0.5.11")
sh("uv venv -q -p 3.13 /tmp/v && uv pip install -q --python /tmp/v/bin/python bpy==5.2.2")
pack = glob.glob("/kaggle/input/**/hero_pack.tgz", recursive=True)[0]
os.makedirs("/tmp/repo", exist_ok=True)
tarfile.open(pack).extractall("/tmp/repo")
print(f"setup {time.time() - t0:.0f} s", flush=True)
sh("nvidia-smi --query-gpu=name,memory.total --format=csv")
for shot, a, b, step in JOBS:
    out = f"/kaggle/working/out/{shot}"
    os.makedirs(out, exist_ok=True)
    t = time.time()
    sh(f"/tmp/v/bin/python -I /tmp/repo/scripts/blender/tejas_kaveri_hero.py --shot {shot} --out {out} "
       f"--frames {a}-{b} --step {step} --gpu {ARGS} 2>&1 | grep --line-buffered -E '^frame|rror|Traceback|device' || true")
    n = len(os.listdir(out))
    print(f"SHOT {shot}: {n} frames in {time.time() - t:.0f} s", flush=True)
    # One uncompressed tar per shot: the output API lists thousands of PNGs badly, and a finished shot is kept safe.
    sh(f"tar -C /kaggle/working/out -cf /kaggle/working/{shot}.tar {shot} && rm -rf {out}")
print("DONE", flush=True)
