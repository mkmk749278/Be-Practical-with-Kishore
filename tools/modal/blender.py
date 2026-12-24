"""Blender Cycles hero shots on a Modal GPU (PLAYBOOK §10.3, §14.1): the GitHub runner only launches.

    modal run tools/modal/blender.py --script phwr_hero --shot face --frames 0-599 --step 1 --shards 6 \
        --extra "--w 2560 --h 1440 --samples 128 --noise 0.02" --outdir out [--gpu L4]

The frame range is split into --shards contiguous pieces, one GPU container each; every frame comes back as a 16-bit
PNG named <shot>_<frame>.png. bpy 5.2.2 (Python 3.13) with OptiX; textures are fetched from Poly Haven inside the
container (scripts/blender/ph_assets.py). The log prints seconds per frame, so a 10-frame bench gives the cost:
seconds per frame × frames × the GPU's rate (L4 about US$0.80/h, 2026) — written in the handoff before a full run.
"""
import pathlib
import time

import modal

# Locally the file is tools/modal/blender.py; inside the Modal container it is /root/blender.py (no parents[2]),
# and add_local_dir is not re-read there, so any root will do.
_HERE = pathlib.Path(__file__).resolve()
ROOT = _HERE.parents[2] if len(_HERE.parents) > 2 else _HERE.parent
image = (
    modal.Image.debian_slim(python_version="3.13")
    .apt_install("libx11-6", "libxrender1", "libxxf86vm1", "libxfixes3", "libxi6", "libxkbcommon0", "libsm6",
                 "libgl1", "libegl1", "libgomp1")
    .pip_install("bpy==5.2.2", "pillow==11.3.0")
    .env({"NVIDIA_DRIVER_CAPABILITIES": "all"})  # graphics too, or OptiX finds no library (22 DEC)
    .add_local_dir(str(ROOT / "scripts" / "blender"), "/work/scripts/blender")
)
# the film's downloaded models and textures (scripts/fetch_3d_assets.py fetch puts them here on the runner; never in git)
for _sub in ("model", "tex"):
    if (ROOT / "library" / "_cache" / _sub).is_dir():
        image = image.add_local_dir(str(ROOT / "library" / "_cache" / _sub), f"/work/library/_cache/{_sub}")
app = modal.App("bpk-blender", image=image)


def _render(script, shot, lo, hi, step, extra, gpu):
    import subprocess
    import tempfile

    out = {}
    with tempfile.TemporaryDirectory() as d:
        cmd = ["python", f"/work/scripts/blender/{script}.py", "--shot", shot, "--out", d,
               "--frames", f"{lo}-{hi}", "--step", str(step), *extra.split()] + (["--gpu"] if gpu else [])
        t = time.time()
        subprocess.run(cmd, check=True, cwd="/work")
        files = sorted(pathlib.Path(d).glob("*.png"))
        n = len(files)
        print(f"{shot} {lo}-{hi}: {n} frames in {time.time() - t:.0f} s ({(time.time() - t) / max(n, 1):.1f} s a frame)")
        for f in files:
            out[f.name] = f.read_bytes()
    return out


CHUNK = 60   # frames a container holds and returns at most


# 23 DEC: one container rendered all 516 frames of a shot three times over; each time it was killed for memory while
# returning the PNGs, and Modal started it from frame 0 (4 h, about $3). So: small chunks, and memory asked for openly.
@app.function(gpu="L4", timeout=6 * 3600, memory=16384, max_containers=10)
def render_l4(script: str, shot: str, lo: int, hi: int, step: int, extra: str):
    return _render(script, shot, lo, hi, step, extra, True)


@app.local_entrypoint()
def main(script: str, shot: str, frames: str, outdir: str, step: int = 1, shards: int = 1, extra: str = ""):
    lo, hi = map(int, frames.split("-"))
    # shards split the stepped frame list, so every shard stays on the same frame grid (1 DEC: shards starting on odd
    # frames broke the even-frame spacing of a step-2 render)
    want = list(range(lo, hi + 1, step))
    size = min(CHUNK, -(-len(want) // shards))
    jobs = [(script, shot, c[0], c[-1], step, extra) for c in (want[i:i + size] for i in range(0, len(want), size))]
    out = pathlib.Path(outdir)
    out.mkdir(parents=True, exist_ok=True)
    t = time.time()
    total = 0
    for res in render_l4.starmap(jobs):
        for name, data in res.items():
            (out / name).write_bytes(data)
            total += 1
    print(f"done: {total} frames in {time.time() - t:.0f} s wall, {len(jobs)} chunks")


# ---------------------------------------------------------------- a film's edit list in one run (brahmos-3d, 6 DEC)
# modal run tools/modal/blender.py::film --script brahmos_film --edl scripts/blender/brahmos_edl.json \
#     --clips all --step 2 --chunk 90 --extra "--w 1280 --h 720 --samples 32 --bounces 6" --outdir out
# Every Blender clip of the edit list, cut into chunks of `chunk` output frames, one L4 container a chunk; JPEG frames
# (a review cut needs no 16-bit PNG) and each chunk's label anchors come back to out/<clip>/.
def _render_clip(script, clip, lo, hi, step, extra):
    import subprocess
    import tempfile

    out = {}
    with tempfile.TemporaryDirectory() as d:
        cmd = ["python", f"/work/scripts/blender/{script}.py", "--clip", clip, "--out", d, "--frames", f"{lo}-{hi}",
               "--step", str(step), "--jpeg", "--gpu", *extra.split()]
        t = time.time()
        subprocess.run(cmd, check=True, cwd="/work")
        files = sorted(p for p in pathlib.Path(d).iterdir() if p.suffix in (".jpg", ".json"))
        n = sum(1 for p in files if p.suffix == ".jpg")
        print(f"{clip} {lo}-{hi}: {n} frames in {time.time() - t:.0f} s ({(time.time() - t) / max(n, 1):.1f} s a frame)")
        for f in files:
            out[f.name] = f.read_bytes()
    return clip, out


@app.function(gpu="L4", timeout=3 * 3600)
def render_clip_l4(script: str, clip: str, lo: int, hi: int, step: int, extra: str):
    return _render_clip(script, clip, lo, hi, step, extra)


@app.local_entrypoint()
def film(script: str, edl: str, outdir: str, clips: str = "all", step: int = 2, chunk: int = 90, extra: str = ""):
    import json

    want = None if clips == "all" else set(clips.split(","))
    jobs = []
    for c in json.loads(pathlib.Path(edl).read_text())["clips"]:
        if c["kind"] != "blender" or (want is not None and c["name"] not in want):
            continue
        fr = list(range(0, c["end"] - c["start"], step))
        for i in range(0, len(fr), chunk):
            part = fr[i:i + chunk]
            jobs.append((script, c["name"], part[0], part[-1], step, extra))
    print(f"{len(jobs)} chunks")
    out = pathlib.Path(outdir)
    t = time.time()
    total = 0
    for clip, res in render_clip_l4.starmap(jobs, order_outputs=False):
        (out / clip).mkdir(parents=True, exist_ok=True)
        for name, data in res.items():
            (out / clip / name).write_bytes(data)
            total += name.endswith(".jpg")
        print(f"  {clip}: {total} frames so far, {time.time() - t:.0f} s", flush=True)
    print(f"done: {total} frames in {time.time() - t:.0f} s wall, {len(jobs)} L4 chunks")
