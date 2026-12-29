/* V738: every gear is a drawn thing you wear; the hands window and "my setup" window show what the current setup is worth */
const GN78={
 jMoon:T('새벽 이슬 모자'),
 jCast:T('구름 모자'),
 jBook:T('낚시 일기 모자'),
 jSchool:T('물고기 떼 모자'),
 jMain:T('단골 모자'),
 jGuest:T('손님맞이 모자'),
 gCompass:T('나침반 모자'),
 gPlainH:T('밀짚모자'),
 gLens:T('맑은 안경'),
 gStackH:T('숫자 수집 모자'),
 gCrownH:T('임금님 모자'),
 jRich:T('두툼한 지갑 조끼'),
 jPurse:T('코인 주머니 조끼'),
 jTrade:T('흥정꾼 조끼'),
 jBank:T('복리 통장 조끼'),
 jCoupon:T('손질 쿠폰 조끼'),
 jPig:T('돼지 저금통 조끼'),
 gMono:T('한 색 조끼'),
 gSpare:T('손맛 저금통 조끼'),
 gSchoolV:T('떼 지어 조끼'),
 gRelC:T('배웅 조끼'),
 jOne:T('외톨이 장갑'),
 jCopy:T('거울 장갑'),
 jHead:T('선두 장갑'),
 jTail:T('꼬리 지느러미 장갑'),
 jThick:T('두꺼운 비늘 장갑'),
 gOdd:T('홀짝 장갑'),
 gFull:T('만선 그물 장갑'),
 gGlove:T('손맛 장갑'),
 gSmallN:T('피라미 그물 장갑'),
 gFaceA:T('임금님 장갑'),
 gMix:T('모둠 장갑'),
 jRel:T('깃털 바지'),
 jSlim:T('맑은 물 바지'),
 jCut:T('방생 기념 바지'),
 jRelM:T('작별 편지 바지'),
 jNet:T('큰 어망 바지'),
 gStair:T('계단 무늬 바지'),
 gGoldP:T('황금 비늘 바지'),
 gPairP:T('짝짝이 바지'),
 jFive:T('만선 장화'),
 jLeft:T('여유 슬리퍼'),
 jLast:T('노을 장화'),
 jSeq:T('단골 장화'),
 jFarm:T('양식장 장화'),
 gLowB:T('조약돌 장화'),
 gLight:T('가벼운 샌들'),
 gNewB:T('새 식구 장화'),
 gStarS:T('별똥 장화'),
 gSmear:T('번진 장화'),
 gSkip:T('징검 장화'),
 jSmall:T('송사리 낚싯대'),
 jBig:T('거인의 낚싯대'),
 jLong:T('장어 낚싯대'),
 jHard:T('게 집게 낚싯대'),
 jOdd:T('홀수 낚싯대'),
 jLow:T('조약돌 낚싯대'),
 jWhet:T('살찐 낚싯대'),
 gAce:T('외톨이 바늘 낚싯대'),
 gTooth:T('황금 이빨 낚싯대'),
 gStarR:T('별빛 낚싯대'),
 gStepR:T('물결 낚싯대'),
 gCoinR:T('큰손 낚싯대'),
 jFlat:T('행운 발바닥 릴'),
 jPair:T('쌍둥이 릴'),
 jEven:T('짝수 릴'),
 jHigh:T('황금 이빨 릴'),
 jShowc:T('귀한 손님 릴'),
 jPairG:T('짝꿍 리본 릴'),
 jFhG:T('거인의 저울 릴'),
 jStar:T('별 수집가 릴'),
 jEcho:T('메아리 릴'),
 jBaitB:T('미끼 상자 릴'),
 gTune:T('조율 릴'),
 gSeven:T('행운의 7 릴'),
 gFace:T('화려한 릴'),
 gMidR:T('딱 맞는 릴'),
 gLowR:T('딸랑이 릴'),
 gRelR:T('작별 릴'),
 jTrip:T('세 마리 낚싯줄'),
 jFlush:T('물감 낚싯줄'),
 jStr:T('눈금 낚싯줄'),
 jRare:T('반짝 비늘 낚싯줄'),
 jCrown:T('왕관 낚싯줄'),
 jPaint:T('무지개 낚싯줄'),
 jFlG:T('조개 낚싯줄'),
 gKing:T('왕의 낚싯줄'),
 gTwoP:T('쌍 갈고리 줄'),
 gPerf:T('명인의 낚싯줄'),
 gTiny:T('솜털 낚싯줄'),
 gCoinL:T('금실 낚싯줄')};
