import sys,json,re,datetime as dt,statistics as st,concurrent.futures as cf
sys.path.insert(0,'scripts'); import yt_audience as y
Y='https://www.googleapis.com/youtube/v3/'
Q=["indian railways explained engineering","vande bharat train engineering","india train wheel","india bullet train explained","indian tunnel engineering himalaya","india gas LPG oil crisis explained","why india imports","india electricity power explained","india can't make","india factory made in india documentary"]
since=(dt.datetime.utcnow()-dt.timedelta(days=90)).strftime('%Y-%m-%dT00:00:00Z')
y.token()
def s(a):
    q,d=a; return q,[i['id']['videoId'] for i in y.get(Y+'search',part='id',q=q,type='video',order='viewCount',maxResults=50,publishedAfter=since,videoDuration=d,relevanceLanguage='en',regionCode='IN')['items']]
by={}
with cf.ThreadPoolExecutor(8) as e:
    for q,ids in e.map(s,[(q,d) for q in Q for d in('medium','long')]):
        for i in ids: by.setdefault(i,set()).add(q)
ids=list(by);V=[];C={}
for k in range(0,len(ids),50): V+=y.get(Y+'videos',part='snippet,statistics,contentDetails',id=','.join(ids[k:k+50]))['items']
cs=list({v['snippet']['channelId'] for v in V})
for k in range(0,len(cs),50):
    for c in y.get(Y+'channels',part='statistics',id=','.join(cs[k:k+50]))['items']: C[c['id']]=int(c['statistics'].get('subscriberCount',0))
O=[]
for v in V:
    t=v['snippet']['title'];sub=C.get(v['snippet']['channelId'],0);n=int(v['statistics'].get('viewCount',0))
    try:d=y.secs(v['contentDetails']['duration'])
    except Exception:continue
    O.append(dict(id=v['id'],t=t,ch=v['snippet']['channelTitle'],sub=sub,n=n,d=d,pub=v['snippet']['publishedAt'][:10],lang=v['snippet'].get('defaultAudioLanguage',''),q=sorted(by[v['id']])))
json.dump(O,open(sys.argv[1],'w'),ensure_ascii=False)
E=[o for o in O if not re.search('[^\x00-\u024f\u2000-\u2bff\U0001f000-\U0001ffff]',o['t']) and 240<o['d']<3000 and not o['lang'].startswith(('hi','ta','te','bn','ml'))]
print(len(O),len(E))
for q in Q:
    r=[o for o in E if q in o['q'] and o['sub']<100000]
    if r: print(f"{q}: small n={len(r)} median views {st.median(o['n'] for o in r):.0f} over20K {sum(o['n']>20000 for o in r)}")
for o in sorted([o for o in E if o['sub']<100000],key=lambda o:-o['n'])[:55]: print(o['n'],o['sub'],f"{o['d']//60}m",o['pub'],o['lang'],'|',o['t'][:100],'|',o['ch'],'|',o['q'][0])
