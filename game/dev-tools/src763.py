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

r("G.jok.splice(G.jok.indexOf(o),1)}}G.jok.push({k});","G.jok.splice(G.jok.indexOf(o),1);G.her63=o}}G.jok.push({k});")
r("G.jok.splice(G.jok.indexOf(o),1)}G.jok.push({k:k2});","G.jok.splice(G.jok.indexOf(o),1);G.her63=o}G.jok.push({k:k2});")
r("G.jok.splice(G.jok.indexOf(o),1)}G.jok.push(v.fk?","G.jok.splice(G.jok.indexOf(o),1);if(!v.fk)G.her63=o}G.jok.push(v.fk?")
r("if(o)G.jok.splice(G.jok.indexOf(o),1);G.jok.push({k:v.j})","if(o){G.jok.splice(G.jok.indexOf(o),1);G.her63=o}G.jok.push({k:v.j})")
r("sel=idx.map(i=>G.net[i]),R=score40(sel);const from=idx.map(i=>{const e=document.querySelector(`#hcards","sel=idx.map(i=>G.net[i]),R=score40(sel),CT=G.v71?ct63(sel,R):null;const from=idx.map(i=>{const e=document.querySelector(`#hcards")
r("if(G.score>=tg){sfx.fan();flash('#ffd23f');shake()}};\n  at(t+150","if(G.score>=tg){sfx.fan();flash('#ffd23f');shake()}cont63(CT,R.total)};\n  at(t+150")
r("""+${pig}</span></div>`:''}
    <div class="tot">""","""+${pig}</span></div>`:''}${G.v71?mvp63():''}
    <div class="tot">""")
r("sellbig win fail","sellbig evolve legend bottle win fail");r("SFXN='splash","SFXN='gulp evo cork legend splash")
r("1+[.6,.25,.15][Math.min(2,rd)]*k","1+[.6,.4,.3][Math.min(2,rd)]*k")
r("TGTR[2]*(1+.1*G.area)*3.5:","TGTR[2]*(1+.1*G.area)*(3.5+(META.rank||0)):")
r("TGTR[2]*(1+.1*a)*3.5*","TGTR[2]*(1+.1*a)*(3.5+(META.rank||0))*")
r("${G.v71?T('열어서 골라요'):T('낚시터 가꾸기')} · ${G.deck.length}${T('마리')}","${G.v71?T('열어서 골라요'):T('낚시터 가꾸기')+' · '+G.deck.length+T('마리')}")
r("XPN74=3;","XPN74=4;")
r("<span>${T('보상')}</span>${[0,1,2].map(","<span>${T('보상')}</span>${[0,1,2,3].map(")
r("물고기 3마리마다 하나를 골라요. ★★★나 덤은 하나 더 쳐요.","물고기 4마리마다 하나를 골라요. ★★★나 덤은 하나 더 쳐요.",s.count("물고기 3마리마다 하나를 골라요. ★★★나 덤은 하나 더 쳐요."))
r("G.shc.filter(c=>c.ev).length<2&&Math.random()<.34+.14*U4('rider')","G.shc.filter(c=>c.ev).length<1&&Math.random()<.2+.1*U4('rider')")
r("G.bnAt!==G.casts&&(G.bxp||0)<XPN74&&","G.bnAt!==G.casts&&((G.bxp||0)<XPN74-1||G.casts<3)&&(G.bxp||0)<XPN74&&")
open(F,'w',encoding='utf-8').write(s)

# v1.14: baits last six casts and give +20; tree texts for pond works
s=open(F,encoding='utf-8').read()
import re
r("G.hb={k,n:3};","G.hb={k,n:6};")
r("if(m==='dough')h.n=6;","if(m==='dough')h.n=10;")
r("h.n=Math.min(6,h.n+U4('bcast')+x)","h.n=Math.min(12,h.n+U4('bcast')+x)")
r("w.replace('3',3+U4('bcast'))","w.replace('6',6+U4('bcast'))")
r("const w=T('다음 3번 동안')","const w=T('다음 6번 동안')");r("T('다음 3번 동안')+' '+a","T('다음 6번 동안')+' '+a")
r('"다음 3번 동안":"Next 3 casts:"','"다음 6번 동안":"Next 6 casts:"')
r("만능 떡밥에 아무거나 섞어요. 3번이 아니라 6번 써요","만능 떡밥에 아무거나 섞어요. 6번이 아니라 10번 써요",2);r("Lasts 6 casts, not 3","Lasts 10 casts, not 6")
s,n=re.subn(r"([●■◆▲][를을] 낚으면|몰려오고, 낚으면) 값 \+12",r"\1 값 +20",s);assert n==12,n
s,n=re.subn(r"get \+12 value(\"| when caught)",r"get +20 value\1",s);assert n==6,n
r("(k==='cMill'?q.r<=5" if False else "h.k==='cHoney'?q.r>=11:false))c.fat=(c.fat||0)+12;","h.k==='cHoney'?q.r>=11:false))c.fat=(c.fat||0)+20;")
r("n:T('꾸러미 단골'),d:T('꾸러미 값 -1 코인')","n:T('공사 단골'),d:T('낚시터 공사 값 -1 코인')")
r("d:T('꾸러미마다 첫 다시 섞기는 공짜')","d:T('낚시터 공사가 물고기를 더 많이 바꿔요')")
open(F,'w',encoding='utf-8').write(s)

