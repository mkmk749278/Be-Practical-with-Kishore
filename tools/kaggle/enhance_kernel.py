# Resemble Enhance on a Kaggle GPU (the free fallback when Modal has no credit; owner, 12 DEC 2026).
# Same settings as tools/modal/enhance.py: midpoint solver, 64 steps, lambd 0.1, tau 0.5. Every audio file in the
# attached dataset comes back as /kaggle/working/<name>_enh.wav (24-bit). Pushed by tools/kaggle/enhance.sh.
import glob, os, pathlib, subprocess, sys, time

subprocess.run([sys.executable, "-m", "pip", "install", "-q", "omegaconf==2.3.0", "resampy==0.4.2",
                "tabulate==0.8.10", "rich==13.7.0", "huggingface_hub==0.26.2"], check=True)
subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--no-deps", "resemble-enhance==0.0.1"], check=True)
STUB = {
    "deepspeed/__init__.py": "class DeepSpeedConfig:\n    def __init__(self, *a, **k): pass\n"
                             "def init_distributed(*a, **k): pass\n",
    "deepspeed/accelerator.py": "def get_accelerator():\n    class A:\n"
                                "        def communication_backend_name(self): return 'nccl'\n    return A()\n",
    "deepspeed/runtime/__init__.py": "",
    "deepspeed/runtime/engine.py": "class DeepSpeedEngine: pass\n",
    "deepspeed/runtime/utils.py": "def clip_grad_norm_(*a, **k): pass\n",
}
for path, body in STUB.items():
    f = pathlib.Path("/tmp/stub", path); f.parent.mkdir(parents=True, exist_ok=True); f.write_text(body)
sys.path.insert(0, "/tmp/stub")
from huggingface_hub import snapshot_download
snapshot_download("ResembleAI/resemble-enhance", allow_patterns=["enhancer_stage2/*"], local_dir="/tmp/model")
import torch, torchaudio
from resemble_enhance.enhancer.inference import enhance

files = sorted(p for p in glob.glob("/kaggle/input/**/*", recursive=True) if p.lower().endswith((".mp3", ".wav", ".flac")))
print("inputs:", files, "cuda:", torch.cuda.is_available())
for src in files:
    name = pathlib.Path(src).stem
    wav = f"/tmp/{name}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", wav], check=True)
    dwav, sr = torchaudio.load(wav)
    t = time.time()
    out, osr = enhance(dwav.mean(0), sr, "cuda", nfe=64, solver="midpoint", lambd=0.1, tau=0.5,
                       run_dir=pathlib.Path("/tmp/model/enhancer_stage2"))
    print(f"{name}: {dwav.shape[1] / sr:.1f} s of audio in {time.time() - t:.1f} s, {osr} Hz")
    torchaudio.save(f"/kaggle/working/{name}_enh.wav", out.unsqueeze(0).cpu(), osr, bits_per_sample=24)
print("DONE")
