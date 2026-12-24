#!/usr/bin/env python3
"""A real place as a 3D fly-over: satellite photo laid on true land heights (from scripts/fetch_terrain.py), our own camera.

  python3 scripts/fly_over.py AREA.npz OUT.mp4 SECONDS "lat,lon,dist_m,heading,tilt[,sun]" "lat,lon,dist_m,heading,tilt[,sun]" [--exag 1.5] [--still T]

The camera looks at lat,lon from dist_m away, compass heading, tilt degrees below the horizon; it eases from the first pose to the
second. sun 0 = day, 1 = low evening light. Heights are exaggerated by --exag: say so on screen when it is more than about 2.
Needs numpy, opencv, rasterio. Nothing here is generated: every pixel is the photo, the heights and a shaded light.
"""
import argparse,subprocess,sys
from multiprocessing import get_context
import cv2,numpy as np
W,H=1920,1080
def load(p,exag,calm=False):
    global A,DEM,RES,L,T,EPSG,SHADE,SEA,OK
    z=np.load(p);A=z['rgb'].astype(np.float32)/255;RES=float(z['res']);L=float(z['left']);T=float(z['top']);EPSG=int(z['epsg'])
    d=np.maximum(z['dem'],0);d=cv2.GaussianBlur(d,(0,0),max(.8,15/RES));SEA=(z['dem']<.6).astype(np.float32);SEA=cv2.GaussianBlur(SEA,(0,0),1.2)
    # where the photo ends the haze takes over, so its edge never shows
    ok=(z['rgb'].max(2)>0).astype(np.uint8);ok=cv2.morphologyEx(ok,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));ok[[0,-1]]=0;ok[:,[0,-1]]=0
    OK=np.clip(cv2.distanceTransform(ok,cv2.DIST_L2,5)/(min(ok.shape)*.09),0,1).astype(np.float32);OK=OK*OK*(3-2*OK)
    # two passes of the satellite meet in the open sea: soften the step there, ships stay
    if calm:
        sg=max(6,1500/RES);w=(cv2.erode(SEA,np.ones((3,3)))>.99).astype(np.float32);den=cv2.GaussianBlur(w,(0,0),sg)[...,None]+1e-4;sm=cv2.GaussianBlur(A*w[...,None],(0,0),sg)/den
        far=np.clip(cv2.distanceTransform(w.astype(np.uint8),cv2.DIST_L2,5)/(2500/RES),0,1);k=(far*np.clip((.09-np.abs(A-sm).max(2))/.05,0,1))[...,None]*.9;A=(A*(1-k)+sm*k).astype(np.float32)
    # open up the haze: lift the darks, a little colour, sharpen the photo
    lo,hi=np.percentile(A[::9,::9],[.5,99.3]);A=np.clip((A-lo)/(hi-lo),0,1)**.72
    m=A.mean(2,keepdims=True);A=np.clip(m+(A-m)*1.25,0,1);A=np.clip(A+(A-cv2.GaussianBlur(A,(0,0),1.6))*.7,0,1).astype(np.float32)
    DEM=(d*exag).astype(np.float32);gy,gx=np.gradient(DEM,RES);SHADE=(gx,gy)
def shade(az,el):
    gx,gy=SHADE;a,e=np.radians(az),np.radians(el);n=np.sqrt(1+gx*gx+gy*gy)
    v=(-gx*np.sin(a)*np.cos(e)+gy*np.cos(a)*np.cos(e)+np.sin(e))/n;return np.clip(v/np.sin(e),.25,1.9)
