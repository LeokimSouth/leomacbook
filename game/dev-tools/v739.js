/* V739: fish traits, baits that stay on the hook, themed packs, gear duos and 4-piece sets */
const PK79={cSmall:0,cBig:1,cLong:2,cHard:3,cScent:4,cLure:5,cGlow:6,cGold:7,cTwin:8,cSpice:9,cMill:10,cHoney:11,cWeed:12,cAll:13,pF:14,pLow:15,pRoy:16,pSuit:17,pPair:18,pT:19,pM:20,pG:21,pB:22,pH:23,fat:24,hot:25,glass:26,roe:27,echo:28,rain:29,flock:30,drum:31};
function pk79(k,sz){const i=PK79[k],q=sz/96;return `<i class="pic ric2 pk79" style="width:${sz}px;height:${sz}px;background-size:${960*q}px ${384*q}px;background-position:-${i%10*sz}px -${(i/10|0)*sz}px"></i>`}
/* ---- traits: written on the fish in the pond (d.m), so they come back every day ---- */
const TR79={
 fat:{n:T('통통한'),d:T('팔면 값 +40')},
 hot:{n:T('매콤한'),d:T('팔면 배율 +5')},
 glass:{n:T('유리'),d:T('팔면 배율 x1.6. 대신 5번에 1번은 깨져서 사라져요')},
 roe:{n:T('알밴'),d:T('팔면 코인 +2')},
 echo:{n:T('메아리'),d:T('팔 때 한 번 더 세요')},
 rain:{n:T('무지개'),d:T('한 가족을 만들 때 모든 모양으로 쳐요')},
 flock:{n:T('떼쟁이'),d:T('낚으면 같은 숫자 물고기가 물속에 찾아와요')},
 drum:{n:T('북소리'),d:T('팔지 않고 어망에 들고 있으면 배율 x1.3')}};
