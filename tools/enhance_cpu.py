"""Resemble Enhance on the session's CPU, free, when Modal is out of credit: same model, pins and settings as tools/modal/enhance.py.

  <venv>/bin/python tools/enhance_cpu.py IN.wav OUT.wav [workers] [lambd] [tau]
Default: the soft setting of PLAYBOOK §7 (lambd 0, tau 0.2, pieces joined only in the pauses). The pieces are independent, so `workers`
processes take them in turn (default 2: four at once ran a 15 GB session out of memory, 28 DEC 2026); about 5 minutes per minute of audio on 4 CPUs in all.
The venv: Python 3.11, torch and torchaudio 2.1.1 from the /whl/cpu index, the pip pins of tools/modal/enhance.py, resemble-enhance==0.0.1
with --no-deps, setuptools==69.5.1. Set ENH_HOME to a work folder that holds model/enhancer_stage2 (snapshot_download, as in the Modal image).
Finished pieces stay in ENH_HOME/pieces/<IN name>/, so a stopped run carries on where it was.
"""
import ast
import multiprocessing as mp
import os
import pathlib
import sys
import time

SRC = (pathlib.Path(__file__).parent / "modal" / "enhance.py").read_text()
H = pathlib.Path(os.environ["ENH_HOME"])


def from_modal(name):
    """The stub table and the pause cutter, read from the Modal tool so the two never differ."""
    for n in ast.parse(SRC).body:
        if isinstance(n, ast.Assign) and n.targets[0].id == name:
            return ast.literal_eval(n.value)
        if isinstance(n, ast.FunctionDef) and n.name == name:
            env = {}
            exec(compile(ast.Module([n], []), name, "exec"), env)
            return env[name]
    raise KeyError(name)


def setup():
    for p, b in from_modal("STUB").items():
        f = H / "stub" / p
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(b)
    sys.path.insert(0, str(H / "stub"))


def piece(job):
    src, a, b, lambd, tau, dst = job
    if dst.exists():
        return dst
    import torch
    import torchaudio
    torch.set_num_threads(max(1, os.cpu_count() // int(os.environ["ENH_WORKERS"])))
    from resemble_enhance.enhancer.inference import enhance
    d, sr = torchaudio.load(src)
    t = time.time()
    torch.manual_seed(7)
    y, osr = enhance(d.mean(0)[a:b], sr, "cpu", nfe=64, solver="midpoint", lambd=lambd, tau=tau, run_dir=H / "model" / "enhancer_stage2")
    n, k = round(b * osr / sr) - round(a * osr / sr), osr // 200     # 5 ms fades inside the pause, exact length kept
    y = torch.nn.functional.pad(y, (0, max(0, n - y.shape[0])))[:n].clone()
    y[:k] *= torch.linspace(0, 1, k)
    y[-k:] *= torch.linspace(1, 0, k)
    tmp = dst.with_suffix(".tmp")
    torch.save((y, osr), tmp)
    tmp.rename(dst)
    print(f"{a / sr:.1f}-{b / sr:.1f} s in {time.time() - t:.0f} s", flush=True)
    return dst


if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]
    workers = int(sys.argv[3]) if len(sys.argv) > 3 else 2
    os.environ["ENH_WORKERS"] = str(workers)
    lambd, tau = (float(v) for v in (sys.argv[4:6] if len(sys.argv) > 5 else ("0", "0.2")))
    setup()
    import torch
    import torchaudio
    d, sr = torchaudio.load(src)
    cuts = from_modal("pause_cuts")(d.mean(0).numpy(), sr)
    print("joins at", [round(c / sr, 2) for c in cuts], flush=True)
    keep = H / "pieces" / f"{pathlib.Path(src).stem}_{lambd}_{tau}"
    keep.mkdir(parents=True, exist_ok=True)
    jobs = [(src, a, b, lambd, tau, keep / f"{a}_{b}.pt") for a, b in zip(cuts, cuts[1:])]
    with mp.get_context("spawn").Pool(workers, initializer=setup) as pool:
        parts = [torch.load(p) for p in pool.map(piece, jobs, chunksize=1)]
    torchaudio.save(out, torch.cat([p[0] for p in parts]).unsqueeze(0), parts[0][1], bits_per_sample=24)
    print("wrote", out)
