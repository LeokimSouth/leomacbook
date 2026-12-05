# Upload a Short and schedule it public N hours later.
# usage: YT_CLIENT_ID=.. YT_CLIENT_SECRET=.. YT_REFRESH_TOKEN=.. python3 yt_upload.py video.mp4 meta.json [hours=3]
# meta.json: {"title":..., "description":..., "tags":[...]}
import json, os, sys, urllib.parse, urllib.request, datetime
vid,meta=sys.argv[1],json.load(open(sys.argv[2])); hours=float(sys.argv[3]) if len(sys.argv)>3 else 3
tok=json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',urllib.parse.urlencode({
    'client_id':os.environ['YT_CLIENT_ID'],'client_secret':os.environ['YT_CLIENT_SECRET'],
    'refresh_token':os.environ['YT_REFRESH_TOKEN'],'grant_type':'refresh_token'}).encode()))['access_token']
when=(datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(hours=hours)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
body={'snippet':{'title':meta['title'][:100],'description':meta['description'],'tags':meta.get('tags',[]),'categoryId':'25','defaultLanguage':'ko'},
      'status':{'privacyStatus':'private','publishAt':when,'selfDeclaredMadeForKids':False,'containsSyntheticMedia':False}}
size=os.path.getsize(vid)
req=urllib.request.Request('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    data=json.dumps(body).encode(),method='POST',headers={'Authorization':'Bearer '+tok,'Content-Type':'application/json; charset=UTF-8',
    'X-Upload-Content-Type':'video/mp4','X-Upload-Content-Length':str(size)})
loc=urllib.request.urlopen(req).headers['Location']
up=urllib.request.Request(loc,data=open(vid,'rb').read(),method='PUT',headers={'Content-Type':'video/mp4'})
r=json.load(urllib.request.urlopen(up))
print(json.dumps({'id':r['id'],'url':'https://youtube.com/shorts/'+r['id'],'publishAt':when,'status':r['status']},ensure_ascii=False))
