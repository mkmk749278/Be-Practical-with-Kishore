import sys,concurrent.futures as cf
sys.path.insert(0,__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../../../scripts'))
import yt_audience as y
from datetime import date,timedelta
A='https://youtubeanalytics.googleapis.com/v2/reports'
def q(s,e,**k):
    try: return y.get(A,ids='channel==MINE',startDate=str(s),endDate=str(e),**k).get('rows',[])
    except Exception as x: return ['ERR',str(x)[:80]]
y.token()
F=[('motherboard','PI_OkQncOpg','2026-12-19'),('kaveri','L5tZO5guya8','2026-12-13'),('brahmos','MGffCOyGR-k','2026-12-08'),('prachand','ooIs9BAxDFM','2026-12-06'),('grid','ch2i35mlOtE','2026-12-04'),('fab','xdbS5nnQeFQ','2026-12-01'),('arjun','A2mxbj2LoJI','2026-11-22'),('catapult','7n1ECxfW-2o','2026-11-17'),('api','O60v1exhwhE','2026-10-31'),('tejas','I_udRtf5Rng','2026-10-28'),('rareearth','kBSiNkouDUY','2026-10-22')]
def one(f):
    s=date.fromisoformat(f[2]); 
    return f[0],q(s,s+timedelta(2),metrics='views,averageViewDuration',dimensions='subscribedStatus',filters='video=='+f[1]),[r[1:] for r in q(s,s+timedelta(9),metrics='views',dimensions='day',filters='video=='+f[1])]
with cf.ThreadPoolExecutor(6) as e:
    for r in e.map(one,F): print(*r)
print('daily subs',q('2026-12-01','2026-12-22',metrics='subscribersGained,subscribersLost,views',dimensions='day'))
print('subs by video 9-10 Dec',q('2026-12-09','2026-12-10',metrics='subscribersGained,views',dimensions='video',sort='-subscribersGained',maxResults=6))
print('traffic 9-10 Dec',q('2026-12-09','2026-12-10',metrics='views',dimensions='insightTrafficSourceType',sort='-views'))
