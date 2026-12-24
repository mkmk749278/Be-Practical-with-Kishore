#!/usr/bin/env python3
"""Real satellite photo + land heights of one area, for a 3D fly-over (scripts/fly_over.py). Needs rasterio==1.4.3.

  python3 scripts/fetch_terrain.py OUT.npz W S E N UTM_EPSG METRES_PER_PIXEL SENTINEL_TCI_URL [URL ...]

Photo: Copernicus Sentinel-2 (free, commercial use, credit "Contains modified Copernicus Sentinel data <year>").
Heights: Copernicus DEM GLO-30 (free, commercial use, credit "(c) DLR e.V. 2010-2014 and (c) Airbus Defence and Space GmbH 2014-2018
provided under COPERNICUS by the European Union and ESA; all rights reserved"). Find scenes at https://earth-search.aws.element84.com/v1.
"""
import math,sys
import numpy as np,rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT
from rasterio.warp import transform_bounds
import warnings;warnings.filterwarnings('ignore')
out,w,s,e,n,epsg,res=sys.argv[1],*map(float,sys.argv[2:6]),int(sys.argv[6]),float(sys.argv[7]);urls=sys.argv[8:]
l,b,r,t=transform_bounds(4326,epsg,w,s,e,n);W,H=int((r-l)/res),int((t-b)/res);tr=from_origin(l,t,res,res)
def read(url,bands,rs):
    with rasterio.open('/vsicurl/'+url) as d,WarpedVRT(d,crs=f'EPSG:{epsg}',transform=tr,width=W,height=H,resampling=rs) as v: return v.read(bands)
rgb=np.zeros((3,H,W),np.uint8);dem=np.zeros((H,W),np.float32)
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MULTIPLEX='YES',GDAL_HTTP_MAX_RETRY=4,GDAL_HTTP_RETRY_DELAY=2):
    for u in urls:
        a=read(u,[1,2,3],Resampling.bilinear);m=(rgb.sum(0)==0)&(a.sum(0)>0);rgb[:,m]=a[:,m]
    for la in range(math.floor(s),math.floor(n)+1):
        for lo in range(math.floor(w),math.floor(e)+1):
            k=f"Copernicus_DSM_COG_10_{'N' if la>=0 else 'S'}{abs(la):02d}_00_{'E' if lo>=0 else 'W'}{abs(lo):03d}_00_DEM"
            try: a=read(f'https://copernicus-dem-30m.s3.amazonaws.com/{k}/{k}.tif',1,Resampling.bilinear)
            except rasterio.errors.RasterioIOError as x: print('no height tile (open sea?)',k,str(x)[:60]);continue
            dem=np.where((dem==0)&np.isfinite(a)&(a>-100),a,dem)
np.savez_compressed(out,rgb=rgb.transpose(1,2,0),dem=dem,res=res,left=l,top=t,epsg=epsg)
print(out,W,H,'empty %.1f%%'%(100*(rgb.sum(0)==0).mean()),'height max',dem.max())
