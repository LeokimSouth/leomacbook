F='/home/user/leomacbook/game/nyang-fishing/index.html'
s=open(F,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
r("if(G.v71)[C,M]=duo79(sel,k,C,M,S);","if(G.v71){[C,M]=duo79(sel,k,C,M,S);[C,M]=evo62(sel,k,C,M,S)}")
r("+(G.v71&&setN('trade')>=2?3:0),ls=","+(G.v71&&setN('trade')>=2?3:0)+(G.v71?day62():0),ls=")
r("['m',T('섞기')],['r',T('규칙')]]","['m',T('섞기')],['e',T('진화')],['r',T('규칙')]]")
r("TAB78==='m'?mixHTML84():rulesHTML78()","TAB78==='m'?mixHTML84():TAB78==='e'?book62():rulesHTML78()")
r("n=J.filter(j=>SET_OF[j.k]===s).length;","n=J.filter(j=>SET_OF[j.k]===s).length+J.filter(j=>j.im&&j.im[s]>=3&&SET_OF[j.k]!==s).length;")
open(F,'w',encoding='utf-8').write(s)
