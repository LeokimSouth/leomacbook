# usage: yt_up2.py video.mp4 meta.json tokfile publishAt_utc_iso [thumb.jpg]
# Uploads as private with a scheduled publishAt (03:00Z = 12:00 KST); optional custom thumbnail.
# Secrets stay in the sandbox: client ~/.sec/yt.json, refresh token = tokfile.
import json, os, sys, urllib.parse, urllib.request, urllib.error
vid,meta,tokf,when=sys.argv[1],json.load(open(sys.argv[2])),os.path.expanduser(sys.argv[3]),sys.argv[4]
S=json.load(open(os.path.expanduser('~/.sec/yt.json'))); S=S.get('installed',S); T=json.load(open(tokf))
tok=json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',urllib.parse.urlencode({
    'client_id':S['client_id'],'client_secret':S['client_secret'],'refresh_token':T['refresh_token'],'grant_type':'refresh_token'}).encode()))['access_token']
body={'snippet':{'title':meta['title'][:100],'description':meta['description'],'tags':meta.get('tags',[]),'categoryId':'24','defaultLanguage':'ko','defaultAudioLanguage':'ko'},
      'status':{'privacyStatus':'private','publishAt':when,'selfDeclaredMadeForKids':False,'containsSyntheticMedia':bool(meta.get('synthetic',True))}}
size=os.path.getsize(vid)
req=urllib.request.Request('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
    data=json.dumps(body).encode(),method='POST',headers={'Authorization':'Bearer '+tok,'Content-Type':'application/json; charset=UTF-8',
    'X-Upload-Content-Type':'video/mp4','X-Upload-Content-Length':str(size)})
loc=urllib.request.urlopen(req).headers['Location']
r=json.load(urllib.request.urlopen(urllib.request.Request(loc,data=open(vid,'rb'),method='PUT',headers={'Content-Type':'video/mp4','Content-Length':str(size)})))
print(json.dumps({'id':r['id'],'url':'https://youtu.be/'+r['id'],'publishAt':when,'status':r['status']},ensure_ascii=False))
if len(sys.argv)>5:
    th=sys.argv[5]
    try:
        urllib.request.urlopen(urllib.request.Request('https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId='+r['id'],data=open(th,'rb').read(),method='POST',headers={'Authorization':'Bearer '+tok,'Content-Type':'image/jpeg' if th.endswith('jpg') else 'image/png'}))
        print('thumbnail set')
    except urllib.error.HTTPError as e:
        print('THUMBNAIL FAILED', e.code, e.read().decode()[:200])
