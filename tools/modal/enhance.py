"""Resemble Enhance on a Modal GPU: clean and widen narration takes (PLAYBOOK §7, §14.1).

Run from .github/workflows/modal-enhance.yml (the runner only launches; the GPU does the work), or anywhere with
MODAL_TOKEN_ID / MODAL_TOKEN_SECRET set:
    modal run tools/modal/enhance.py --indir in --outdir out [--nfe 64 --lambd 0.1 --tau 0.5]
Every audio file in --indir comes back as <name>_enh.wav (44.1 kHz mono) in --outdir.
    --variants "std:0.1:0.5:grid,soft:0:0.2:pause" makes <name>_std.wav, <name>_soft.wav ... side by side for an ear test:
name : lambd : tau : joins. Resemble redraws the whole voice in 30 s pieces; "grid" joins them every 29 s wherever that falls
(also inside a word), "pause" cuts only in the middle of the speaker's own pauses (24 DEC 2026).

Settings: Resemble's own defaults for clean speech (midpoint solver, 64 steps, prior temperature 0.5) with light
denoising (lambd 0.1): ElevenLabs takes have no room noise, so the job is clarity and top end, not noise removal.
Cost: a T4 at about US$0.59/h; a 10-minute take is a few GPU minutes, about US$0.05 (inside the free credit).
The package's training-only DeepSpeed import is stubbed; inference never touches it.
"""
import pathlib

import modal

MODEL_DIR = "/model"
STUB = {
    "deepspeed/__init__.py": "class DeepSpeedConfig:\n    def __init__(self, *a, **k): pass\n"
                             "def init_distributed(*a, **k): pass\n",
    "deepspeed/accelerator.py": "def get_accelerator():\n    class A:\n"
                                "        def communication_backend_name(self): return 'nccl'\n    return A()\n",
    "deepspeed/runtime/__init__.py": "",
    "deepspeed/runtime/engine.py": "class DeepSpeedEngine: pass\n",
    "deepspeed/runtime/utils.py": "def clip_grad_norm_(*a, **k): pass\n",
}
image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "libsndfile1")
    .pip_install("torch==2.1.1", "torchaudio==2.1.1", index_url="https://download.pytorch.org/whl/cu121")
    .pip_install("numpy==1.26.2", "scipy==1.11.4", "librosa==0.10.1", "soundfile==0.12.1", "omegaconf==2.3.0",
                 "resampy==0.4.2", "tqdm==4.66.1", "rich==13.7.0", "matplotlib==3.8.1", "pandas==2.1.3",
                 "tabulate==0.8.10", "huggingface_hub==0.26.2")
    .pip_install("resemble-enhance==0.0.1", extra_options="--no-deps")
    .run_commands("python -c \"from huggingface_hub import snapshot_download; "
                  f"snapshot_download('ResembleAI/resemble-enhance', allow_patterns=['enhancer_stage2/*'], "
                  f"local_dir='{MODEL_DIR}')\"")
)
app = modal.App("bpk-enhance", image=image)


def pause_cuts(x, sr, longest=28.0, win=0.25):
    """Sample positions, at most `longest` seconds apart, each at the quietest 0.25 s near the end of its piece."""
    import numpy as np
    n = int(win * sr)
    e = np.convolve(x.astype(np.float64) ** 2, np.ones(n) / n, "same")
    cuts = [0]
    while len(x) - cuts[-1] > longest * sr:
        a, b = cuts[-1] + int(longest * 0.55 * sr), cuts[-1] + int(longest * sr)
        cuts.append(a + int(np.argmin(e[a:b])))
    return cuts + [len(x)]


@app.function(gpu="T4", timeout=1800)
def enhance_one(name: str, data: bytes, nfe: int, lambd: float, tau: float, joins: str = "grid") -> bytes:
    import io
    import subprocess
    import tempfile
    import sys
    import time

    for path, body in STUB.items():
        f = pathlib.Path("/tmp/stub", path)
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(body)
    sys.path.insert(0, "/tmp/stub")
    import torch
    import torchaudio
    from resemble_enhance.enhancer.inference import enhance

    with tempfile.TemporaryDirectory() as d:
        src, wav = pathlib.Path(d, name), pathlib.Path(d, "in.wav")
        src.write_bytes(data)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-ac", "1", str(wav)], check=True)
        dwav, sr = torchaudio.load(str(wav))
        t = time.time()
        x = dwav.mean(0)
        cuts = pause_cuts(x.numpy(), sr) if joins == "pause" else [0, x.shape[0]]
        parts = []
        for a, b in zip(cuts, cuts[1:]):
            torch.manual_seed(7)
            y, osr = enhance(x[a:b], sr, "cuda", nfe=nfe, solver="midpoint", lambd=lambd, tau=tau,
                             run_dir=pathlib.Path(MODEL_DIR, "enhancer_stage2"))
            if joins == "pause":        # 5 ms fades inside the pause, exact length kept
                n, k = round(b * osr / sr) - round(a * osr / sr), osr // 200
                y = torch.nn.functional.pad(y, (0, max(0, n - y.shape[0])))[:n].clone()
                y[:k] *= torch.linspace(0, 1, k)
                y[-k:] *= torch.linspace(1, 0, k)
            parts.append(y)
        out = torch.cat(parts)
        print("joins at", [round(c / sr, 2) for c in cuts])
        print(f"{name}: {dwav.shape[1] / sr:.1f} s of audio in {time.time() - t:.1f} s, {osr} Hz")
        buf = io.BytesIO()
        torchaudio.save(buf, out.unsqueeze(0).cpu(), osr, format="wav", bits_per_sample=24)
        return buf.getvalue()


@app.local_entrypoint()
def main(indir: str, outdir: str, nfe: int = 64, lambd: float = 0.1, tau: float = 0.5, variants: str = ""):
    files = sorted(p for p in pathlib.Path(indir).iterdir() if p.suffix.lower() in (".mp3", ".wav", ".flac"))
    if not files:
        raise SystemExit(f"no audio in {indir}")
    out = pathlib.Path(outdir)
    out.mkdir(parents=True, exist_ok=True)
    sets = [("enh", lambd, tau, "grid")]
    if variants:
        sets = [(n, float(la), float(ta), j) for n, la, ta, j in (v.split(":") for v in variants.split(","))]
    jobs = [(p, v) for p in files for v in sets]
    args = [(p.name, p.read_bytes(), nfe, v[1], v[2], v[3]) for p, v in jobs]
    for (p, v), data in zip(jobs, enhance_one.starmap(args)):
        dst = out / f"{p.stem.removesuffix('_raw')}_{v[0]}.wav"
        dst.write_bytes(data)
        print(f"wrote {dst} ({len(data) / 1e6:.1f} MB)")