def frame(q):
    from rasterio.warp import transform
    lat,lon,dist,head,tilt,sun=q;x,y=transform(4326,EPSG,[lon],[lat]);cx,cy=x[0]-L,T-y[0]          # x east, y south, metres
    h,t=np.radians(head),np.radians(tilt);f=np.array([np.sin(h)*np.cos(t),-np.cos(h)*np.cos(t),-np.sin(t)])
    r=np.array([np.cos(h),np.sin(h),0]);u=np.cross(r,f);u=u if u[2]>0 else -u
    o=np.array([cx,cy,0])-f*dist;F=1.55
    X,Y=np.meshgrid((np.arange(W)+.5-W/2)/(W/2),(np.arange(H)+.5-H/2)/(W/2))
    D=[(f[i]*F+r[i]*X-u[i]*Y).astype(np.float32) for i in range(3)];n=np.sqrt(sum(d*d for d in D));D=[d/n for d in D]
    top=float(DEM.max())+1;down=D[2]<-.012;dz=np.where(down,-D[2],1)
    s0=np.maximum((o[2]-top)/dz,0).astype(np.float32);s1=(o[2]/dz).astype(np.float32)
    def hgt(s): return cv2.remap(DEM,((o[0]+D[0]*s)/RES).astype(np.float32),((o[1]+D[1]*s)/RES).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    N=36;lo=s0.copy();hi=s1.copy();hit=np.zeros((H,W),bool)
    for k in range(1,N+1):                        # march down until the ray is under the ground, then halve
        s=s0+(s1-s0)*k/N;b=(o[2]+D[2]*s<=hgt(s))&~hit;hi=np.where(b,s,hi);lo=np.where(b|hit,lo,s);hit|=b
    lo=np.where(hit,np.minimum(lo,hi),lo)
    for _ in range(7):
        m=(lo+hi)/2;b=o[2]+D[2]*m<=hgt(m);hi=np.where(b,m,hi);lo=np.where(b,lo,m)
    px,py=((o[0]+D[0]*hi)/RES).astype(np.float32),((o[1]+D[1]*hi)/RES).astype(np.float32)
    day=shade(320,48);eve=shade(262,14);sh=day*(1-sun)+eve*sun
    warm=np.array([1.24,.86,.62],np.float32)*sun*.82+np.array([1,1,1],np.float32)*(1-sun)
    # far ground is squeezed into few pixels: read it from smaller copies so it does not shimmer
    foot=hi/(F*W/2)/RES/np.maximum(-D[2],.12)**.5;tex=np.clip(A*(.35+.65*sh[...,None])*warm,0,1);out=None;lev=np.clip(np.log2(np.maximum(foot,1e-3)),0,5);t0=tex
    for k in range(6):
        sc=2.0**-k;c=cv2.remap(t0,(px+.5)*sc-.5,(py+.5)*sc-.5,cv2.INTER_CUBIC if k==0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        w=np.clip(1-np.abs(lev-k),0,1)[...,None].astype(np.float32);out=c*w if out is None else out+c*w
        if lev.max()<=k: break
        t0=cv2.resize(t0,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
    sea=cv2.remap(SEA,px,py,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    # low sun on water, seen when we look towards it
    a=np.radians(262);g=np.clip(D[0]*np.sin(a)*.97-D[1]*np.cos(a)*.97-D[2]*.25,0,1)**22;out=out+(sea*g*sun*.75)[...,None]*np.array([1,.62,.3],np.float32)
    hz=np.array([.80,.86,.90],np.float32)*(1-sun)+np.array([.98,.66,.44],np.float32)*sun
    fog=np.clip(1-np.exp(-(hi/(dist*5.5))**2),0,.95);fog=np.where(down,1-(1-fog)*cv2.remap(OK,px,py,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0),1)[...,None].astype(np.float32)
    up=np.clip((D[2]+.02)*3.2,0,1)[...,None];sky=hz*(1-up)+(np.array([.42,.60,.76],np.float32)*(1-sun)+np.array([.36,.38,.52],np.float32)*sun)*up
    out=out*(1-fog)+sky*fog;v=1-.22*((X**2)+(Y*1.4)**2)[...,None]
    return (np.clip(out*v,0,1)*255)[...,::-1].astype(np.uint8)
def init(*a): cv2.setNumThreads(1);load(*a)
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('area');ap.add_argument('out');ap.add_argument('sec',type=float);ap.add_argument('a');ap.add_argument('b')
    ap.add_argument('--exag',type=float,default=1.5);ap.add_argument('--calm',action='store_true',help='soften the joins of satellite passes in open sea');ap.add_argument('--still',type=float);ap.add_argument('--fps',type=int,default=60);z=ap.parse_args()
    P=[[*map(float,s.split(','))] for s in (z.a,z.b)];P=[p+[0]*(6-len(p)) for p in P]
    def pose(t):
        k=t*t*(3-2*t)*.35+t*.65;q=[a+(b-a)*k for a,b in zip(*P)];q[2]=P[0][2]*(P[1][2]/P[0][2])**k;return q
    if z.still is not None: load(z.area,z.exag,z.calm);cv2.imwrite(z.out,frame(pose(z.still)));sys.exit()
    n=round(z.sec*z.fps);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(z.fps),'-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-maxrate','30M','-bufsize','60M','-pix_fmt','yuv420p',z.out],stdin=subprocess.PIPE)
    with get_context('spawn').Pool(3,init,(z.area,z.exag,z.calm)) as pool:
        for r in pool.imap(frame,[pose(i/(n-1)) for i in range(n)]): p.stdin.write(r.tobytes())
    p.stdin.close();print(z.out,n,'frames',p.wait())
