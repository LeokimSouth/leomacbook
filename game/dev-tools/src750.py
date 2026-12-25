F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r("G.shc[i].cl)||G.focus>=3","G.shc[i].cl)||(G.shc&&G.shc[i]&&G.shc[i].fr)||G.focus>=3")
i=s.index("    phase='chest';const cb=Math.floor(G.casts/2);sfx.fan();banner(T('목표 달성!'),3);");j=s.index("dayWin40()};return}\n",i)+len("dayWin40()};return}")
print(s[i-300:j])
s=s[:i]+"    return dayOpt50()}"+s[j:]
r("(1+.25*(META.rank||0))*tdT80()","(1+.15*(META.rank||0))*tdT80()")
r("<small>${T('목표')} x${(1+.25*i).toFixed(2)}</small></button>","<small>${T('목표')} x${(1+.15*i).toFixed(2)}</small><p>${RK50[i]}</p></button>")
r("T('④ 놓아주면 그 수만큼 캐스팅이 돌아와요. 장날이 끝나면 가게에서 장비와 미끼를 사고 낚시터의 물고기도 바꿀 수 있어요.')}</p><p>","T('④ 놓아주면 그 수만큼 캐스팅이 돌아오고, 어망에 남은 물고기와 숫자나 모양이 맞는 <b>친구</b>가 숫자를 보이며 물속에 찾아와요 (한 번에 3마리까지).')}</p><p>${T('주문이 걸린 판매는 조건에 맞춰 팔아야 해요. 맞추면 배율 x1.5에 코인 +2, 어기면 배율이 x0.2로 깎여요.')}</p><p>")
open(F,'w',encoding='utf-8').write(s)
