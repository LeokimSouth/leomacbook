/* V733: gear families - wear 2 / 3 of a family for a bonus that feeds the other pieces; new gear that bends the rules */
const SETS={
 star:{n:T('별'),c:'#d9a400',d2:T('★ 하나마다 배율 +1 더'),d3:T('★★★ 물고기의 값과 ★을 한 번 더 세요'),k:['gPerf','gGlove','gSpare','gTune','gLens','gStarR','gStarS']},
 low:{n:T('꼬마'),c:'#4f9a46',d2:T('숫자 1~5 물고기마다 값 +15'),d3:T('숫자 1~5 물고기를 한 번 더 세요'),k:['gSmallN','gLowB','gAce','gPlainH','gLowR','gTiny']},
 royal:{n:T('왕실'),c:'#9150c8',d2:T('J·Q·K 물고기마다 배율 +2'),d3:T('J·Q·K 물고기를 한 번 더 세요'),k:['gTooth','gFace','gKing','jCrown','gCrownH','gFaceA']},
 pair:{n:T('짝꿍'),c:'#d85a86',d2:T('같은 숫자가 있으면 배율 +5'),d3:T('같은 숫자끼리 모인 물고기를 한 번 더 세요'),k:['jPair','jPairG','jTrip','gTwoP','gFull','gStackH','jFhG','jSchool','gPairP']},
 shape:{n:T('떼'),c:'#3f7fd0',d2:T('가장 많은 모양 1마리마다 값 +10'),d3:T('한 가족을 4마리로도 만들 수 있어요'),k:['jSmall','jBig','jLong','jHard','jFlush','jFlG','gMono','gSchoolV','jMain','gSmear','gNewB']},
 run:{n:T('물길'),c:'#1f9aa8',d2:T('줄줄이를 팔면 값 +60, 배율 +4'),d3:T('줄줄이를 4마리로도 만들 수 있어요'),k:['jStr','gStair','gOdd','gMidR','gSeven','jBook','gSkip','gStepR']},
 trade:{n:T('장사'),c:'#c8761c',d2:T('장날 보상 코인 +3'),d3:T('가진 코인 4개마다 배율 +1'),k:['jRich','jTrade','jBank','jCoupon','jPig','jLeft','jLast','jSeq','gGoldP','jFlat','gCoinL','gCoinR']},
 free:{n:T('방생'),c:'#5f8a8f',d2:T('놓아주기 +1회'),d3:T('이번 판에 놓아준 물고기마다 값 +5'),k:['jRel','jSlim','jCut','jRelM','jCast','jGuest','gLight','jOne','gRelR','gRelC','jMoon']}};
