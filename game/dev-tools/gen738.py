import json
L=[l.strip().split('|') for l in open('/tmp/gear/list.txt')]
names=',\n '.join(f"{x[1]}:T('{x[2]}')" for x in L)
js=open('/tmp/v738.src.js',encoding='utf-8').read().replace('/*NAMES*/',names)
open('/tmp/v738.js','w',encoding='utf-8').write(js)
en={x[2]:x[3] for x in L};en.update(json.load(open('/tmp/en738x.json',encoding='utf-8')))
json.dump(en,open('/tmp/en738.json','w',encoding='utf-8'),ensure_ascii=False)
