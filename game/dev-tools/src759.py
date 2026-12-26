F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r("()=>{G.dadNext=true;shop40()}","()=>{G.dadNext=true;duelSave59();shop40()}",2)
r("if(win&&!G.final)L.push([G.firstWin","if(G.rem)L.splice(0,9,[T('아빠에게 도전'),5]);else if(win||G.final)L.push([G.firstWin")
r("if(dad)L.push([T('아빠를 이겼다!'),30]);\n  let sum","if(dad)L.push([T('아빠를 이겼다!'),60]);\n  let sum")
r("if(win)rkWin56(sp);","if(win&&!G.rem)rkWin56(sp);")
r("T`목표까지 ${lack.toLocaleString()}점이 모자랐어요.`,T('빈 양동이를","T`목표까지 ${lack.toLocaleString()}점이 모자랐어요.`,G.final?T('해도에서 아빠의 배를 누르면 언제든 다시 도전할 수 있어요.'):T('빈 양동이를")
r("rec51=(G.bsT||0)>bs0&&trip>1,days=G.final?","rec51=(G.bsT||0)>bs0&&trip>1,days=G.rem?1:G.final?")
open(F,'w',encoding='utf-8').write(s)
