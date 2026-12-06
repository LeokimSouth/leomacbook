# Fetch one stock b-roll clip per query from the Pixabay API (free key).
# usage: PIXABAY_API_KEY=... python3 stock_fetch.py out_prefix "query 1" "query 2" ...
# writes out_prefix1.mp4 ... and credits.json (author names for the description).
# If a query has no result, the runbook falls back to a Higgsfield-generated b-roll clip.
import json, os, sys, urllib.request, urllib.parse
key=os.environ['PIXABAY_API_KEY']; pre=sys.argv[1]; credits=[]
used=set(json.load(open('used_stock.json'))) if os.path.exists('used_stock.json') else set()
UA={'User-Agent':'Mozilla/5.0 (nyangissue-bot)'}
for n,q in enumerate(sys.argv[2:],1):
    url='https://pixabay.com/api/videos/?'+urllib.parse.urlencode({'key':key,'q':q,'per_page':20,'safesearch':'true','order':'popular'})
    r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers=UA)))
    hits=[h for h in r.get('hits',[]) if h['id'] not in used and h['duration']>=6] or r.get('hits',[])
    if not hits: print('NO RESULT',q); continue
    h=hits[0]; used.add(h['id']); v=h['videos']
    f=next((v[k] for k in ('large','medium','small') if v.get(k,{}).get('url')),None)
    open(f'{pre}{n}.mp4','wb').write(urllib.request.urlopen(urllib.request.Request(f['url'],headers=UA)).read())
    credits.append({'query':q,'id':h['id'],'author':h['user'],'url':h['pageURL']}); print('ok',q,h['id'],f['width'],f['height'])
json.dump(credits,open('credits.json','w'),ensure_ascii=False,indent=1)
json.dump(sorted(used),open('used_stock.json','w'))