const SET_OF={};for(const s in SETS)SETS[s].k.forEach(k=>SET_OF[k]=s);
const setN=(s,L)=>{const J=L||(G&&G.jok)||[],n=J.filter(j=>SET_OF[j.k]===s).length;return n&&J.some(j=>j.k==='gMix')?n+1:n};
const isF72=x=>!x.wild&&((x.r||0)>=11||hasJ('gFaceA')),isL72=x=>!x.wild&&(x.r||0)<=5;
{const g=(n,o)=>{JOK[n]=o;JSLOT[n]=o.s;JKEYS.push(n)},cnt=(c,f)=>c.sel.filter(f).length;
 g('gStarR',{n:T('별빛 낚싯대'),d:T('★이 붙은 물고기마다 값 +20'),r:0,ic:'keep',s:'rod',f:c=>{const n=cnt(c,x=>x.pf>0);return n?['c',20*n]:0}});
 g('gStarS',{n:T('별똥 장화'),d:T('★★★로 낚을 때마다 배율이 +1씩 영영 커져요'),r:1,ic:'moon',s:'shoes',cur:j=>T`지금 배율 +${j.v||0}`,f:(c,j)=>j.v?['m',j.v]:0});
 g('gTiny',{n:T('솜털 낚싯줄'),d:T('숫자 1~5 물고기마다 배율 x1.2'),r:2,ic:'plain',s:'line',f:c=>{const n=cnt(c,isL72);return n?['x',+(1.2**n).toFixed(2)]:0}});
 g('gLowR',{n:T('딸랑이 릴'),d:T('숫자 1~5 물고기마다 배율 +2'),r:0,ic:'bell',s:'reel',f:c=>{const n=cnt(c,isL72);return n?['m',2*n]:0}});
 g('gCrownH',{n:T('임금님 모자'),d:T('J·Q·K 물고기를 팔 때마다 코인 +1'),r:1,ic:'gambler',s:'head',f:null});
 g('gFaceA',{n:T('임금님 장갑'),d:T('숫자 물고기도 모두 J·Q·K로 쳐요 (숫자는 그대로)'),r:2,ic:'cushion',s:'hand',f:null});
 g('gPairP',{n:T('짝짝이 바지'),d:T('같은 숫자끼리 모인 물고기마다 값 +25'),r:1,ic:'silver',s:'pants',f:c=>{const L=c.base||c.sel,n=cnt(c,x=>!x.wild&&L.filter(y=>y.r===x.r).length>1);return n?['c',25*n]:0}});
 g('gSmear',{n:T('번진 장화'),d:T('한 가족을 만들 때 ●와 ■, ◆와 ▲를 같은 모양으로 쳐요'),r:2,ic:'squid',s:'shoes',f:null});
 g('gSkip',{n:T('징검 장화'),d:T('줄줄이를 만들 때 숫자를 하나 건너뛰어도 돼요 (예: 2·4·5·7·8)'),r:1,ic:'recycle',s:'shoes',f:null});
 g('gStepR',{n:T('물결 낚싯대'),d:T('서로 다른 숫자가 4개 이상이면 배율 +6'),r:0,ic:'whisker',s:'rod',f:c=>new Set((c.base||c.sel).filter(x=>!x.wild).map(x=>x.r)).size>=4?['m',6]:0});
 g('gCoinL',{n:T('금실 낚싯줄'),d:T('가진 코인 8개마다 배율 x1.2'),r:2,ic:'rich',s:'line',f:()=>{const n=Math.floor(G.coins/8);return n>0?['x',+(1.2**Math.min(n,8)).toFixed(2)]:0}});
 g('gCoinR',{n:T('큰손 낚싯대'),d:T('한 번 팔아 오늘 목표의 절반을 넘기면 코인 +4'),r:1,ic:'broke',s:'rod',f:null});
 g('gRelR',{n:T('작별 릴'),d:T('놓아주기를 할 때마다 배율이 +1씩 영영 커져요'),r:1,ic:'junk',s:'reel',cur:j=>T`지금 배율 +${j.v||0}`,f:(c,j)=>j.v?['m',j.v]:0});
 g('gRelC',{n:T('배웅 조끼'),d:T('놓아주기 +1회, 놓아줄 때마다 코인 +1'),r:0,ic:'box',s:'chest',f:null});
 g('gMix',{n:T('모둠 장갑'),d:T('하나라도 낀 세트마다 1개 더 낀 걸로 쳐요'),r:2,ic:'map',s:'hand',f:null});
 JOK.gFace.f=c=>{const n=cnt(c,isF72);return n?['m',4*n]:0};
 const pl=JOK.gPlainH.f;JOK.gPlainH.f=(c,j,s)=>hasJ('gFaceA')?0:pl(c,j,s);
}
/* gear that counts fish one by one also counts the repeats */
const PF72=new Set(['jSmall','jBig','jLong','jHard','jMain','gLowB','gTooth','gSeven','gFace','gAce','gMidR','gSchoolV','gStackH','gNewB','gTune','gStarR','gLowR','gPairP','jSchool']);
const rep72=(x,sel)=>{let n=0;if(setN('star')>=3&&(x.pf||0)>=3)n++;if(setN('low')>=3&&isL72(x))n++;if(setN('royal')>=3&&isF72(x))n++;if(setN('pair')>=3&&!x.wild&&sel.filter(y=>!y.wild&&y.r===x.r).length>1)n++;return n};
const suit72=s=>hasJ('gSmear')?(s==='small'||s==='big'?'A':'B'):s;
/* hands with the bent rules */
ev70=function(sel){const n=sel.length,cnt={},su={};sel.forEach(x=>{cnt[x.r]=(cnt[x.r]||0)+1;const s=suit72(x.suit);su[s]=(su[s]||0)+1});const cs=Object.values(cnt).sort((a,b)=>b-a);cs.push(0,0);
  const nf=G&&G.jok&&setN('shape')>=3?4:5,ns=G&&G.jok&&setN('run')>=3?4:5,gap=G&&G.jok&&hasJ('gSkip')?2:1,rs=Object.keys(cnt).map(Number).sort((a,b)=>a-b);let run=1,mx=rs.length?1:0;for(let i=1;i<rs.length;i++){run=rs[i]-rs[i-1]<=gap?run+1:1;mx=Math.max(mx,run)}
  const fl=Math.max(0,...Object.values(su))>=nf,st=mx>=ns;
  return cs[0]>=5?'k5':st&&fl?'sf':cs[0]>=4?'k4':cs[0]>=3&&cs[1]>=2?'fh':fl?'fl':st?'st':cs[0]>=3?'t3':cs[0]>=2&&cs[1]>=2?'p2':cs[0]>=2?'p1':'hi'};