const TK79=Object.keys(TR79),rt79=()=>TK79[Math.random()*TK79.length|0];
{const _d=dcard;dcard=function(d){const c=_d.apply(this,arguments);if(d&&d.m)c.m=d.m;return c}}
{const _h=cardHTML;cardHTML=function(x){let h=_h.apply(this,arguments);if(x&&x.m&&TR79[x.m]){const t=TR79[x.m];h=h.replace('</button>',`<span class="m79">${pk79(x.m,14)}</span></button>`).replace(/data-tip="([^"]*)"/,(m,a)=>{const p=a.split('|');p[3]=(p[3]?p[3]+'<br>':'')+qa(t.n+': '+t.d);return `data-tip="${p.join('|')}"`})}return h}}
{const _l=labels40;labels40=function(){_l.apply(this,arguments);const L=$('shl40');if(!L||!G||!G.shc)return;L.querySelectorAll('[data-s]').forEach(b=>{const c=G.shc[+b.dataset.s];if(c&&c.m&&!b.querySelector('.m79')){b.insertAdjacentHTML('beforeend',`<span class="m79">${pk79(c.m,14)}</span>`);const p=(b.dataset.tip||'|||').split('|');p[3]=qa(TR79[c.m].n+': '+TR79[c.m].d);b.dataset.tip=p.join('|')}})}}
function trait79(sel,C,M,S){const lr=lordRule();sel.forEach((x,i)=>{if(!x.m)return;const n=1+rep72(x,sel);
   if(x.m==='fat'){C+=40*n;S.push({k:'f',i,t:TR79.fat.n+' +'+40*n,C,M})}
   else if(x.m==='hot'){M+=5*n;S.push({k:'f',i,t:TR79.hot.n+' '+T('배율')+' +'+5*n,m:1,C,M})}
   else if(x.m==='glass'){M=+(M*1.6).toFixed(2);S.push({k:'f',i,t:TR79.glass.n+' x1.6',m:1,C,M})}});
  const H=(sel.net||(G&&G.net)||[]).filter(x=>x.m==='drum'&&!sel.includes(x)).length;if(H){const v=+(1.3**H).toFixed(2);M=+(M*v).toFixed(2);S.push({k:'r',n:TR79.drum.n+' x'+v,C,M})}
  return tideScore80(sel,C,M,S)}
{const _s=sell40;sell40=function(){const a=G&&G.score,L=G?G.sel.map(i=>G.net[i]).filter(Boolean):[],had=G&&G.sells,r=_s.apply(this,arguments);if(!G||G.sells===had)return r;
  let co=0;const br=[];L.forEach(x=>{if(x.m==='roe')co+=2;if(x.m==='glass'&&Math.random()<.2&&x.did&&G.deck.length>12){const i=G.deck.findIndex(d=>d.id===x.did);if(i>=0){G.deck.splice(i,1);br.push(TR(x.n))}}});
  if(co){G.coins+=co;setTimeout(()=>rec('coins',.5),900)}
  if(co||br.length){const n=document.querySelector('#panel .row .note');if(n)n.insertAdjacentHTML('beforeend',(co?` · <b class="gc79">${TR79.roe.n} ${T('코인')} +${co}</b>`:'')+(br.length?` · <b class="gb79">${T`${br.join(', ')} 깨짐`}</b>`:''))}
  return r}}
{const _l=land40;land40=function(){const c=F.next;if(c&&G&&G.v71){if(c.m==='flock'&&G.pile){const i=G.pile.findIndex(id=>{const d=dget(id),q=d&&C52I[d.n];return q&&q.r===c.r&&id!==c.did});if(i>=0){G.pile.unshift(G.pile.splice(i,1)[0]);setTimeout(()=>popText(F.bx||200,(F.by||150)-34,T('친구를 데려왔어요!'),'#8fe3ff'),900)}}
   bait79(c)}return _l.apply(this,arguments)};land=land40}
{const _r=rCard;rCard=function(){const d=_r.apply(this,arguments);if(Math.random()<.4&&C52I[d.n])d.m=rt79();return d}}
/* ---- baits: one on the hook at a time, for three casts; also counts as a piece of its set ---- */
const D79=(a,b)=>T('다음 3번 동안')+' '+a+(b?'. '+T`${b} 세트 +1`:'');
const HB79={
 cSmall:{n:T('빵가루 미끼'),s:'shape',suit:'small',a:T('● 물고기가 몰려오고, ●를 낚으면 값 +12')},
 cBig:{n:T('오징어 미끼'),s:'shape',suit:'big',a:T('■ 물고기가 몰려오고, ■를 낚으면 값 +12')},
 cLong:{n:T('지렁이 미끼'),s:'shape',suit:'long',a:T('◆ 물고기가 몰려오고, ◆를 낚으면 값 +12')},
 cHard:{n:T('새우 미끼'),s:'shape',suit:'hard',a:T('▲ 물고기가 몰려오고, ▲를 낚으면 값 +12')},
 cScent:{n:T('냄새 항아리'),s:'pair',a:T('어망과 같은 숫자 물고기가 몰려와요')},
 cLure:{n:T('반짝이 루어'),s:'star',a:T('낚는 물고기마다 ★이 1개 더 붙어요')},
 cGlow:{n:T('야광 찌'),s:'run',a:T('물속 카드의 숫자가 다 보여요')},
 cGold:{n:T('황금 미끼'),s:'trade',a:T('황금 물고기 1마리가 찾아오고, 낚을 때마다 코인 +1')},
 cMill:{n:T('좁쌀 미끼'),s:'low',a:T('숫자 1~5 물고기가 몰려오고, 낚으면 값 +12')},
 cHoney:{n:T('꿀 미끼'),s:'royal',a:T('J·Q·K 물고기가 몰려오고, 낚으면 값 +12')},
 cWeed:{n:T('물풀 다발'),s:'free',a:T('낚을 때마다 놓아주기 +1')},
 cAll:{n:T('만능 떡밥'),s:'*',a:T('하나라도 낀 세트마다 1개 더 낀 걸로 쳐요')}};
for(const k in HB79){const B=HB79[k];CONS[k]=Object.assign(CONS[k]||{},{n:B.n,d:B.s==='*'?D79(B.a):D79(B.a,SETS[B.s].n),h79:1});if(!CONS[k].b)CONS[k].b='rice'}
CONS.cTwin.n=T('쌍바늘');CONS.cTwin.d=T('다음에 낚는 물고기가 2마리가 돼요');
CONS.cSpice.n=T('비법 양념');CONS.cSpice.d=T('다음에 낚는 물고기에 특성 하나가 영영 붙어요');
const bset79=s=>{const h=G&&G.hb;if(!h||!HB79[h.k])return 0;const b=HB79[h.k];return b.s===s||b.s==='*'?1:0};
function want79(k){const B=HB79[k];if(!B)return null;if(B.suit)return q=>q.suit===B.suit;if(k==='cMill')return q=>q.r<=5;if(k==='cHoney')return q=>q.r>=11;if(k==='cScent'){const ns=new Set(G.net.filter(x=>!x.wild).map(x=>x.r));return ns.size?q=>ns.has(q.r):null}return null}
/* bring up to n matching fish to the front of the pile */
function front79(k,n){const f=want79(k);if(!f)return;if(!G.pile)G.pile=shufD(G.deck.map(d=>d.id));const a=[];for(let i=0;i<G.pile.length&&a.length<n;i++){const d=dget(G.pile[i]),q=d&&C52I[d.n];if(q&&f(q)){a.push(G.pile[i]);G.pile.splice(i--,1)}}G.pile.unshift(...a)}
useCons=function(i){if(phase!=='idle'||modalOn())return;const k=G.cons[i];if(!k)return;const C=CONS[k];
  if(C.map){G.hl[C.map]=hlv(C.map)+1;banner(T`${HANDS[C.map][0]} Lv${hlv(C.map)}!`,2)}
  else if(k==='cTwin')G.twin=1;
  else if(k==='cSpice')G.spc=1;
  else{if(k==='cScent'&&!G.net.length)return say(T('어망에 물고기가 있어야 써요.'));G.hb={k,n:3};
    if(want79(k)||k==='cGold'){retShc();front79(k,5);if(k==='cGold')G.lure='cGold';if(ST)ST.shOk=false}}
  if(!C.map)G.baitDay=(G.baitDay||0)+1;G.cons.splice(i,1);sfx.item();sparkles(CATPOS[G.area][0],CATPOS[G.area][1]-40,'#9ff0ff',14);say(T`${C.n} 사용! ${C.d}.`);render()};useItem=useCons;
{const _g=genShadows40;genShadows40=function(){if(G&&G.hb&&G.hb.n>0&&G.pile&&G.shc&&G.shc.length)front79(G.hb.k,1);return _g.apply(this,arguments)}}
{const _c=castLine40;castLine40=function(){const b=G&&G.casts,h=G&&G.hb;if(h&&h.n<=0&&phase==='idle')h.x=1;const r=_c.apply(this,arguments);if(G&&G.casts<b&&G.hb){if(G.hb.x)G.hb=null;else G.hb.n--}else if(h)delete h.x;return r};castLine=castLine40}
/* effect of the hooked bait (and spice) on the fish coming out */
function bait79(c){if(G.spc){G.spc=0;let k=rt79();c.m=k;const d=c.did&&G.deck.find(x=>x.id===c.did);if(d)d.m=k;setTimeout(()=>popText(F.bx||200,(F.by||150)-34,TR79[k].n+'!','#ffb48a'),900)}
  const h=G.hb;if(!h||h.x)return;const B=HB79[h.k],q=c.wild?null:c;
  if(q&&(B.suit?q.suit===B.suit:h.k==='cMill'?q.r<=5:h.k==='cHoney'?q.r>=11:false))c.fat=(c.fat||0)+12;
  if(h.k==='cLure')F.perf=Math.min(3,(F.perf||0)+1);if(h.k==='cGold'){G.coins++;sfx.coin()}if(h.k==='cWeed'&&relsMax()>0)G.rels++}
{const _s=startDay40;startDay40=function(){if(G){G.hb=null;G.spc=0}const r=_s.apply(this,arguments);return r}}
cPrice=k=>CONS[k].map?3:k==='cGold'||k==='cAll'?4:k==='cSpice'?3:2;
const BW79={cSmall:2,cBig:2,cLong:2,cHard:2,cScent:3,cLure:3,cGlow:3,cGold:2,cTwin:3,cSpice:3,cMill:3,cHoney:2,cWeed:2,cAll:1};
function rollBait79(not){const ks=Object.keys(BW79).filter(k=>!(not||[]).includes(k)),w=k=>BW79[k]*(HB79[k]&&HB79[k].s!=='*'&&setN(HB79[k].s)>0?2.2:1);let r=Math.random()*ks.reduce((a,k)=>a+w(k),0);for(const k of ks)if((r-=w(k))<=0)return k;return ks[0]}
{const _r=rollC;rollC=function(){return Math.random()<.55?rollBait79():(()=>{let k,g=20;do k=_r();while(!CONS[k].map&&g--);return k})()}}
cicon=(k,sz=28)=>PK79[k]!=null?pk79(k,sz):CONS[k].map?ricon('map',sz):bicon(CONS[k].b,sz);
consUI=function(){const el=$('items');if(!el)return;const show=phase==='idle'&&!modalOn();el.style.display=show?'':'none';if(!show)return;const h=G.hb,on=h?`<span class="hk79" style="--sc7:${HB79[h.k].s==='*'?'#ffd23f':SETS[HB79[h.k].s].c}" data-tip="${qa(T('걸어 둔 미끼')+' · '+CONS[h.k].n)}|${qa(CONS[h.k].d)}|${qa(h.n?T`${h.n}번 남았어요`:T('다음에 던질 때까지 남아 있어요'))}|">${cicon(h.k,22)}<b>${[1,2,3].map(i=>`<u${i<=h.n?' class="f"':''}></u>`).join('')}</b></span>`:'';
  el.innerHTML=`<span class="ih">${T('미끼')}</span>`+Array.from({length:CMAX},(_,i)=>{const k=G.cons[i];return k?`<button class="is" data-i="${i}" data-tip="${qa(CONS[k].n)}|${qa(CONS[k].d)}">${cicon(k,24)}</button>`:'<span class="is e"></span>'}).join('')+on+(G.twin?`<span class="hk79 s" data-tip="${qa(CONS.cTwin.n)}|${qa(CONS.cTwin.d)}">${cicon('cTwin',22)}</span>`:'')+(G.spc?`<span class="hk79 s" data-tip="${qa(CONS.cSpice.n)}|${qa(CONS.cSpice.d)}">${cicon('cSpice',22)}</span>`:'');
  el.querySelectorAll('.is[data-i]').forEach(b=>b.onclick=e=>{e.stopPropagation();useCons(+b.dataset.i)})};itemsUI=consUI;
/* ---- packs ---- */
Object.assign(PACKS,{
 pLow:{n:T('꼬마 꾸러미'),d:T('숫자 1~5 물고기 5마리 중 2마리를 골라요'),p:3,s:'low'},
 pRoy:{n:T('왕실 꾸러미'),d:T('J·Q·K 물고기 5마리 중 2마리를 골라요'),p:4,s:'royal'},
 pSuit:{n:T('떼 꾸러미'),d:T('모양이 모두 같은 물고기 5마리 중 2마리를 골라요'),p:3,s:'shape'},
 pPair:{n:T('짝꿍 꾸러미'),d:T('숫자가 모두 같은 물고기 5마리 중 2마리를 골라요'),p:4,s:'pair'},
 pM:{n:T('특성 꾸러미'),d:T('특성 3개 중 1개를 골라 내 물고기 2마리에 붙여요'),p:3},
 pB:{n:T('미끼 꾸러미'),d:T('미끼 4개 중 2개까지 골라 가져요'),p:3},
 pH:{n:T('족보 꾸러미'),d:T('족보 지도 3장 중 1장을 골라 바로 배워요'),p:3}});
PACKS.pF.d=T('물고기 5마리 중 2마리를 골라요. 특성이 붙어 있기도 해요');
const PW79={pF:3,pLow:2,pRoy:2,pSuit:2,pPair:2,pT:3,pM:4,pG:2,pB:3,pH:3};
rollPacks=function(){const out=[],ks=Object.keys(PW79);while(out.length<3){const w=k=>PW79[k]*(PACKS[k].s&&setN(PACKS[k].s)>0?2.5:1);let r=Math.random()*ks.reduce((a,k)=>a+w(k),0),i=0;for(;i<ks.length-1&&(r-=w(ks[i]))>0;i++);out.push(ks.splice(i,1)[0])}return out};
let PT79='pF';
function themed79(k){const id=()=>'d'+(++CID)+'_'+(Math.random()*1e6|0),mk=(s,r)=>{const d={id:id(),n:C52[s][r-1],fat:0};if(Math.random()<.4)d.m=rt79();return d},R=()=>SK[Math.random()*4|0],best=()=>{const n={};G.deck.forEach(d=>{const q=C52I[d.n];if(q)n[q.suit]=(n[q.suit]||0)+1});return SK.slice().sort((a,b)=>(n[b]||0)-(n[a]||0))[Math.random()<.6?0:Math.random()*4|0]},s0=best(),r0=1+(Math.random()*13|0);let i=0;
  return k==='pLow'?()=>mk(R(),1+(Math.random()*5|0)):k==='pRoy'?()=>mk(R(),11+(Math.random()*3|0)):k==='pSuit'?()=>mk(s0,1+(Math.random()*13|0)):()=>mk(SK[i++%4],r0)}
{const _p=packOpen;packOpen=function(k,done){PT79=k;
  if(PACKS[k].s){const keep=rCard;rCard=themed79(k);try{return _p.call(this,'pF',done)}finally{rCard=keep}}
  const back=m=>done(m),grid=(h,sub,L)=>{modal(`<h2>${h}</h2><p class="note pkn">${sub}</p><div class="sh4g pkt">${L}</div><div class="row"><span></span><button class="ghost" id="pkSkip">${T('고르지 않기')}</button></div>`);$('pkSkip').onclick=()=>back()};
  if(k==='pM'){const L=TK79.slice().sort(()=>Math.random()-.5).slice(0,3);grid(PACKS.pM.n,T('1개를 골라 물고기 2마리에 붙여요'),L.map((m,i)=>`<div class="sh4 t">${pk79(m,40)}<div><b>${TR79[m].n}</b><p>${TR79[m].d}</p></div><button data-pm="${i}">${T('고르기')}</button></div>`).join(''));
    document.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const m=L[+b.dataset.pm];deckPick(2,TR79[m].n+' · '+TR79[m].d,ds=>{if(!ds.length)return back();ds.forEach(d=>d.m=m);sfx.lvl();back(T`${TR79[m].n} 특성을 ${ds.length}마리에 붙였어요!`)},()=>back())});return}
  if(k==='pB'){const L=[];while(L.length<4)L.push(rollBait79(L));let got=0;const draw=()=>{const room=CMAX-G.cons.length;grid(PACKS.pB.n,T('2개까지 골라 가져요')+` (${got}/2) · `+T`미끼 칸 ${G.cons.length}/${CMAX}`,L.map((m,i)=>m?`<div class="sh4 c">${pk79(m,36)}<div><b>${CONS[m].n}</b><p>${CONS[m].d}</p></div><button data-pm="${i}" ${room<=0?'disabled':''}>${room<=0?T('자리 없음'):T('고르기')}</button></div>`:`<div class="sh4 sold">${T('가졌어요')}</div>`).join(''));$('panel').querySelector('.pkt').classList.add('q4');if(got)$('pkSkip').textContent=T('다 골랐어요');
     document.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pm;G.cons.push(L[i]);L[i]=null;got++;sfx.item();if(got>=2)return back(T('미끼를 챙겼어요!'));draw()})};return draw()}
  if(k==='pH'){const H=['hi','p1','p2','t3','st','fl','fh','k4','sf'].sort(()=>Math.random()-.5).slice(0,3);grid(PACKS.pH.n,T('1장을 골라 바로 배워요'),H.map((m,i)=>`<div class="sh4 c">${ricon('map',36)}<div><b>${HANDS[m][0]}</b><p>${T`레벨 ${hlv(m)} → ${hlv(m)+1}`}<br>${T('값')} +${HUP[m][0]}, ${T('배율')} +${HUP[m][1]}</p></div><button data-pm="${i}">${T('고르기')}</button></div>`).join(''));
    document.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const m=H[+b.dataset.pm];G.hl[m]=hlv(m)+1;sfx.lvl();back(T`${HANDS[m][0]} 레벨 ${hlv(m)}!`)});return}
  return _p.apply(this,arguments)}}