const GI78={};Object.keys(GN78).forEach((k,i)=>{GI78[k]=i;if(JOK[k])JOK[k].n=GN78[k]});
JOK.jFlush.d=T('한 가족을 팔면 배율 x2');JOK.jStr.d=T('줄줄이를 팔면 배율 x2');JOK.jFlG.d=T('한 가족을 팔 때마다 x0.5씩 영영 커져요');JOK.jFhG.d=T('세 마리+한 쌍을 팔 때마다 값이 +30씩 영영 커져요');
function gear78(k,sz){const i=GI78[k];if(i==null)return ricon(JOK[k].ic,sz);const q=sz/96;return `<i class="pic ric2 g78i" style="width:${sz}px;height:${sz}px;background-size:${960*q}px ${960*q}px;background-position:-${i%10*sz}px -${(i/10|0)*sz}px"></i>`}
/* ---- what is this setup worth? sample nets from the pond, sell the best five, average ---- */
const rng78=s=>()=>{s=s*1664525+1013904223>>>0;return s/4294967296};
const SUB78=[];for(let m=1;m<256;m++){const a=[];for(let i=0;i<8;i++)if(m>>i&1)a.push(i);if(a.length<=5)SUB78.push(a)}
let P78=null;
function nets78(){const key=G.deck.map(d=>d.n+(d.fat||0)+(d.m||'')).join()+G.round;if(P78&&P78.key===key)return P78;
  const r=rng78(G.deck.length*7919+(G.round||0)*31+5),L=G.deck.filter(d=>C52I[d.n]),nets=[];
  for(let q=0;q<20&&L.length>=8;q++){const p=L.slice(),n=[];for(let i=0;i<8;i++){const c=dcard(p.splice(r()*p.length|0,1)[0]);c.pf=[1,2,0,3,1,2,1,0][i];n.push(c)}nets.push(n)}
  return P78={key,nets,ev:{}}}
const rule78=()=>[setN('shape')>=3,setN('run')>=3,hasJ('gSkip'),hasJ('gSmear')].map(Number).join('');
function pick78(){const P=nets78(),rk=rule78();if(P.ev[rk])return P.ev[rk];
  return P.ev[rk]=P.nets.map(n=>{const b={};for(const a of SUB78){const s=a.map(i=>n[i]),k=evalHand(s);s.net=n;const v=s.reduce((t,x)=>t+fchips(x),0)+a.length*3;(b[k]=b[k]||[]).push([v,s])}for(const k in b)b[k]=b[k].sort((x,y)=>y[0]-x[0]).slice(0,2).map(x=>x[1]);return b})}
/* run fn as if it were an ordinary market morning, then put everything back */
function calm78(fn){const K=['day','final','lb','soldDay','sells','rels','casts','score','tas','td'],o={};K.forEach(k=>o[k]=G[k]);G.day=0;G.final=false;G.lb=null;G.td=null;G.soldDay=1;G.sells=2;G.rels=2;G.casts=5;G.tas=Math.min(2,o.tas||0);
  try{return fn()}finally{K.forEach(k=>{if(o[k]===undefined)delete G[k];else G[k]=o[k]})}}
