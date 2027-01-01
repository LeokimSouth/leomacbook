# 여행 하나로 이어지는 이야기에 맞게 문장 고치기 (한글은 원문과 번역 열쇠가 함께 바뀌어요)
F='/home/user/leomacbook/game/nyang-fishing/index.html';s=open(F,encoding='utf-8').read()
L=[("A가 있으면 배율 x1.7","숫자 1 물고기가 있으면 배율 x1.7"),("x1.7 mult if you sell an Ace","x1.7 mult if you sell a fish numbered 1"),("산길 너머 <em>호수</em>가 그려져 있어요.","<em>호수</em>와 <em>큰 강</em>으로 갈라지는 길이 그려져 있어요."),("On the back, a <em>lake</em> beyond the mountain path is drawn.","On the back, a path forks to a <em>lake</em> and a <em>big river</em>."),
("조각에는 굽이치는 <em>큰 강</em>이 이어져 있어요.","조각에는 <em>늪</em>과 <em>항구</em>로 갈라지는 물길이 그려져 있어요."),("The piece continues into a winding <em>big river</em>.","The piece shows a channel that forks to a <em>marsh</em> and a <em>harbor</em>."),
("강 하류, 안개 낀 <em>늪</em>으로 가는 길이 표시돼 있어요.","강 하류에서 <em>늪</em>과 <em>항구</em>로 길이 갈라져요."),("It marks the way downstream to a foggy <em>swamp</em>.","Downstream, the way forks to a <em>marsh</em> and a <em>harbor</em>."),
("늪 끝 물길이 <em>항구</em>로 이어져요.","늪 끝 물길이 <em>바다</em>로 이어져요."),("The swamp's channel leads on to the <em>harbor</em>.","The swamp's channel leads out to the <em>sea</em>."),
("여섯 조각을 맞추자 <em>고래섬</em>","조각을 이어 맞추자 <em>고래섬</em>"),("With all six together, the way","Pieced together, the way"),
('단, 내 해도 <em>여섯 조각</em>을 모두 되찾아 와라. 내가 한 번도 못 이긴 주인들을 네가 이겼다면, 그때는 진지하게 상대해 주마.','단, 이 바다의 <em>주인</em>부터 이겨 봐라. 내가 한 번도 못 이긴 녀석이다. 그러면 진지하게 상대해 주마.'),
("But first, win back all <em>six pieces</em> of my chart. If you beat the lords I never could, I'll take you on for real.","But first, beat the <em>lord</em> of this sea. I never could. Do that, and I'll take you on for real."),
("<br><br>해도 조각 6개를 모은 뒤, 바다에서 한 주를 시작할 때 <em>아빠에게 도전</em>할 수 있어요. 다섯 번씩 낚아서 합계가 높은 쪽이 이겨요.","<br><br>바다의 주인을 이기면 바로 <em>아빠와의 승부</em>예요."),("Once you hold all 6 chart pieces, you can <em>challenge Dad</em> when starting a week at sea. Five catches each, highest total wins.","Beat the lord of the sea, and the <em>match with Dad</em> comes next."),
("여섯 조각의 해도를 따라간","찢어진 해도를 이어 붙여 따라간"),("where the six chart pieces lead","where the mended chart leads"),("Six chart pieces later, Cheese","One mended chart later, Cheese"),
("여섯 조각을 정말 다 모아 왔구나!","그 주인들을 정말 다 이기고 왔구나!"),("You really found all six pieces!","You really beat them all!"),
("해도 첫 조각","해도 조각을 찾았어요"),("해도 두 번째 조각","해도 조각을 찾았어요"),("해도 세 번째 조각","해도 조각을 찾았어요"),("해도 네 번째 조각","해도 조각을 찾았어요"),("해도 다섯 번째 조각","해도 조각을 찾았어요"),
("First chart piece","Found a chart piece"),("Second chart piece","Found a chart piece"),("Third chart piece","Found a chart piece"),("Fourth chart piece","Found a chart piece"),("Fifth chart piece","Found a chart piece"),
("라운드 ${(G.round||0)+1}`","${(G.round||0)+1}번째 구간`"),("T`${(G.round||0)+1}번째 구간`","(G.deep?T`먼바다 ${G.deep}번째`:T`${(G.round||0)+1}번째 구간`)")]
for a,b in L:
    n=s.count(a)
    if not n: print('no:',a[:60])
    s=s.replace(a,b)