/* ---- duos: two pieces that do something together; the 4th piece of a set bends a rule ---- */
const DU79=[
 ['gFaceA','gTiny',T('꼬마 임금'),T('숫자 1~5 물고기마다 배율 +3'),c=>['m',3*c.EX.filter(isL72).length]],
 ['jPair','gStarR',T('쌍둥이 별'),T('같은 숫자 물고기가 모두 ★이면 배율 x1.5'),c=>{const p=c.sel.filter(x=>!x.wild&&c.sel.filter(y=>y.r===x.r).length>1);return p.length&&p.every(x=>x.pf>0)?['x',1.5]:0}],
 ['gStair','gMidR',T('계단 오르기'),T('줄줄이를 팔면 값 +120'),c=>c.k==='st'||c.k==='sf'?['c',120]:0],
 ['gSmear','jFlush',T('물감 놀이'),T('한 가족을 팔면 배율 +8'),c=>c.k==='fl'||c.k==='sf'?['m',8]:0],
 ['gRelR','jRel',T('가벼운 이별'),T('남은 놓아주기마다 배율 x1.1'),()=>G.rels>0?['x',+(1.1**Math.min(8,G.rels)).toFixed(2)]:0],
 ['jLast','gKing',T('임금님 행차'),T('마지막 판매에 K가 있으면 배율 x1.5'),c=>G.sells<=1&&c.sel.some(x=>x.r===13)?['x',1.5]:0],
 ['jBank','gCoinL',T('부자 되는 법'),T('코인이 20개 이상이면 배율 x1.4'),()=>G.coins>=20?['x',1.4]:0],
 ['gTune','gGlove',T('손끝 감각'),T('모아 둔 손맛 ✦마다 배율 +3'),()=>G.tas?['m',3*G.tas]:0],
 ['jOne','gLight',T('혼자 걷기'),T('1마리만 팔면 배율 x2'),c=>c.sel.length===1?['x',2]:0],
 ['gFull','jFhG',T('만선의 꿈'),T('세 마리+한 쌍을 팔면 값 +80'),c=>c.k==='fh'?['c',80]:0],
 ['jBaitB','gNewB',T('미끼 장인'),T('미끼를 걸어 둔 채로 팔면 배율 x1.4'),()=>G.hb?['x',1.4]:0],
 ['jHead','jSmall',T('작은 대장'),T('맨 왼쪽이 ●이면 배율 +6'),c=>c.sel[0]&&c.sel[0].suit==='small'?['m',6]:0],
 ['jThick','jLow',T('돌덩이 주먹'),T('값이 200 이상이면 배율 x1.3'),c=>c.C>=200?['x',1.3]:0],
 ['gStepR','jBook',T('물길 기록'),T('5마리 숫자가 모두 다르면 배율 x1.3'),c=>c.sel.length===5&&new Set(c.sel.map(x=>x.r)).size===5?['x',1.3]:0],
 ['gGoldP','jGuest',T('황금 손님'),T('황금 물고기를 팔 때마다 배율 x1.5'),c=>{const n=c.sel.filter(x=>x.wild).length;return n?['x',+(1.5**n).toFixed(2)]:0}],
 ['gRelC','jSlim',T('조용한 물가'),T('낚시터가 45마리 이하이면 배율 x1.4'),()=>G.deck.length<=45?['x',1.4]:0]];
