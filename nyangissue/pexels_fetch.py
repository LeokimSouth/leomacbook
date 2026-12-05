# Fetch one portrait-friendly HD stock clip per query from the Pexels API.
# usage: PEXELS_API_KEY=... python3 pexels_fetch.py out_prefix "query 1" "query 2" ...
# writes out_prefix1.mp4, out_prefix2.mp4 ... and credits.json (author names for the description)
import json, os, sys, urllib.request, urllib.parse
key=os.environ['PEXELS_API_KEY']; pre=sys.argv[1]; credits=[]
used=set(json.load(open('used_pexels.json'))) if os.path.exists('used_pexels.json') else set()
for n,q in enumerate(sys.argv[2:],1):
    url='https://api.pexels.com/videos/search?'+urllib.parse.urlencode({'query':q,'per_page':15,'orientation':'landscape','size':'medium'})
    r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'Authorization':key,'User-Agent':'nyangissue-bot'})))
    vids=[v for v in r.get('videos',[]) if v['id'] not in used and v['duration']>=6] or r.get('videos',[])
    if not vids: print('NO RESULT',q); continue
    v=vids[0]; used.add(v['id'])
    files=sorted([f for f in v['video_files'] if f.get('height') and f['height']<=1080 and f['file_type']=='video/mp4'],key=lambda f:-f['height'])
    urllib.request.urlretrieve(files[0]['link'],f'{pre}{n}.mp4')
    credits.append({'query':q,'id':v['id'],'author':v['user']['name'],'url':v['url']}); print('ok',q,v['id'])
json.dump(credits,open('credits.json','w'),ensure_ascii=False,indent=1)
json.dump(sorted(used),open('used_pexels.json','w'))