function setScore72(sel,k,C,M,S){
  const add=(s,c,m)=>{if(!c&&!m)return;C+=c;M+=m;S.push({k:'r',n:SETS[s].n+' '+T('세트')+' '+[c?T('값')+' +'+c:'',m?T('배율')+' +'+m:''].filter(Boolean).join(' '),C,M})},EX=ex72(sel);
  if(setN('low')>=2)add('low',15*sel.filter(isL72).length,0);
  if(setN('royal')>=2)add('royal',0,2*sel.filter(isF72).length);
  if(setN('pair')>=2&&maxSame(sel)>=2)add('pair',0,5);
  if(setN('shape')>=2){const q={};sel.forEach(x=>{if(!x.wild){const s=suit72(x.suit);q[s]=(q[s]||0)+1}});add('shape',10*Math.max(0,...Object.values(q)),0)}
  if(setN('run')>=2&&(k==='st'||k==='sf'))add('run',60,4);
  if(setN('trade')>=3)add('trade',0,Math.floor(G.coins/4));
  if(setN('free')>=3)add('free',5*(G.relAll||0),0);
  return [C,M]}
const ex72=sel=>{const o=[];sel.forEach(x=>{const n=1+rep72(x,sel);for(let i=0;i<n;i++)o.push(x)});return o};
const sellCoin72=(sel,R)=>(hasJ('gCrownH')?ex72(sel).filter(isF72).length:0)+(hasJ('gCoinR')&&R.total>=target()/2?4:0);
{const _s=startDay40;startDay40=function(){_s.apply(this,arguments);if(G&&G.v71&&G.rels>0)G.rels+=(setN('free')>=2?1:0)+(hasJ('gRelC')?1:0)}}
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G)G.relAll=0;return r}}
function rel72(n){G.relAll=(G.relAll||0)+n;const j=G.jok.find(x=>x.k==='gRelR');if(j)j.v=(j.v||0)+1;if(hasJ('gRelC')){G.coins++;sfx.coin()}}
{const _l=land40;land40=function(){const c=F.next,p=(F.hookG===2?1:0)+(F.perf||0);if(c&&G.v71&&!c.wild&&p>=3){const j=G.jok.find(x=>x.k==='gStarS');if(j)j.v=(j.v||0)+1}return _l.apply(this,arguments)};land=land40}
/* shop leans a little towards families you already wear */
{const _r=rollJ;rollJ=function(ex){if(G&&G.v71&&G.jok.length&&Math.random()<.3){const own=new Set(G.jok.map(j=>j.k).concat(ex||[])),fam=new Set(G.jok.map(j=>SET_OF[j.k]).filter(Boolean)),L=JKEYS.filter(k=>!own.has(k)&&fam.has(SET_OF[k])&&JOK[k].r<2);if(L.length)return L[Math.random()*L.length|0]}return _r.apply(this,arguments)}}
/* what the player sees */
const setLvl=n=>n>=3?3:n>=2?2:0;
const setTip=s=>{const S=SETS[s],n=setN(s);return qa(S.n+' '+T('세트')+' '+Math.min(3,n)+'/3')+'|'+qa((n>=2?'✔ ':'')+'2: '+S.d2)+'<br>'+qa((n>=3?'✔ ':'')+'3: '+S.d3)+'||'};
const setChips=()=>Object.keys(SETS).map(s=>[s,setN(s)]).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<i class="set7${n>=2?' on':''}" style="--sc7:${SETS[s].c}" data-tip="${setTip(s)}">${SETS[s].n} ${Math.min(3,n)}<b>${[1,2,3].map(i=>`<u${i<=n?' class="f"':''}></u>`).join('')}</b></i>`).join('');
{const _t=jtip;jtip72=j=>{let h=_t(j);const s=SET_OF[j.k];if(!s)return h;const a=h.split('|');a[3]=qa(SETS[s].n+' '+T('세트'))+' '+Math.min(3,setN(s))+'/3';return a.join('|')}}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71)return;let B=$('set72');if(!B){$('stage').insertAdjacentHTML('beforeend','<div id="set72"></div>');B=$('set72')}const h=setChips();if(B._h!==h){B._h=h;B.innerHTML=h}
  document.querySelectorAll('#shelf .g8c').forEach((e,i)=>{const j=G.jok.find(x=>jSlot(x.k)===SLK[i]),s=j&&SET_OF[j.k];if(s){e.classList.add('st7');e.style.setProperty('--sc7',SETS[s].c);if(setN(s)>=2)e.classList.add('on7')}})}}
function setTag(k){const s=SET_OF[k];if(!s)return '';const o=jOcc(k),L=G.jok.filter(j=>j!==o),n0=setN(s),n1=setN(s,L.concat([{k}]));return `<span class="stg${setLvl(n1)>setLvl(n0)?' up':''}" style="--sc7:${SETS[s].c}">${SETS[s].n} ${Math.min(3,n1)}/3</span>`}
function setDeco(sel,get){document.querySelectorAll(sel).forEach(b=>{const k=get(b),c=b.closest('.sh4');if(!k||!c||c.querySelector('.stg'))return;const t=setTag(k);if(!t)return;c.classList.add('hasT');if(b.textContent.startsWith(T('바꾸기')+' '))b.textContent=b.textContent.replace(T('바꾸기')+' ','↔ ');b.insertAdjacentHTML('beforebegin',t);const s=SET_OF[k];if(c.dataset.tip){const a=c.dataset.tip.split('|');a[3]=qa(SETS[s].n+' '+T('세트'))+'<br>2: '+qa(SETS[s].d2)+'<br>3: '+qa(SETS[s].d3);c.dataset.tip=a.join('|')}})}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop)return r;setDeco('#panel [data-bj]',b=>G.shop.j[+b.dataset.bj]);
  document.querySelectorAll('#panel.shopC .sh4 b').forEach(e=>{if(e.scrollWidth>e.clientWidth+1){e.style.fontSize='9px';e.style.letterSpacing='-.6px';const t=e.querySelector('.jsl');if(t&&e.scrollWidth>e.clientWidth+1){t.closest('.sh4').dataset.tip=(t.closest('.sh4').dataset.tip||'').replace('|','|['+t.textContent+'] ');t.remove()}}});
  const g=document.querySelector('#panel .gear8');if(g&&!$('setS'))g.insertAdjacentHTML('afterend',`<div id="setS">${setChips()}</div>`);
  const now={};let up=null;for(const s in SETS){now[s]=setLvl(setN(s));if(G.setL&&now[s]>(G.setL[s]||0))up=s}G.setL=now;
  if(up){sfx.bigwin?sfx.lvl():0;const S=SETS[up],P=$('panel');P.insertAdjacentHTML('beforeend',`<div class="setup7" style="--sc7:${S.c}"><b>${S.n} ${T('세트')} ${now[up]}/3</b><span>${now[up]===3?S.d3:S.d2}</span></div>`);const e=P.lastElementChild;setTimeout(()=>e.remove(),2300)}return r}}
{const _p=packOpen;packOpen=function(k,done){const keep=rollJs;let L=null;if(k==='pG')rollJs=n=>L=keep(n);let r;try{r=_p.apply(this,arguments)}finally{rollJs=keep}if(L)setDeco('#panel [data-pg]',b=>L[+b.dataset.pg]);return r}}
{const st=document.createElement('style');st.textContent=`
.set7{font-style:normal;display:inline-flex;align-items:center;gap:3px;font:9px/12px 'Galmuri9',sans-serif;color:#d8cbb6;background:#2a1a10d9;border:1px solid #6a4a30;border-left:3px solid var(--sc7);padding:0 4px;white-space:nowrap;box-sizing:border-box;height:14px}
.set7 b{display:inline-flex;gap:1px}.set7 u{width:4px;height:6px;background:#00000066;box-shadow:inset 0 0 0 1px #ffffff30}.set7 u.f{background:var(--sc7);box-shadow:inset 0 0 0 1px #ffffff90}
.set7.on{color:#fff8e6;border-color:var(--sc7);background:color-mix(in srgb,var(--sc7) 45%,#2a1a10)}
#set72{position:absolute;left:8px;top:112px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;z-index:6;pointer-events:none}#set72 .set7{pointer-events:auto}
#game.fight #set72{opacity:.5}#game:is(.ttl,:has(#cine71)) #set72{visibility:hidden}
.hshelf .g8c.st7{box-shadow:inset 0 -3px 0 var(--sc7)}.hshelf .g8c.on7{background:color-mix(in srgb,var(--sc7) 38%,#7a4a2a);box-shadow:inset 0 -3px 0 var(--sc7),inset 0 0 0 1px #ffffff55}
.stg{font:9px/11px 'Galmuri9',sans-serif;color:#fff;background:var(--sc7);padding:1px 4px;white-space:nowrap;align-self:flex-start}.stg.up{animation:stg7 .8s infinite alternate}@keyframes stg7{to{filter:brightness(1.35);box-shadow:0 0 0 1px #fff,0 0 0 2px var(--sc7)}}
#panel.shopC .sh4.hasT>button{margin-left:50px}#panel.shopC .sh4 .stg{position:absolute!important;left:3px!important;top:auto!important;bottom:3px;transform:none!important;width:45px;box-sizing:border-box;text-align:center;line-height:13px;font-size:8px;zoom:1!important}
#setS{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px;min-height:14px}
.setup7{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:9;pointer-events:none;background:#2a1a10f2;border:3px solid var(--sc7);box-shadow:0 0 0 2px #1a0f08,0 6px 0 #0006;padding:8px 18px;text-align:center;color:#fff8e6;animation:su7 2.3s both}.setup7 b{display:block;font:400 18px/24px 'Galmuri14',sans-serif;color:#ffe08a}.setup7 span{font:11px/15px 'Galmuri11',sans-serif}
@keyframes su7{0%{opacity:0;scale:.5}10%{opacity:1;scale:1.12}16%{scale:1}85%{opacity:1}100%{opacity:0}}`;document.head.appendChild(st)}
