#!/usr/bin/env python3
"""Turn a licensed clip into our own moving pen-and-wash drawing on chart paper (owner, 24 DEC 2026: "refine visuals
rather than using stock images, own creativity, like drawing").

  python3 scripts/ink_wash.py projects/<slug> [name ...]      (needs opencv-contrib-python-headless==4.10.0.84)

Reads media/drawings.tsv: name, source clip (assets/media/clips), start s, lift (gamma, < 1 opens a dark clip), speed of the
drawing-in. No generative AI: pen lines, hatching, flat washes and paper are computed from each frame, 12 drawings a
second, three wobbling hands in turn; the pen arrives first, then the colour runs out from the middle. The source clip stays in media_manifest.csv.
"""
import cv2,numpy as np,sys,subprocess
from pathlib import Path
from multiprocessing import get_context
Pool=get_context('spawn').Pool
cv2.setNumThreads(1)
def fbm(w,h,seed,o=5):
    r=np.random.default_rng(seed);a=np.zeros((h,w),np.float32)
    for k in range(o):
        n=2**(k+2);a+=cv2.resize(r.random((n*9//16+2,n+2),dtype=np.float32),(w,h),interpolation=cv2.INTER_CUBIC)/2**k
    return (a-a.min())/(a.max()-a.min())
W,H=1920,1080
X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
R=np.random.default_rng(3)
g0=cv2.GaussianBlur(R.random((H,W),dtype=np.float32),(0,0),1.2);g0=(g0-g0.mean())/g0.std()
PAPER=np.array([198,228,241],np.float32)/255*(1+.035*(fbm(W,H,5,7)-.5)[...,None]+.012*g0[...,None])
WASH=fbm(W,H,8,6);REV=fbm(W,H,77,5)
EDGE=np.minimum.reduce([X/W,1-X/W,Y/W,(H-Y)/W])+(fbm(W,H,31,6)-.5)*.035
INK=np.array([62,42,24],np.float32)/255
WOB=[((fbm(W,H,20+s,5)-.5)*6,(fbm(W,H,60+s,5)-.5)*6) for s in range(3)]
def ink(img,k=0,t=99.,lift=1.0):
    dx,dy=WOB[k%3];base=cv2.resize(img,(W,H),interpolation=cv2.INTER_LANCZOS4)
    base=cv2.remap(base,X+dx,Y+dy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    half=cv2.resize(base,(W//2,H//2),interpolation=cv2.INTER_AREA)
    if lift!=1: half=(np.power(half.astype(np.float32)/255,lift)*255).astype(np.uint8)
    s=half
    for _ in range(3): s=cv2.bilateralFilter(s,9,26,8)
    big=cv2.resize(s,(W,H),interpolation=cv2.INTER_CUBIC)
    g=cv2.cvtColor(big,cv2.COLOR_BGR2GRAY);g=cv2.createCLAHE(1.8,(8,8)).apply(g).astype(np.float32)/255
    a=cv2.GaussianBlur(g,(0,0),1.5);b=cv2.GaussianBlur(g,(0,0),2.4);d=23*a-22*b
    line=np.where(d>=.40,1,np.clip(1+np.tanh(3.0*(d-.40)),0,1)).astype(np.float32)
    sh=cv2.GaussianBlur(g,(0,0),8);hat=np.ones((H,W),np.float32)
    hat[(sh<.36)&(np.sin((X+Y+dx*4)*2*np.pi/13)>.45)]=.5;hat[(sh<.2)&(np.sin((X-Y+dy*4)*2*np.pi/13)>.5)]=.35
    hat=cv2.GaussianBlur(hat,(0,0),.9)
    ms=cv2.pyrMeanShiftFiltering(cv2.resize(s,(W//4,H//4),interpolation=cv2.INTER_AREA),8,24)
    ms=cv2.GaussianBlur(cv2.resize(ms,(W,H),interpolation=cv2.INTER_CUBIC),(0,0),3).astype(np.float32)/255
    lum=ms@np.array([.114,.587,.299],np.float32)
    # one paint box: deep teal in the darks, cream in the lights, the picture's own colours over it
    lo=np.array([92,66,30],np.float32)/255;mid=np.array([168,158,120],np.float32)/255;hi=np.array([.98,.99,1],np.float32)
    u=np.clip(lum,0,1)[...,None];box=np.where(u<.5,lo+(mid-lo)*u*2,mid+(hi-mid)*(u-.5)*2)
    hsv=cv2.cvtColor(ms,cv2.COLOR_BGR2HSV);sat=hsv[...,1].copy();hsv[...,1]=np.clip(sat*1.15,0,.72);hsv[...,2]=np.clip(hsv[...,2]**.6*1.0+.08,0,1)
    own=cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR);warm=np.clip((ms[...,2]-ms[...,0])*2.2,0,1)[...,None]
    w=.42+.38*warm;c=box*(1-w)+own*w
    e=cv2.GaussianBlur(np.abs(cv2.Laplacian(cv2.GaussianBlur(ms,(0,0),4),cv2.CV_32F)).sum(2),(0,0),2.5);c=c*(1-np.clip(e*22,0,.25)[...,None])*(1-.2*(WASH-.5)[...,None]*2)
    # the pen arrives first, then the colour runs out from the middle
    q=REV*.55+np.hypot((X-W/2)/W,(Y-H/2)/H)*.75
    pen=np.clip((t/.55*1.25-q)/.10,0,1);col=np.clip(((t-.22)/.75*1.3-q)/.16,0,1)
    rim=np.clip(1-np.abs(col-.5)*2,0,1)*.16
    mask=np.clip((EDGE-.028)/.006,0,1)*col;out=PAPER*(1-mask[...,None])+PAPER*np.clip(c*1.05,0,1)*mask[...,None]*(1-rim[...,None])
    L=1-(1-line*hat)*np.clip((EDGE-.016)/.008,0,1)*pen*.93
    return np.clip((out*L[...,None]+INK*(1-L[...,None]))*255,0,255).astype(np.uint8)
def frames(path,start,fps=12):
    v=cv2.VideoCapture(str(path));i=0;o=[]
    while True:
        ok,f=v.read()
        if not ok:break
        if i>=round(start*60) and (i-round(start*60))%(60//fps)==0:o.append(f)
        i+=1
    return o
def job(a): cv2.setNumThreads(1);return ink(*a)
if __name__=='__main__':
    film=Path(sys.argv[1]);only=set(sys.argv[2:]);D=film/'assets/media/clips'
    rows=[l.split('\t') for l in (film/'media/drawings.tsv').read_text().splitlines() if l and l[0]!='#']
    with Pool(4) as P:
        for out,src,start,lift,speed in rows:
            if only and out not in only: continue
            F=frames(D/f'{src}.mp4',float(start))
            p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','12','-i','-','-vf','fps=60','-c:v','libx264','-preset','veryfast','-crf','16','-maxrate','25M','-bufsize','50M','-pix_fmt','yuv420p',str(D/f'{out}.mp4')],stdin=subprocess.PIPE)
            for r in P.imap(job,[(f,i//2,.12+i/12*float(speed),float(lift)) for i,f in enumerate(F)]): p.stdin.write(r.tobytes())
            p.stdin.close();print(out,len(F),'drawings',p.wait(),flush=True)