const D479={
 star:[T('★이 모두 8개 이상이면 배율 x1.5'),(s,k)=>s.reduce((a,x)=>a+Math.min(3,x.pf||0),0)>=8?1.5:0],
 low:[T('숫자 1~5만 3마리 이상 팔면 배율 x1.8'),s=>s.length>=3&&s.every(isL72)?1.8:0],
 royal:[T('J·Q·K마다 배율 x1.15'),s=>{const n=s.filter(isF72).length;return n?+(1.15**n).toFixed(2):0}],
 pair:[T('세 마리 이상 같은 숫자면 배율 x1.6'),s=>maxSame(s)>=3?1.6:0],
 shape:[T('한 가족을 팔면 배율 x1.8'),(s,k)=>k==='fl'||k==='sf'?1.8:0],
 run:[T('줄줄이를 팔면 배율 x2'),(s,k)=>k==='st'||k==='sf'?2:0],
 trade:[T('코인이 15개 이상이면 배율 x1.5'),()=>G.coins>=15?1.5:0],
 free:[T('남은 놓아주기마다 배율 x1.15'),()=>G.rels>0?+(1.15**Math.min(6,G.rels)).toFixed(2):0]};
for(const s in D479)SETS[s].d4=D479[s][0];
const duoOn=(L)=>DU79.filter(d=>{const J=L||G.jok;return J.some(j=>j.k===d[0])&&J.some(j=>j.k===d[1])});
function duo79(sel,k,C,M,S){for(const s in D479)if(setN(s)>=4){const v=D479[s][1](sel,k);if(v){M=+(M*v).toFixed(2);S.push({k:'r',n:SETS[s].n+' 4/4 x'+v,C,M})}}
  duoOn().forEach(d=>{const o=d[4]({sel,k,C,M,EX:ex72(sel)});if(!o||!o[1])return;if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'r',n:d[2]+' '+(o[0]==='c'?T('값')+' +'+o[1]:o[0]==='m'?T('배율')+' +'+o[1]:'x'+o[1]),C,M})});return [C,M]}