for a,b in [('"바닥 친구 값 0":"Bottom-dwellers worth 0"','"바닥 친구 값 0":"▲ worth 0"'),('"팔 때마다 1마리 도망":"1 fish flees per sale"','"팔 때마다 1마리 도망":"1 flees per sale"'),('"각인 새기기":"Engrave a mark"','"각인 새기기":"Engrave"'),('"완벽 x{}":"Perfect x{}"','"완벽 x{}":"★3 x{}"')]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("Math.min(4,n)+'/4')+'|'","Math.min(6,n)+'/6')+'|'"),("'4: '+S.d4)+'||","'4: '+S.d4)+'<br>'+qa((n>=6?'✔ ':'')+'6: '+S.d6)+'||"),("${Math.min(4,n)}<b>${[1,2,3,4].map","${Math.min(6,n)}<b>${[1,2,3,4,5,6].map"),("Math.min(4,setN(s))+'/4';return a.join","Math.min(6,setN(s))+'/6';return a.join"),("${Math.min(4,n1)}/4</span>","${Math.min(6,n1)}/6</span>"),("n=Math.min(4,setN(s));return `<div class=\"jv81\"","n=Math.min(6,setN(s));return `<div class=\"jv81\""),("${n}/4</b>${[2,3,4].map","${n}/6</b>${[2,3,4,6].map"),("<span>${[1,2,3,4].map(i=>`<u${i<=n","<span>${[1,2,3,4,5,6].map(i=>`<u${i<=n"),("${n>=4?'✔ '+SETS[s].d4:","${n>=6?'✔ '+SETS[s].d6:n>=4?'6: '+SETS[s].d6:")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("setLvl=n=>n>=4?4:","setLvl=n=>n>=6?6:n>=4?4:"),("${now[up]}/4</b>","${now[up]}/6</b>"),("'<br>4: '+qa(SETS[s].d4);","'<br>4: '+qa(SETS[s].d4)+'<br>6: '+qa(SETS[s].d6);"),("2개, 3개, 4개 모으면","2, 3, 4, 6개 모으면"),("2, 3 or 4 of a set","2, 3, 4 or 6 of a set")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("G.tdO=(META.runs||0)>0||G.day>0||G.round>0?roll80()","G.tdO=(META.runs||0)>0||G.round>0?roll80()"),("!((META.runs||0)<1&&G.round===0&&G.day===0)","!((META.runs||0)<1&&G.round===0)"),("집세는 안 잊었겠지?","빚은 안 잊었겠지?"),("Haven't forgotten the rent, have you?","Haven't forgotten the debt, have you?")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("비어 있는 장비 칸마다 배율 x2","비어 있는 장비 칸마다 배율 x1.7"),("mul(j,2**(SLK.length","mul(j,1.7**(SLK.length")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("S.push({k:'r',n:JOK[j.k].n+' '+t,C,M})","S.push({k:'r',n:JOK[j.k].n+' '+t,C,M,x9:S.some(q=>q.x9===j.k)?0:j.k})"),
 ("else if(s.k==='r'){logT(s.gh?","else if(s.x9){logT(T('비법 장비'));s97(s,()=>{if(done)return;bump($('sC'),s.C);bump($('sM'),s.M)})}else if(s.k==='r'){logT(s.gh?"),
 ("t+=s.gh?1000:","t+=s.gh?1000:s.x9?Math.max(480,800-90*R.steps.slice(0,n).filter(q=>q.x9).length):")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("*rkM56(META.rank||0,G.final?2:G.round||0)*tdT80()","*(G.h98||HN98?rk98(META.rank||0,G.final?3:G.round||0):rkM56(META.rank||0,G.final?2:G.round||0))*tdT80()"),
 ("x${+rkM56(k,0).toFixed(1)}~${Math.round(rkM56(k,2))}","x${+rk98(k,0).toFixed(1)}~${Math.round(rk98(k,3))}")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("${qa(RK50[k])}|${k?qa(T`추억 조개","${qa(RK50[k])}${k>1?'<br>'+qa(T('비법 장비를 모아 둔 사람에게 맞는 난이도예요')):''}|${k?qa(T`추억 조개")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("  if(G.rodLv>=15){M*=2;S.push({k:'r',n:T('전설의 낚싯대 x2'),C,M})}","  if(G.v71&&hlv(k)>1){const hx=hx99(k);M=+(M*hx).toFixed(2);S.push({k:'r',n:HANDS[k][0]+' Lv'+hlv(k)+' x'+hx,C,M})}\n  if(G.rodLv>=15){M*=2;S.push({k:'r',n:T('전설의 낚싯대 x2'),C,M})}"),
 ("<u>${c}</u>×<em>${m}</em></span>","<u>${c}</u>×<em>${m}</em>${hlv(k)>1?`<i class=\"x99\">x${hx99(k)}</i>`:''}</span>"),
 ("data-tip=\"${qa(HANDS[k][0])}|${qa(HDESC[k])}|${q.no?qa(T('지금 낚시터에는 이 족보를 만들 물고기가 모자라요')):''}|\"","data-tip=\"${qa(HANDS[k][0])}|${qa(HDESC[k])}|${q.no?qa(T('지금 낚시터에는 이 족보를 만들 물고기가 모자라요')):''}|${qa(T`레벨이 오를 때마다 마지막 배율이 x${HX99[k]}씩 커져요`)}<br>${qa(T`${left800(k)}번 더 팔면 레벨이 올라요`)}\""),
 ("T`${HANDS[o.h][0]} 레벨 ${hlv(o.h)} → ${hlv(o.h)+1}`:B.d","T`레벨 ${hlv(o.h)} → ${hlv(o.h)+1}`+up99(o.h):B.d"),
 ("<p>${T`레벨 ${hlv(v.h)} → ${hlv(v.h)+1}`}</p>","<p>${T`레벨 ${hlv(v.h)} → ${hlv(v.h)+1}`}${up99(v.h)}</p>"),
 ("${T('값')} +${HUP[m][0]}, ${T('배율')} +${HUP[m][1]}</p>","${T('값')} +${HUP[m][0]}, ${T('배율')} +${HUP[m][1]}${up99(m)}</p>")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("  R.steps.forEach((s,n)=>{at(t,()=>{\n","  const N8=R.steps.length;R.steps.forEach((s,n)=>{at(t,()=>{ht801(n,N8);\n"),
 ("if(s.m)bump($('sM'),s.M);sfx.chip(n)}","if(s.m)bump($('sM'),s.M);sfx.chip(nt801(n,N8,14))}"),
 ("sfx[s.o==='x'?'xm':'mul'](n)}\n","sfx[s.o==='x'?'xm':'mul'](nt801(n,N8,12))}\n"),
 (":s.k==='f'?150:s.k==='j'?360:320});",":(s.k==='f'?150:s.k==='j'?360:320)*tp801(n,N8)});"),
 ("fast=R.total<best*.2?.6:1","fast=rec0?1:R.total<best*.2?.45:.6")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("S.push({k:'j',ji,o:o[0],v:o[1],C,M})});if(G.v71){[C,M]=duo79","S.push({k:'j',ji,o:o[0],v:o[1],C,M});if(j.sp===k&&!j.fk){if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'j',ji,o:o[0],v:o[1],C,M,rp:1})}});if(G.v71){[C,M]=duo79"),
 ("logT(JOK[G.jok[s.ji]?G.jok[s.ji].k:'jFlat'].n);","logT(JOK[G.jok[s.ji]?G.jok[s.ji].k:'jFlat'].n+(s.rp?' · '+T('한 번 더!'):''));"),
 ("<br>${qa(T`${left800(k)}번 더 팔면 레벨이 올라요`)}","<br>${qa(T`${left800(k)}번 더 팔면 레벨이 올라요`)}<br>${qa(T('팔아서 레벨을 두 번 올릴 때마다 전문 장비를 정해요'))}")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
