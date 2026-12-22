"""Resemble Enhance on the session's CPU, free, when Modal is out of credit: same model, pins and settings as tools/modal/enhance.py.

  <venv>/bin/python tools/enhance_cpu.py IN.wav OUT.wav [threads]     about 5 minutes per minute of audio on 4 CPUs
The venv: Python 3.11, torch and torchaudio 2.1.1 from the /whl/cpu index, the pip pins of tools/modal/enhance.py, resemble-enhance==0.0.1
with --no-deps, setuptools==69.5.1. Set ENH_HOME to a work folder that holds model/enhancer_stage2 (snapshot_download, as in the Modal image).
"""
import ast
import os
import pathlib
import sys
import time
src=(pathlib.Path(__file__).parent / 'modal' / 'enhance.py').read_text()
STUB=next(ast.literal_eval(n.value) for n in ast.parse(src).body if isinstance(n,ast.Assign) and n.targets[0].id=='STUB')
H=pathlib.Path(os.environ['ENH_HOME'])
for p,b in STUB.items():
    f=H/'stub'/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(b)
sys.path.insert(0,str(H/'stub'))
import torch,torchaudio
torch.set_num_threads(int(sys.argv[3]) if len(sys.argv)>3 else 4)
from resemble_enhance.enhancer.inference import enhance
torch.manual_seed(7)
d,sr=torchaudio.load(sys.argv[1]);t=time.time()
o,osr=enhance(d.mean(0),sr,'cpu',nfe=64,solver='midpoint',lambd=0.1,tau=0.5,run_dir=H/'model'/'enhancer_stage2')
torchaudio.save(sys.argv[2],o.unsqueeze(0),osr,bits_per_sample=24)
print(f"{d.shape[1]/sr:.1f}s audio in {time.time()-t:.1f}s {osr}Hz")
