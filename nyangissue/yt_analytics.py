# usage: yt_analytics.py START END  -> per-video views, avg view duration, avg % viewed, likes, subs gained
import json,sys,urllib.request,urllib.parse
t=json.load(open('/home/user/.sec/tok.json')); c=json.load(open('/home/user/.sec/yt.json')); c=c.get('installed',c)
d=urllib.parse.urlencode({'client_id':c['client_id'],'client_secret':c['client_secret'],'refresh_token':t['refresh_token'],'grant_type':'refresh_token'}).encode()
at=json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',d))['access_token']
def rep(**kw):
    q=urllib.parse.urlencode(dict(ids='channel==MINE',**kw))
    try: return json.load(urllib.request.urlopen(urllib.request.Request('https://youtubeanalytics.googleapis.com/v2/reports?'+q,headers={'Authorization':'Bearer '+at})))
    except urllib.error.HTTPError as e: return {'error':e.read()[:300].decode()}
s,e=sys.argv[1],sys.argv[2]
r=rep(startDate=s,endDate=e,metrics='views,averageViewDuration,averageViewPercentage,likes,subscribersGained',dimensions='video',sort='-views',maxResults='25')
print(json.dumps(r.get('rows') or r,ensure_ascii=False))
r=rep(startDate=s,endDate=e,metrics='views',dimensions='insightTrafficSourceType',sort='-views')
print('traffic',json.dumps(r.get('rows') or r))
