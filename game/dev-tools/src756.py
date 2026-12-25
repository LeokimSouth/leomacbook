F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r("*(1+.15*(META.rank||0))*tdT80());","*rkM56(META.rank||0,G.final?2:G.round||0)*tdT80());\n/* later difficulties raise the early rounds most: that is where a grown tree helps most */\nconst rkM56=(k,rd)=>1+[.6,.25,.15][Math.min(2,rd)]*k;")
r("<small>${T('목표')} x${(1+.15*i).toFixed(2)}</small><p>${RK50[i]}</p>","${rkInfo56(i)}<p>${RK50[i]}</p>")
r("<p class=\"note\">${T('아빠를 이기면 다음 난이도가 열려요')}</p></div>`","<p class=\"note\">${T('가장 높은 난이도로 낚시터를 정복하면 다음 난이도가 열려요')}</p></div>`")
r("const duel=nP>=SPOTS.length&&!META.dadWin;","const duel=nP>=SPOTS.length&&!(META.dadR||{})[META.rank||0],again=!!META.dadWin;")
r("if(duel)return story(T('해도가 완성됐어요!'),","if(duel&&again)return story(T('아빠의 재도전'),T`\"${RANKN[META.rank||0]} 물길에서도 이길 수 있겠니?\"<br><br>주황 돛단배가 다시 나타났어요. 가게에서 준비를 마치고 승부하러 가요!`,T('가게로'),()=>{G.dadNext=true;shop40()},['catw','dadw']);if(duel)return story(T('해도가 완성됐어요!'),")
r("win40=function(){G.won=true;META.dadWin=1;","win40=function(){G.won=true;META.dadWin=1;(META.dadR=META.dadR||{})[META.rank||0]=1;")
r("if(dad&&META.rank>=(META.maxRank||0)&&META.rank<RANKN.length-1)META.maxRank=META.rank+1;saveMeta();","if(win)rkWin56(sp);saveMeta();")
r("  META.shells+=sum;META.runs++;META.best40=Math.max(META.best40||0,sp*10+days)","  if(META.rank){const add=Math.round(sum*.25*META.rank);L.push([T`${RANKN[META.rank]} 난이도 보너스`,add]);sum+=add}\n  META.shells+=sum;META.runs++;META.best40=Math.max(META.best40||0,sp*10+days)")
open(F,'w',encoding='utf-8').write(s)