function hands78(){return calm78(()=>{const N=pick78(),o={};for(const k of HORD)o[k]={n:0,s:0,g:{}};
  N.forEach(b=>{for(const k in b){let t=-1,B=null;for(const s of b[k]){const R=score40(s,true);if(R.total>t){t=R.total;B=R}}const q=o[k];q.n++;q.s+=t;(B.steps||[]).forEach(x=>{if(x.k==='j')q.g[x.ji]=1})}});
  for(const k in o){const q=o[k];q.f=N.length?q.n/N.length:0;q.avg=q.n?Math.round(q.s/q.n):0;if(!q.n){const s=make78(k);if(s){const R=score40(s,true);q.avg=R.total;(R.steps||[]).forEach(x=>{if(x.k==='j')q.g[x.ji]=1})}else q.no=1}}return o})}
/* a rare hand that none of the sampled nets had: build one from the pond if it can exist at all */
function make78(k){const L=G.deck.filter(d=>C52I[d.n]).map(d=>dcard(d)),by=(f)=>{const m={};L.forEach(x=>(m[f(x)]=m[f(x)]||[]).push(x));return Object.values(m).sort((a,b)=>b.length-a.length)},R=by(x=>x.r),S=by(x=>x.suit),ok=s=>s&&s.length&&evalHand(s)===k?s:null;
  if(k==='k5')return ok((R[0]||[]).slice(0,5));if(k==='k4')return ok((R[0]||[]).slice(0,4));if(k==='t3')return ok((R[0]||[]).slice(0,3));if(k==='fh')return ok((R[0]||[]).slice(0,3).concat((R[1]||[]).slice(0,2)));
  const run=A=>{for(let a=9;a>=1;a--){const s=[];for(let r=a;r<a+5;r++){const x=A.find(y=>y.r===r);if(x)s.push(x)}if(s.length===5)return s}return null};
  if(k==='st')return ok(run(L.slice().sort((a,b)=>a.suit<b.suit?-1:1)))||ok(run(L));if(k==='sf'){for(const A of S){const s=run(A);if(s)return ok(s)}return null}
  if(k==='fl')return ok((S[0]||[]).slice(0,5));return ok(L.slice(0,1))}
/* average sale of the best hand in each net, with another set of gear if given */
function pow78(jok){const J=G.jok;if(jok)G.jok=jok;try{return calm78(()=>{const N=pick78();let t=0;N.forEach(b=>{let m=0;for(const k in b)for(const s of b[k])m=Math.max(m,score40(s,true).total);t+=m});return N.length?Math.round(t/N.length):0})}finally{G.jok=J}}
const with78=k=>{const o=jOcc(k),L=G.jok.filter(j=>j!==o).concat([{k}]);return L.sort((a,b)=>SLK.indexOf(jSlot(a.k))-SLK.indexOf(jSlot(b.k)))};
const n78=v=>v.toLocaleString('en-US');
/* ---- windows ---- */
const EX78={hi:[[9,0]],p1:[[7,0],[7,2]],p2:[[7,0],[7,2],[4,1],[4,3]],t3:[[7,0],[7,2],[7,1]],st:[[3,0],[4,2],[5,1],[6,0],[7,3]],fl:[[2,1],[5,1],[7,1],[9,1],[11,1]],fh:[[7,0],[7,2],[7,1],[4,3],[4,0]],k4:[[7,0],[7,2],[7,1],[7,3]],sf:[[3,2],[4,2],[5,2],[6,2],[7,2]],k5:[[7,0],[7,2],[7,1],[7,3],[0,0]]};
const mini78=k=>EX78[k].map(([r,s])=>`<i class="mc78${r?'':' w'}"><b>${r?RL[r]:'★'}</b>${r?sicon(SK[s],7):''}</i>`).join('');
let TAB78='h';
function tabs78(){return `<div class="tb78">${[['h',T('족보')],['s',T('내 세팅')],['d',T('궁합')],['r',T('규칙')]].map(([k,n])=>`<button data-t78="${k}"${TAB78===k?' class="on"':''}>${n}</button>`).join('')}<span></span><button id="gOk" class="x78">${T('닫기')}</button></div>`}
function handsHTML78(){const H=hands78(),mx=Math.max(1,...Object.values(H).map(x=>x.avg)),top=HORD.filter(k=>!H[k].no).sort((a,b)=>H[b].avg*Math.sqrt(H[b].f+.02)-H[a].avg*Math.sqrt(H[a].f+.02))[0];
  return `<div class="hh78"><span>${T('족보')}</span><span>${T('이렇게 모아요')}</span><span>${T('값 × 배율')}</span><span>${T('지금 팔면')}</span><span>${T('모으기')}</span></div>`+HORD.slice().reverse().map(k=>{const [c,m]=hv(k),q=H[k],d=q.no?0:q.f>=.85?4:q.f>=.5?3:q.f>=.15?2:1;
    return `<div class="hr78${k===top?' top':''}${q.no?' no':''}" data-tip="${qa(HANDS[k][0])}|${qa(HDESC[k])}|${q.no?qa(T('지금 낚시터에는 이 족보를 만들 물고기가 모자라요')):''}|"><b>${HANDS[k][0]}<small>Lv${hlv(k)}</small></b><span class="ex78">${mini78(k)}</span><span class="cm78"><u>${c}</u>×<em>${m}</em></span><span class="es78"><i style="width:${q.no?0:Math.max(3,Math.round(100*q.avg/mx))}%"></i><b>${q.no?'-':T`약 ${n78(q.avg)}`}</b><s>${Object.keys(q.g).map(i=>G.jok[i]?gear78(G.jok[i].k,14):'').join('')}</s></span><span class="fq78">${q.no?T('못 만듦'):`<i>${'●'.repeat(d)}${'○'.repeat(4-d)}</i>${[0,T('드묾'),T('가끔'),T('자주'),T('늘')][d]}`}</span></div>`}).join('')+`<p class="ft78">${T('지금 팔면: 내 장비와 낚시터 물고기로 팔았을 때의 평균 점수예요. 그림은 그때 힘을 보탠 장비예요.')}</p>`}