/* found duos are remembered; the shop marks a piece that completes one */
function seen79(){META.duo=META.duo||{};let nw=null;duoOn().forEach(d=>{const id=d[0]+d[1];if(!META.duo[id]){META.duo[id]=1;nw=d}});if(nw)saveMeta();return nw}
{const _s=shop40;shop40=function(){if(G)G.hb=null;const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop)return r;
  document.querySelectorAll('#panel [data-bj]').forEach(b=>{const k=G.shop.j[+b.dataset.bj],c=b.closest('.sh4');if(!k||!c||c.querySelector('.du79'))return;const o=duoOn(with78(k)).find(d=>d[0]===k||d[1]===k);if(o)c.insertAdjacentHTML('beforeend',`<span class="du79">${T('궁합!')}</span>`)});
  const n=seen79();if(n){sfx.star(3);const P=$('panel');P.insertAdjacentHTML('beforeend',`<div class="setup7" style="--sc7:#e8842a;top:62%"><b>${T('궁합 발견')} · ${n[2]}</b><span>${n[3]}</span></div>`);const e=P.lastElementChild;setTimeout(()=>e.remove(),2800)}return r}}
function duoHTML79(){const D=META.duo||{};const on=new Set(duoOn());return `<p class="ft78" style="margin:0 2px 5px!important">${T('특정한 장비 두 개를 함께 끼면 궁합이 생겨요. 직접 찾아보세요.')} (${DU79.filter(d=>D[d[0]+d[1]]).length}/${DU79.length})</p><div class="dg79">${DU79.map(d=>{const f=D[d[0]+d[1]];return `<div class="dc79${on.has(d)?' on':''}${f?'':' q'}"><span>${gear78(d[0],26)}<b>+</b>${gear78(d[1],26)}</span><div><b>${f?d[2]:'???'}</b><p>${f?d[3]:''}</p></div></div>`}).join('')}</div>`}
{const st=document.createElement('style');st.textContent=`
.pk79{background-image:url(art/pack.webp);background-repeat:no-repeat;display:inline-block;flex:none}
#game .m79{position:absolute;left:0;bottom:11px;width:14px;height:14px;z-index:3;pointer-events:none;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff);line-height:0}#game .fc{position:relative}#shl40 .fc{position:absolute}#shl40 .fc .m79{bottom:3px;left:2px}#panel .gc79{color:#b8860b;font-weight:400}#panel .gb79{color:#2a7f96;font-weight:400}
.hk79{position:relative;width:26px;height:28px;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--sc7,#c97a2a) 45%,#2a1a10);border:1px solid var(--sc7,#c97a2a);margin-left:4px;box-sizing:border-box}.hk79 b{position:absolute;left:3px;right:3px;bottom:1px;display:flex;gap:1px}.hk79 u{flex:1;height:3px;background:#0008}.hk79 u.f{background:#ffe14d}
#panel .pkt.q4{grid-template-columns:repeat(4,minmax(0,1fr))}
.du79{position:absolute!important;left:-3px;top:-9px;font:9px/11px 'Galmuri9',sans-serif;color:#fff;background:#e8842a;padding:0 4px;border:1px solid #fff;z-index:3;pointer-events:none;animation:stg7 .8s infinite alternate;--sc7:#e8842a}
.dg79{display:grid;grid-template-columns:1fr 1fr;gap:2px 6px}.dc79{display:flex;gap:6px;align-items:center;height:28px;background:#fffaf0;border:1px solid #dcc49a;padding:0 5px;box-sizing:border-box;overflow:hidden}.dc79.on{background:#ffeeb8;border-color:#e8842a}.dc79>span{display:flex;align-items:center;gap:1px;flex:none}.dc79>span b{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50}.dc79.q .g78i{filter:brightness(0) opacity(.35)}.dc79>div{min-width:0;flex:1}.dc79>div b{display:block;font:10px/12px 'Galmuri9',sans-serif;color:#7a4426}#panel .dc79 p{margin:0;font:9px/11px 'Galmuri9',sans-serif;color:#6a4a30;white-space:nowrap}
#game:has(#modal.on) #lbs77{visibility:hidden}#panel.shopC .sh4g:has(.du79){margin-top:8px!important}#panel .cxm{margin-top:12px!important}#panel #slog{margin:8px 0 12px!important;min-height:16px}
`;document.head.appendChild(st)}
