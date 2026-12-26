F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
a="T`약 ${n78(q.avg)}`";assert s.count(a)==1;s=s.replace(a,"T`약 ${n57(q.avg)}`")
open(F,'w',encoding='utf-8').write(s)
