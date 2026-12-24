import json,subprocess
F='/home/user/leomacbook/game/nyang-fishing/index.html'
s=open(F,encoding='utf-8').read()
A="{const _r=render40;render=render40=function(){_r();const b=$('dkBtn')"
A='/* V742' if '/* V742' in s else A;j=s.index(A);i=s.find('/* V741');first=i<0
s=s[:j if first else i]+open('/tmp/v741.js',encoding='utf-8').read()+s[j:]
en=json.load(open('/tmp/en741.json'))
i=s.index("const EN={")+len("const EN={");e=s.index("\n",i);body=s[i:e];pre=''
for k,v in en.items():
    kk=json.dumps(k,ensure_ascii=False)+':'
    if kk in body:continue
    pre+=kk+json.dumps(v,ensure_ascii=False)+','
s=s[:i]+pre+s[i:]
open(F,'w',encoding='utf-8').write(s)