# v1.14b: big sale show, readable numbers
s=open(F,encoding='utf-8').read()
r("e.textContent=`${R.chips} × ${R.mult} = ${R.total}`;sfx.cash();const b=$('sBar')","if(R.chips!=null){bump($('sC'),R.chips);bump($('sM'),R.mult)}boom69(e,R,tg,()=>{sfx.cash();const b=$('sBar')")
r("if(G.score>=tg){sfx.fan();flash('#ffd23f');shake()}cont63(CT,R.total)};","if(G.score>=tg&&R.total<1e4){sfx.fan();flash('#ffd23f');shake()}cont63(CT,R.total)})};")
a="const bump=(e,v)=>{if(!e)return;e.querySelector('span').textContent=v;"
assert s.count(a)==2;i=s.rindex(a);s=s[:i]+a.replace("textContent=v;","textContent=typeof v==='number'?m69(v):v;if(e.id==='sM'){e.classList.toggle('h1',v>=50&&v<300);e.classList.toggle('h2',v>=300)}")+s[i+len(a):]
r("else if(s.k==='r'){logT(s.n);bump($('sM'),s.M)","else if(s.k==='r'){logT(s.n);bump($('sC'),s.C);bump($('sM'),s.M)")
for a,b in (("${target()}","${n57(target())}"),("${G.score} /","${n57(G.score)} /"),("${G.score-R.total} / ${tg}","${n57(G.score-R.total)} / ${n57(tg)}"),(" / ${tg}`"," / ${n57(tg)}`"),("Math.max(0,tg-G.score):G.score} / ${tg}</span>","n57(Math.max(0,tg-G.score)):n57(G.score)} / ${n57(tg)}</span>"),("$('sRent').textContent=target()","$('sRent').textContent=n57(target())"),("<span class=\"cc\">${R.chips}</span>×<span class=\"mm\">${R.mult}</span> = <b>${R.total}</b>","<span class=\"cc\">${n57(R.chips)}</span>×<span class=\"mm\">${m69(R.mult)}</span> = <b>${n57(R.total)}</b>"),("</b> ${B.R.total} · ","</b> ${n57(B.R.total)} · "),("<span>${G.best||0}</span>","<span>${n57(G.best||0)}</span>")):
    print(a[:40],s.count(a));assert s.count(a)>0;s=s.replace(a,b)
r("*rkM56(META.rank||0,G.final?2:G.round||0)*tdT80()","*rkM56(META.rank||0,G.final?2:G.round||0)*tdT80()*(G.hy||1)")
r("sum=base+ls+it+pig+lc;","sum=base+ls+it+pig+lc+(G.v71?hyC69():0);")
r("${G.v71?mvp63():''}","${G.v71?hyR69()+mvp63():''}")
r("VOXN='duel2","VOXN='m5 m6 m7 m8 duel2");r("SFXN='gulp","SFXN='boom riser gulp")
open(F,'w',encoding='utf-8').write(s)

s=open(F,encoding='utf-8').read();r("const TGTR=[500,3500,12000];","const TGTR=[500,5500,32000,65000];");open(F,'w',encoding='utf-8').write(s)

s=open(F,encoding='utf-8').read();n=s.count("지금 쓰면 3번 더 써요");assert n>=2,n;s=s.replace("지금 쓰면 3번 더 써요","지금 쓰면 6번 더 써요")
open(F,'w',encoding='utf-8').write(s)