for a,b in [("*tdT80()*(G.hy||1)","*dx803()*tdT80()*(G.hy||1)")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
i0=s.index("  W.push({t:'w',i:2,w:1,fc:1,");i1=s.index("return W.concat(L)}}",i0)
s=s[:i0]+"if(nv85()>2){const ok=G.jok.some(can802),p=pr804();W.push({t:'w',i:2,w:1,n:T('전문가 수업'),ic:s=>pk79('pH',s),d:S.xp?T('오늘 수업은 끝났어요'):ok?T('장비 하나가 고른 족보를 팔 때 한 번 더 발동해요'):T('점수 장비를 먼저 껴요'),p,b:{disabled:!!S.xp||!ok||G.coins<p,click:()=>les804()}})}"+s[i1:]
for a,b in [("if(j.sp===k&&!j.fk){if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'j',ji,o:o[0],v:o[1],C,M,rp:1})}","for(let q=(j.sp===k&&!j.fk?1:0)+(G.al5?1:0);q>0;q--){if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'j',ji,o:o[0],v:o[1],C,M,rp:1})}"),
 ("['m',T('섞기')],",""),
 ("T('미끼를 걸어 둔 채로 팔면 배율 x1.4'),()=>G.hb?","T('오늘 미끼를 썼으면 배율 x1.4'),()=>G.baitDay?"),
 ("<small class=\"nb68\" data-tip=\"${qa(T('내일 걸 미끼'))}|${qa(T('산 미끼는 다음 장날에 저절로 걸려요. 2개를 사면 섞여요.'))}||\">${LANG==='en'?'Next':T('내일')} ${[0,1].map(i=>nb[i]?cicon(nb[i],13):'<u></u>').join('')}</small>","<small>${G.cons.length}/${CMAX}</small>"),
 ("T('미끼를 캐스팅 2번 더, 섞은 미끼는 2번 더 써요')","T('미끼 하나로 물고기를 1마리 더 바꿔요')")]:
    if a not in s: print('no:',a)
    s=s.replace(a,b)
open(F,'w',encoding='utf-8').write(s)
