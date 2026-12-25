F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r("R.mult=+(R.mult*1.5).toFixed(2);R.total=Math.round(R.total*1.5);","const w=odMul(G.od);R.mult=+(R.mult*w).toFixed(2);R.total=Math.round(R.total*w);")
r("n:T('주문대로!')+' x1.5'","n:T('주문대로!')+' x'+w")
r("if(ok){c=2+(hasJ","if(ok){c=(o.up?4:2)+(hasJ")
r("`<u>x1.5 <i class=\"coin\"></i>+${2+(hasJ","`<u>x${odMul(o)} <i class=\"coin\"></i>+${(o.up?4:2)+(hasJ")
r("T`맞추면 배율 x1.5와 코인 +2, 어기면 배율 x${odCut()}`","T`맞추면 배율 x${odMul(o)}, 코인 +${o.up?4:2}. 어기면 배율 x${odCut()}`")
r("const odCut=()=>","const odMul=o=>o.up?2:1.5,odCut=()=>")
open(F,'w',encoding='utf-8').write(s)