s=open(F,encoding='utf-8').read()
for a,b in [("!s.some(c=>!c.wild&&(c.r0||c.r)>=11)","!s.some(c=>!c.wild&&c.r>=11)"),("${R.od?'✗ '+T('주문과 달라요'):","${R.od?'✗ '+T`주문은 ${odName({L:G.od.L.filter(r=>!od50[r.t].ok(r,s,R.k))})}`:")]:
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open(F,'w',encoding='utf-8').write(s)

s=open(F,encoding='utf-8').read();assert s.count("<label>${T('목소리')}<input")==1;s=s.replace("<label>${T('목소리')}<input","<label>${T('말소리')}<input");open(F,'w',encoding='utf-8').write(s)

s=open(F,encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
R("if(G.v71&&lr!==-1&&(G.round||0)>=2)return spotWin40();","if(G.v71&&lr!==-1&&G.vy&&!G.rem)return lord72();if(G.v71&&lr!==-1&&(G.round||0)>=2)return spotWin40();")
R("G.v71?TGTR[2]*(1+.1*G.area)*(3.5+(META.rank||0))","G.v71?(G.vy?TGTR[3]*(3.6+(META.rank||0)):TGTR[2]*(1+.1*G.area)*(3.5+(META.rank||0)))")
R("G.v71?TGTR[G.round||0]*(1+.1*G.area*((G.round||0)+1)/3)","G.v71?TGTR[G.round||0]*(G.vy?1:1+.1*G.area*((G.round||0)+1)/3)")
R("days=G.final?9+","days=G.final?(G.vy?10:9)+")
R("days=G.rem?1:G.final?9+","days=G.rem?1:G.final?(G.vy?10:9)+")
R("el.textContent=Math.round(to*(1-Math.pow(1-k,3)))","el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US')");R("const spChip83=","let spChip83=");R("const dadOpen59=","let dadOpen59=")
R("${(G.round||0)+1}/3라운드","${(G.round||0)+1}/4구간")
R("${T('3라운드 · 장날 9번')}","${T('갈림길을 지나 바다의 아빠에게')}")
R("function lose72(t){const q=Q72;if(q.ev)","function lose72(t){const q=Q72;q.bad=1;if(q.ev)")
R("if(F.prog>=100){F.prog=100;const st=(F.hookG===2?1:0)+F.perf;\n    if((t>=2||st===2)&&st<3){q.ev=null;q.air=0;q.fin={t0:now,k:0};",
"""if(F.prog>=100){F.prog=100;let st=(F.hookG===2?1:0)+F.perf,sw=0;
    /* a fish landed before it could make its move is a star too, so a strong rod never costs stars; every fish gets the landing blow */
    if(!q.bad&&st<3&&(q.ev||!F.perf)){F.perf++;st++;sw=1;sfx.star(Math.min(4,F.perf));sparkles(s2w(q.x,q.y).x,s2w(q.x,q.y).y,'#fff6c8',10);q.burst.push({x:q.x,y:q.y,t:0,c:0xffe14d});if(st>=3)pop72(q.x,q.y-40,T('날쌔다!')+' '+'★'.repeat(st),'#ffe14d')}
    if(st<(q.cap||3)){q.ev=null;q.air=0;q.fin={t0:now,k:0,sw:sw?st:0};""")
R("s=T('딱 맞을 때 탭!');cl='#ffe14d'","s=(q.fin.sw?T('날쌔다!')+' '+'★'.repeat(q.fin.sw)+'\\n':'')+T('딱 맞을 때 탭!');cl='#ffe14d'")
R("잘 받아칠수록 카드에 <b>★</b>이 붙어요 (최대 3개, 하나에 값 +6, ★★★는 배율 x1.2).","잘 받아치거나, 물고기가 움직이기 전에 재빨리 낚으면 카드에 <b>★</b>이 붙어요 (최대 3개, 하나에 값 +6, ★★★는 배율 x1.2).",s.count("잘 받아칠수록 카드에 <b>★</b>이 붙어요 (최대 3개, 하나에 값 +6, ★★★는 배율 x1.2)."))
R("Good answers add <b>★</b>","Good answers, or landing it before it moves, add <b>★</b>",s.count("Good answers add <b>★</b>"))
R("transform:translateX(-50%);white-space:nowrap;font:400 15px/18px 'Galmuri14'","transform:translateX(-50%);white-space:pre;text-align:center;font:400 15px/18px 'Galmuri14'")
R("up=q.fin?q.y-q.R*2-26:","up=q.fin?q.y-q.R*2-26-(q.fin.sw?18:0):")
import re as _re
s,_n=_re.subn(r"TGTR=\[[0-9,]+\]","TGTR=[500,9000,66000,150000]",s);assert _n>=1,_n
R("*tdT80()*(G.hy||1));","*tdT80()*(G.hy||1)*(G.deep?deepX():1));")
R("(G.v71?G.round:G.area)+1+'-'+(G.day+1)}</b>`","(G.deep&&!G.final?T('먼바다')+' '+G.deep:(G.v71?G.round:G.area)+1+'-'+(G.day+1))}</b>`")
R("${G.v71&&!G.final?T`${(G.round||0)+1}/4구간`","${G.v71&&!G.final?(G.deep?T`먼바다 ${G.deep}번째`:T`${(G.round||0)+1}/4구간`)")
R("if(d<2)G.day=d+1;else{G.day=0;","if(G.deep){}else if(d<2)G.day=d+1;else{G.day=0;")
R("if(dad)L.push([T('아빠를 이겼다!'),60]);","if(dad)L.push([T('아빠를 이겼다!'),60]);if(G.deepW){const a=L.pop(),b=L.pop();L.push([a[0],a[1]+b[1]],[T`먼바다 ${G.deepW}곳`,G.deepW*15])}")
R("d.k==='dad'?T('아빠를 이겼다!')","d.dp?T`먼바다 ${d.dp}곳`:d.k==='dad'?T('아빠를 이겼다!')")
R("""style="--sc7:${SETS[s].c}" data-tip="${setTip(s)}">${SETS[s].n} ${Math""","""style="--sc7:${SETS[s].c}" data-fs="${s}" data-tip="${setTip(s)}">${SETS[s].n} ${Math""")
R("""style="--sc7:${SETS[s].c}" data-tip="${setTip(s)}"><b>""","""style="--sc7:${SETS[s].c}" data-fs="${s}" data-tip="${setTip(s)}"><b>""")
R("""let n=x.m==='echo'?1:0;""","""let n=(x.m==='echo'?1:0)+rep83(x,sel);""")
R("""return n+(n&&J.some(j=>j.k==='gMix')?1:0)""","""return n+(n?st83(J)+U4('set'):0)+(n&&J.some(j=>j.k==='gMix')?1:0)""")
R("const rkM56=(k,rd)=>1+[.6,.4,.3][Math.min(2,rd)]*k;","const rkM56=(k,rd)=>[1.6,2.2,3][Math.min(2,rd)]**k;")
R("a=rkM56(i,2),b=rkM56(i,0),f=x=>+x.toFixed(2)","a=rkM56(i,0),b=rkM56(i,2),f=x=>x<10?+x.toFixed(1):Math.round(x)")
R("up4:{},tree:{},rkW","up4:{},tree:{},t84:1,rkW")
R("*(G.deep?deepX():1));","*(G.deep?deepX():1)*(nv85()?1:.6));")
R("if(!G.final&&G.cons&&G.cons.length<CMAX){const L=['cSmall'","if(!G.final&&nv85()>1&&G.cons&&G.cons.length<CMAX){const L=['cSmall'")
R("['s',T('내 세팅')],","['s',T('내 세팅')],['g',T('장비 족보')],")
R("TAB78==='m'?mixHTML84()","TAB78==='g'?ghHTML86():TAB78==='m'?mixHTML84()")
R("else if(s.k==='r'){logT(s.n);bump($('sC'),s.C);bump($('sM'),s.M);sfx.stamp()}","else if(s.k==='r'){logT(s.gh?T('장비 족보'):s.n);bump($('sC'),s.C);if(s.gh){sale88(s.gh);at0(420,()=>bump($('sM'),s.M))}else{bump($('sM'),s.M);sfx.stamp()}}")
R("t+=s.k==='f'?150:s.k==='j'?360:320})","t+=s.gh?1000:s.k==='f'?150:s.k==='j'?360:320})")
R("at=(d,f)=>TM.push(setTimeout(()=>{if(!done)f()},d));\n  R.steps.forEach((s,n)=>{at(t,()=>{\n    if(s.k==='h')","at=(d,f)=>TM.push(setTimeout(()=>{if(!done)f()},d)),at0=at;\n  R.steps.forEach((s,n)=>{at(t,()=>{\n    if(s.k==='h')")
open(F,'w',encoding='utf-8').write(s)