const nextT78=()=>{if(G.score<target()&&!G.shop)return {n:T('오늘 목표'),t:Math.max(0,target()-G.score),s:Math.max(1,G.sells)};const d=G.day,r=G.round,td=G.td;G.td=null;try{if(G.dadNext){const f=G.final;G.final=true;G.day=3;const t=target();G.final=f;G.day=d;return {n:T('다음 목표'),t,s:sellsMax()}}if(d<2)G.day=d+1;else{G.day=0;G.round=Math.min(2,(r||0)+1)}return {n:T('다음 목표'),t:target(),s:sellsMax()}}finally{G.day=d;G.round=r;G.td=td}};
function setupHTML78(){const base=pow78(),g=nextT78(),need=Math.ceil(g.t/g.s),H=hands78(),top=HORD.filter(k=>!H[k].no&&H[k].f>=.1).sort((a,b)=>H[b].avg-H[a].avg).slice(0,3),mx=Math.max(1,...top.map(k=>H[k].avg)),ok=base>=need;
  const gear=SLK.map(sk=>{const j=G.jok.find(x=>jSlot(x.k)===sk);if(!j)return `<div class="gs78 e"><small>${SLN[sk]}</small><span></span><em>${T('비었어요')}</em></div>`;const w=pow78(G.jok.filter(x=>x!==j)),p=w?Math.round(100*(base/w-1)):0;return `<div class="gs78" data-mj="${G.jok.indexOf(j)}" data-tip="${jtip(j)}"><small>${SLN[sk]}</small>${gear78(j.k,34)}<em class="${p>0?'up':''}">${p>0?'+'+p+'%':T('점수 외')}</em></div>`}).join('');
  const sets=Object.keys(SETS).map(s=>[s,setN(s)]).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<div class="st78${n>=2?' on':''}${n?'':' z'}" style="--sc7:${SETS[s].c}" data-tip="${setTip(s)}"><b>${SETS[s].n}</b><span>${[1,2,3,4].map(i=>`<u${i<=n?' class="f"':''}></u>`).join('')}</span><p>${n>=4?'✔ '+SETS[s].d4:n>=3?'4: '+SETS[s].d4:n>=2?'3: '+SETS[s].d3:'2: '+SETS[s].d2}</p></div>`).join('');
  return `<div class="pw78 ${ok?'ok':'lo'}"><div><small>${T('한 번 팔 때 평균')}</small><b>${n78(base)}</b></div><div class="vs">${ok?'≥':'&lt;'}</div><div><small>${g.n} ${n78(g.t)} ÷ ${T`판매 ${g.s}번`}</small><b>${n78(need)}</b></div><div class="tp78">${top.map(k=>`<p><span>${HANDS[k][0]}</span><i><u style="width:${Math.round(100*H[k].avg/mx)}%"></u></i><em>${n78(H[k].avg)}</em></p>`).join('')}</div></div>
  <h3 class="h378">${T('장비가 보태는 힘')} <small>${T('빼면 평균 점수가 얼마나 줄어드는지로 재요')}</small></h3><div class="gw78">${gear}</div><h3 class="h378">${T('세트 효과')} <small>${T('같은 세트를 2개, 3개, 4개 모으면 효과가 붙어요')}</small></h3><div class="sw78">${sets}</div>`}
const rulesHTML78=()=>`<div class="g40 ru78"><p>${T('① 물속 카드는 <b>내 낚시터</b>에 사는 물고기 중에서 떠올라요. 카드 숫자는 그 물고기의 점수(값)예요. 귀한 물고기일수록 점수가 크지만 끌어올리기 어려워요. 오른쪽 <b>낚시터</b> 버튼으로 오늘 남은 물고기를 볼 수 있어요.')}</p><p>${T('② 어망에서 최대 5마리를 골라 <b>팔면</b> 족보대로 <b>값 × 배율</b> 점수가 나와요.')}</p><p>${T('③ 하루 판매 횟수 안에 <b>오늘 목표</b>를 넘기면 장사 성공! 못 넘기면 쫓겨나요.')}</p><p>${T('④ 놓아주면 그 수만큼 캐스팅이 돌아와요. 장날이 끝나면 가게에서 장비와 미끼를 사고 낚시터의 물고기도 바꿀 수 있어요.')}</p><p>${T('⑤ 낚을 때는 고리로 물고기를 따라가고, 물고기가 움직이면 받아쳐요. 잘 받아칠수록 카드에 <b>★</b>이 붙어요 (최대 3개, 하나에 값 +6, ★★★는 배율 x1.2).')}</p><p class="sl">${SK.map(s=>`${sicon(s,10)} ${SUITS[s].n}`).join(' &nbsp; ')}</p></div>`;
const fit78=q=>document.querySelectorAll(q).forEach(e=>{let l=0;while(e.scrollWidth>e.clientWidth&&l>-1.2){l-=.15;e.style.letterSpacing=l+'px'}});
guide40=function(back,tab){if(tab)TAB78=tab;const draw=()=>{modal(tabs78()+`<div class="bd78">${TAB78==='h'?handsHTML78():TAB78==='s'?setupHTML78():TAB78==='d'?duoHTML79():rulesHTML78()}</div>`);$('panel').classList.add('p78');fit78('.st78 p');
    document.querySelectorAll('[data-t78]').forEach(b=>b.onclick=()=>{TAB78=b.dataset.t78;sfx.click&&sfx.click();draw()});$('gOk').onclick=()=>{if(back)back();else closeModal()}};draw()};guide=guide40;
{const _m=modal;modal=function(){$('panel').classList.remove('p78');return _m.apply(this,arguments)};const _c=closeModal;closeModal=function(){const r=_c.apply(this,arguments);$('panel').classList.remove('p78');return r}}
/* shop: how the average sale changes if this gear goes on */
{const deco=(sel,get)=>{const c0=pow78();document.querySelectorAll(sel).forEach(b=>{const k=get(b),c=b.closest('.sh4');if(!k||!c||c.querySelector('.dl78'))return;if(c.dataset.tip){const a=c.dataset.tip.split('|');a[0]=qa(JOK[k].n)+' · '+SLN[jSlot(k)];c.dataset.tip=a.join('|')}const v=pow78(with78(k)),p=c0?Math.round(100*(v/c0-1)):0;if(!p)return;c.insertAdjacentHTML('beforeend',`<span class="dl78 ${p>0?'up':'dn'}">${p>0?'▲':'▼'}${Math.min(999,Math.abs(p))}%</span>`);if(c.dataset.tip){const a=c.dataset.tip.split('|');a[2]=(a[2]?a[2]+'<br>':'')+qa(T`한 번 팔 때 평균 ${n78(c0)} → ${n78(v)}`);c.dataset.tip=a.join('|')}})};
 const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop)return r;document.querySelectorAll('#panel.shopC .sh4.j .jsl').forEach(e=>e.remove());deco('#panel [data-bj]',b=>G.shop.j[+b.dataset.bj]);
  const g=document.querySelector('#panel .gear8'),h=g&&g.previousElementSibling;if(h&&!$('su78')){h.insertAdjacentHTML('beforeend',`<button class="ghost" id="su78">${T('내 세팅 보기')}</button>`);$('su78').onclick=e=>{e.stopPropagation();guide40(()=>shop40(),'s')}}return r};
 const _p=packOpen;packOpen=function(k){const keep=rollJs;let L=null;if(k==='pG')rollJs=n=>L=keep(n);let r;try{r=_p.apply(this,arguments)}finally{rollJs=keep}if(L)deco('#panel [data-pg]',b=>L[+b.dataset.pg]);return r}}
{const st=document.createElement('style');st.textContent=`
.g78i{background-image:url(art/gear.webp);background-repeat:no-repeat;image-rendering:auto;display:inline-block;flex:none}
#panel.p78{width:600px!important;max-width:600px!important;height:330px;max-height:330px!important;box-sizing:border-box;padding:10px 14px 8px!important;overflow:hidden;font-size:10px;line-height:13px}
.tb78{display:flex;gap:4px;align-items:flex-end;border-bottom:2px solid #8a5a34;margin:0 0 5px}.tb78 span{flex:1}.tb78 button{font:12px/16px 'Galmuri11',sans-serif!important;padding:3px 14px 2px!important;min-height:0!important;margin:0!important;background:#e0c79c!important;color:#6a4a30!important;border:2px solid #8a5a34!important;border-bottom:0!important;box-shadow:none!important;border-radius:0!important}.tb78 button.on{background:#7a4426!important;color:#fff3d6!important}.tb78 .x78{background:#f27a4e!important;color:#fff!important}
.bd78{height:274px;overflow:hidden;position:relative}
.hh78,.hr78{display:grid;grid-template-columns:104px 106px 76px 1fr 72px;align-items:center;column-gap:8px}.hh78{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50;padding:0 4px}
.hr78{height:22.5px;margin-top:1px;padding:0 4px;background:#fffaf0;border:1px solid #dcc49a;box-sizing:border-box}.hr78.top{background:#ffeeb8;border-color:#d99a1a}.hr78.no{opacity:.55}
.hr78>b{font:11px/14px 'Galmuri11',sans-serif;color:#4a2f1c;white-space:nowrap}.hr78>b small{font:9px/12px 'Galmuri9',sans-serif;color:#3f8a5a;margin-left:4px}
.ex78{display:flex;gap:1px}.mc78{font-style:normal;width:19px;height:19px;border:1px solid #7a5a3a;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box}.mc78 b{font:9px/9px 'Galmuri9',sans-serif;color:#4a2f1c}.mc78.w{background:#ffe48a}.mc78 .sic,.mc78 svg,.mc78>i{margin:0!important}
.cm78{font:11px/14px 'Galmuri11',sans-serif;color:#6a4a30;text-align:center}.cm78 u{text-decoration:none;color:#2f6fc0;margin-right:3px}.cm78 em{font-style:normal;color:#d0452c;margin-left:3px}
.es78{position:relative;height:17px;background:#ead9b8;display:flex;align-items:center;overflow:hidden}.es78>i{position:absolute;left:0;top:0;bottom:0;background:#f2b24a}.hr78.top .es78>i{background:#ee8a3a}.es78>b{position:relative;font:11px/14px 'Galmuri11',sans-serif;color:#3a2414;padding-left:5px;flex:1;white-space:nowrap}.es78>s{position:relative;text-decoration:none;display:flex;gap:1px;margin-right:2px}
.fq78{font:9px/12px 'Galmuri9',sans-serif;color:#6a4a30;white-space:nowrap}.fq78 i{font-style:normal;color:#3f8a5a;margin-right:3px;letter-spacing:-1px}
#panel .ft78{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50;margin:4px 2px 0}
.pw78{display:flex;align-items:center;gap:10px;background:#fffaf0;border:2px solid #c9a870;padding:4px 10px;height:56px;box-sizing:border-box}.pw78>div small{display:block;font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50;white-space:nowrap}.pw78>div>b{display:block;font:400 20px/24px 'Galmuri14',sans-serif;color:#4a2f1c}.pw78.ok>div:first-child>b{color:#2f8a4a}.pw78.lo>div:first-child>b{color:#d0452c}.pw78 .vs{font:400 18px/22px 'Galmuri14',sans-serif;color:#8a6a50}
.tp78{flex:1;border-left:1px solid #dcc49a;padding-left:10px}#panel .tp78 p{display:grid;grid-template-columns:84px 1fr 48px;gap:5px;align-items:center;margin:0;font:9px/14px 'Galmuri9',sans-serif;color:#4a2f1c}.tp78 i{height:7px;background:#ead9b8;display:block}.tp78 u{display:block;height:7px;background:#ee8a3a}.tp78 em{font-style:normal;text-align:right}
#panel .h378{font:11px/15px 'Galmuri11',sans-serif;color:#7a4426;margin:6px 0 3px;border:0;padding:0}.h378 small{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50;margin-left:4px}
.gw78{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}.gs78{background:#fffaf0;border:1px solid #c9a870;height:62px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:1px 0;box-sizing:border-box}.gs78 small{font:9px/11px 'Galmuri9',sans-serif;color:#8a6a50}.gs78 em{font:9px/11px 'Galmuri9',sans-serif;font-style:normal;color:#8a6a50}.gs78 em.up{color:#2f8a4a}.gs78.e{border-style:dashed;background:none;opacity:.7}
.sw78{display:grid;grid-template-columns:1fr 1fr;gap:3px 6px}.st78{display:flex;align-items:center;gap:5px;height:21px;padding:0 5px;background:#fffaf0;border:1px solid #dcc49a;border-left:4px solid var(--sc7);box-sizing:border-box;min-width:0}.st78.z{opacity:.6}.st78.on{background:color-mix(in srgb,var(--sc7) 22%,#fffaf0);border-color:var(--sc7)}.st78 b{font:10px/12px 'Galmuri9',sans-serif;color:#4a2f1c;white-space:nowrap;min-width:26px}.st78 span{display:flex;gap:1px}.st78 u{width:6px;height:8px;background:#d8c49c}.st78 u.f{background:var(--sc7)}#panel .st78 p{margin:0;font:9px/12px 'Galmuri9',sans-serif;color:#6a4a30;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
#panel .ru78 p{font:11px/16px 'Galmuri11',sans-serif;margin:0 0 7px}
.dl78{position:absolute!important;right:-3px;top:-5px;font:9px/11px 'Galmuri9',sans-serif;color:#fff;background:#2f8a4a;padding:0 3px;border:1px solid #fff;z-index:3;pointer-events:none}.dl78.dn{background:#b0482c}#panel .sh4{position:relative}
#panel.shopC #su78{font-size:9px!important;height:14px!important;min-height:0!important;line-height:11px!important;padding:0 6px!important;margin-left:6px;box-shadow:none!important}
`;document.head.appendChild(st)}
