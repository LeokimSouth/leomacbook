import json,subprocess
F='/home/user/leomacbook/game/nyang-fishing/index.html'
s=open(F,encoding='utf-8').read()
A="{const _r=render40;render=render40=function(){_r();const b=$('dkBtn')"
j=s.index(A);i=s.find('/* V750');first=i<0
s=s[:j if first else i]+open('/tmp/v750.js',encoding='utf-8').read()+s[j:]
en=json.load(open('/tmp/en750.json'))
i=s.index("const EN={")+len("const EN={");e=s.index("\n",i);body=s[i:e];pre=''
for k,v in en.items():
    kk=json.dumps(k,ensure_ascii=False)+':'
    if kk in body:continue
    pre+=kk+json.dumps(v,ensure_ascii=False)+','
s=s[:i]+pre+s[i:]
assert all('/* V%d'%v in s for v in range(740,751))
open(F,'w',encoding='utf-8').write(s)
