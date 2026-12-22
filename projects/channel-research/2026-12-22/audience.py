import sys,concurrent.futures as cf
sys.path.insert(0,__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../../../scripts'))
import yt_audience as y
Y='https://www.googleapis.com/youtube/v3/';A='https://youtubeanalytics.googleapis.com/v2/reports'
u=y.get(Y+'channels',part='contentDetails',mine='true')['items'][0]['contentDetails']['relatedPlaylists']['uploads']
ids=[i['contentDetails']['videoId'] for i in y.get(Y+'playlistItems',part='contentDetails',playlistId=u,maxResults=50)['items']]
v=[x for x in y.get(Y+'videos',part='snippet,status,statistics,contentDetails',id=','.join(ids))['items'] if y.secs(x['contentDetails']['duration'])>180 and x['status']['privacyStatus']=='public']
def q(**k):
    try: return y.get(A,ids='channel==MINE',startDate='2026-09-01',endDate='2026-12-22',**k).get('rows',[])
    except Exception as e: return [['ERR',getattr(e,'read',lambda:b'')()[:120]]]
def film(x):
    f='video=='+x['id']
    b=q(metrics='views,averageViewDuration,averageViewPercentage,subscribersGained,likes,shares,comments',filters=f)
    s=q(metrics='views,averageViewDuration,averageViewPercentage',dimensions='subscribedStatus',filters=f)
    d=q(metrics='viewerPercentage',dimensions='ageGroup',filters=f)
    c=q(metrics='views',dimensions='country',filters=f,sort='-views',maxResults=4)
    dev=q(metrics='views',dimensions='deviceType',filters=f,sort='-views')
    t=q(metrics='views',dimensions='insightTrafficSourceType',filters=f,sort='-views',maxResults=4)
    return x,b,s,d,c,dev,t
y.token()
with cf.ThreadPoolExecutor(6) as e:
    for x,*r in e.map(film,v):
        print('\n#',x['snippet']['publishedAt'][:16],x['snippet']['title'],x['contentDetails']['duration'],'| public views',x['statistics']['viewCount'])
        for n,z in zip(['base(v,avd,avp,subs,likes,shares,comm)','substatus','age','country','device','traffic'],r): print('  ',n,z)
print('\nCHANNEL')
for n,k in [('sub status 28d',dict(metrics='views,estimatedMinutesWatched,averageViewDuration',dimensions='subscribedStatus')),('age gender',dict(metrics='viewerPercentage',dimensions='ageGroup,gender')),('age by subscribed',dict(metrics='viewerPercentage',dimensions='ageGroup',filters='subscribedStatus==SUBSCRIBED')),('subs by video',dict(metrics='subscribersGained,views',dimensions='video',sort='-subscribersGained',maxResults=25)),('subs by day',dict(metrics='subscribersGained',dimensions='day',sort='-subscribersGained',maxResults=8))]: print(n,q(**k))
