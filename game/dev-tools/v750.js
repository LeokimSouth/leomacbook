/* V750: orders - a sale has to be the kind the customer (or the lord) asks for; released fish send friends; extra orders after the goal */
PK79.order=57;const LANG50=T('조건')!=='조건';
const RK50=[T('주문은 큰 장부터 나와요'),T('첫 장날부터 주문이 나와요'),T('주문이 팔 때마다 바뀌어요'),T('주인이 조건을 2개씩 걸어요'),T('모든 장날에 조건이 2개예요')];
/* one demand: h = exactly this hand, n = exactly n fish, w = a hand not sold yet today, x = without a shape, f = without J Q K, s = with a star */
const od50={
 h:{n:r=>T`${HANDS[r.h][0]}만`,ok:(r,s,k)=>k===r.h},
 n:{n:r=>T`딱 ${r.n}마리만`,ok:(r,s)=>s.length===r.n},
 w:{n:()=>T('안 판 족보만'),ok:(r,s,k)=>!(G.odH||[]).includes(k)},
 x:{n:r=>T`${sicon(r.s,10)} 빼고`,ok:(r,s)=>!s.some(c=>!c.wild&&c.suit===r.s)},
 f:{n:()=>T('J·Q·K 빼고'),ok:(r,s)=>!s.some(c=>!c.wild&&(c.r0||c.r)>=11)},
 s:{n:()=>T('★ 넣어서'),ok:(r,s)=>s.some(c=>c.pf>0)}};
const odName=o=>o.L.map(r=>od50[r.t].n(r)).join(' + '),odOk=(o,s,k)=>o.L.every(r=>od50[r.t].ok(r,s,k)),odLv=()=>(G.final?3:G.round||0)+(META.rank||0);
const od50H=l=>[{t:'h',h:'p1'},{t:'n',n:3},{t:'h',h:'p2'},{t:'h',h:'t3'}].concat(l>0?[{t:'h',h:'fl'},{t:'n',n:5},{t:'n',n:2}].concat((G.odH||[]).length?[{t:'w'}]:[]):[],l>1?[{t:'h',h:'st'}]:[]),
 od50L=()=>[{t:'x',s:SK[rnd76(4)]},{t:'f'},{t:'s'}],
 od50B=[[{t:'n',n:3},{t:'h',h:'p2'}],[{t:'n',n:5},{t:'h',h:'p2'}],[{t:'x'},{t:'h',h:'fl'}],[{t:'s'},{t:'w'}],[{t:'h',h:'fl'},{t:'h',h:'t3'}],[{t:'h',h:'t3'},{t:'h',h:'st'},{t:'n',n:5}]];
function odPlan(){const l=odLv(),d=G.day,lord=lordRule()!==-1;if(!(META.runs>0)&&!G.round&&!lord)return null;
  if(G.final)return {n:2,each:1};if(lord)return {n:l>=3||(l>=2&&G.round>=2)?2:1,each:l>=1,lord:1};if(d===1)return {n:l>=4?2:1,each:l>=1,one:l<1};return l>=1?{n:l>=4?2:1,each:l>=2,one:l<2}:null}
function odRoll(n,l,not){const H=od50H(l).filter(r=>!not||JSON.stringify(r)!==JSON.stringify(not)),L=od50L();if(n>1){let a=H[rnd76(H.length)];return [a,L[rnd76(L.length)]]}const A=l>0?H.concat(H,L):H.concat(L);return [A[rnd76(A.length)]]}
function odNext(){const p=odPlan();if(!p||(p.one&&(G.odC||0)>0))return G.od=null;if(!p.each&&G.od&&!G.od.x)return G.od;
  if(p.lord&&!G.final){const B=od50B[G.area],b=Object.assign({},B[(G.odC||0)%B.length]);if(b.t==='x')b.s=SK[rnd76(4)];const L=od50L().filter(r=>r.t!==b.t);return G.od={L:p.n>1?[b,L[rnd76(L.length)]]:[b],lord:1}}
  return G.od={L:odRoll(p.n,odLv(),G.od&&G.od.L[0]),lord:G.final?1:0}}
{const _s=startDay40;startDay40=function(){if(G){G.od=null;G.odH=[];G.odC=0;G.ox=null;G.oxN=0;G.oxP=null;G.brb=0}const r=_s.apply(this,arguments);if(G&&G.v71)odNext();return r}}
/* scoring */
const odCut=()=>setN('order')>=3?.5:.2;
{const _s=score40;score40=function(sel){const R=_s.apply(this,arguments);if(!R||!G||!G.od||!sel.length)return R;if(odOk(G.od,sel,R.k)){R.mult=+(R.mult*1.5).toFixed(2);R.total=Math.round(R.total*1.5);R.steps.push({k:'r',n:T('주문대로!')+' x1.5',C:R.chips,M:R.mult});return R}R.od=1;const bribe=hasJ('oBribe')&&!G.brb;if(bribe){R.brb=1;R.steps.push({k:'r',n:T('뇌물이 통했어요!'),C:R.chips,M:R.mult});return R}
  const v=odCut();R.mult=+(R.mult*v).toFixed(2);R.total=Math.round(R.total*v);R.steps.push({k:'r',n:T('주문과 달라요!')+' x'+v,C:R.chips,M:R.mult});return R}}
{const _c=calm78;calm78=function(f){const o=G.od;G.od=null;try{return _c(f)}finally{G.od=o}}}
{const _s=sell40;sell40=function(){const n=G&&G.sells,L=G?G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]).filter(Boolean):[],R=L.length&&G.v71?score40(L,true):null,o=G&&G.od,r=_s.apply(this,arguments);if(!R||G.sells===n)return r;
  const ok=o&&!R.od;G.odH=(G.odH||[]).concat(R.k);G.odC=(G.odC||0)+1;if(R.brb)G.brb=1;const st=G.jok.find(j=>j.k==='oStub');if(st){st.v=st.last===R.k?(st.v||0)+4:0;st.last=R.k}
  if(o){let c=0;if(ok){c=2+(hasJ('oApron')?2:0)+(setN('order')>=2?2:0);G.coins+=c}setTimeout(()=>{const P=$('panel');if(!P.querySelector('.nsell'))return;P.insertAdjacentHTML('beforeend',`<div class="os50 ${ok?'ok':'no'}">${ok?T('주문 완료!')+` <i class="coin"></i>+${c}`:T('주문 실패')}</div>`);ok?rec('coins',.7):sfx.bad()},950);
    if(o.x){if(ok){G.oxP=o.pz;G.od=null;G.oxN=(G.oxN||0)+1}}else odNext()}else if(!G.goOn)odNext();return r}}
/* extra order: stay after the goal for a prize */
const PZ50={
 pG:{n:()=>T('장비 꾸러미'),w:3},pM:{n:()=>T('특성 꾸러미'),w:3},pH:{n:()=>T('족보 꾸러미'),w:3},pT:{n:()=>T('손질 꾸러미'),w:2},coin:{n:()=>T('코인 +8'),w:3},boon:{n:()=>T('손맛 보상 1개'),w:3}};
const pzIc=(k,s)=>k==='coin'?`<span class="pc50"><i class="coin"></i></span>`:k==='boon'?ricon('paw',s):pk79(k,s);
function dayOpt50(){phase='chest';const cb=Math.floor(G.casts/2);sfx.fan();
  if(!G.ox){const ks=Object.keys(PZ50).filter(k=>k!==G.oxL);let r=Math.random()*ks.reduce((a,k)=>a+PZ50[k].w,0),pz=ks[0];for(const k of ks)if((r-=PZ50[k].w)<=0){pz=k;break}G.oxL=pz;const l=odLv()+(G.oxN||0);G.ox={L:odRoll(l>=2?2:1,l+1),x:1,pz}}
  const o=G.ox;modal(`<h2>${T('목표 달성!')}</h2><div class="dx50"><div><b>${T('장 마감')}</b><span class="pc50"><i class="coin"></i></span><p>${T`남은 캐스팅으로 코인 +${cb}`}</p><button class="ghost" id="dgEnd">${T('장 마감')}</button></div><div class="x"><b>${T('덤 주문')}</b><em>${odName(o)}</em><div class="pz50">${pzIc(o.pz,34)}<span><small>${T('상품')}</small>${PZ50[o.pz].n()}</span></div><p>${`${T('남은 판매')} ${G.sells} · ${T('캐스팅')} ${G.casts}`}</p><button class="go" id="dgOn">${T('도전하기')}</button></div></div>`);
  $('dgOn').onclick=()=>{G.goOn=1;G.od=G.ox;G.ox=null;closeModal();phase='idle';sfx.stamp();render();saveRun()};$('dgEnd').onclick=()=>{G.od=null;closeModal();phase='idle';dayWin40()}}
function prize50(k){phase='chest';const fin=()=>{closeModal();phase='idle';G.goOn=0;render();saveRun();checkDay40()};sfx.star(3);
  if(k==='boon'){const b=G.bxp;G.bo=null;return boon74(()=>{G.bxp=b;G.goOn=0;render();checkDay40()})}
  if(k==='coin'){G.coins+=8;rec('coins',.8);banner(T('덤 주문 완료! 코인 +8'),3);phase='idle';G.goOn=0;render();return void setTimeout(()=>checkDay40(),1300)}
  packOpen(k,fin)}
{const _c=checkDay40;checkDay40=function(){if(G&&G.oxP&&!G.ended&&phase==='idle'&&!modalOn()){const k=G.oxP;G.oxP=null;return prize50(k)}return _c.apply(this,arguments)}}
/* released fish send friends that fit what is left in the net */
function friend50(n,out){if(!G.v71)return 0;fillW();if(!G.pile||!G.shc)return 0;const N=G.net.length?G.net:out,rs=new Set(N.filter(c=>!c.wild).map(c=>c.r)),su={};N.forEach(c=>{if(!c.wild)su[c.suit]=(su[c.suit]||0)+1});const top=Object.keys(su).sort((a,b)=>su[b]-su[a])[0];let k=0;const op=new Set(out.map(c=>c.did));
  const sp=G.shc.map((c,i)=>i).filter(i=>{const c=G.shc[i];return !c.wild&&!c.ev&&!c.cl&&!c.tr&&!c.wp&&!c.fl&&!c.fr});
  for(let q=0;q<Math.min(3,n)&&sp.length;q++){const f=(g)=>{const L=G.pile.map((id,i)=>[i,dget(id)]).filter(a=>a[1]&&C52I[a[1].n]&&!op.has(a[1].id)&&g(C52I[a[1].n]));return L.length?L[rnd76(L.length)][0]:-1};
    let i=q%2?f(c=>c.suit===top&&rs.has(c.r)):f(c=>rs.has(c.r));if(i<0)i=f(c=>c.suit===top);if(i<0)i=f(()=>1);if(i<0)break;const id=G.pile.splice(i,1)[0],w=sp.splice(rnd76(sp.length),1)[0],old=G.shc[w];if(old.did)G.pile.push(old.did);const c=dcard(dget(id));c.fr=c.frj=1;G.shc[w]=c;k++}
  if(k&&ST)ST.shOk=false;return k}
{const _r=release40;release40=function(){const b=G&&G.rels,out=G?G.sel.map(i=>G.net[i]).filter(Boolean):[],_c=checkDay40;let w=0;checkDay40=function(){w=1};let r;try{r=_r.apply(this,arguments)}finally{checkDay40=_c}
  if(G&&G.rels<b&&out.length){const k=friend50(out.length,out);if(k){rec('plip',.6);render();say(T`친구 ${k}마리가 찾아왔어요! 캐스팅 +${out.length}`)}}if(w)checkDay40();return r}}
{const _l=labels40;labels40=function(){_l.apply(this,arguments);const L=$('shl40');if(!L||!G||!G.shc)return;L.querySelectorAll('[data-s]').forEach(b=>{const c=G.shc[+b.dataset.s];if(!c||!c.fr)return;b.classList.add('fr50');if(c.frj){b.classList.add('in');setTimeout(()=>{c.frj=0},700)}if(lordRule()===0)b.insertAdjacentHTML('beforeend',`<span class="fn50">${RL[c.r]}</span>`)})}}
/* gear that plays with orders, and its own set */
{const g=(n,o)=>{JOK[n]=o;JSLOT[n]=o.s;JKEYS.push(n)},oOn=(c)=>G.od&&odOk(G.od,c.base||c.sel,c.k),KS=['oNote','oApron','oPair','oBribe','oFickle','oStub','oFam','oThree'];
 g('oNote',{n:T('주문 쪽지 모자'),d:T('주문을 맞춰 팔면 배율 x1.4'),r:1,ic:'map',s:'head',f:c=>oOn(c)?['x',1.4]:0});
 g('oApron',{n:T('배달 앞치마'),d:T('주문을 맞출 때마다 코인 +2 더'),r:0,ic:'box',s:'chest',f:null});
 g('oPair',{n:T('한 쌍 벙어리장갑'),d:T('한 쌍을 팔면 배율 x3, 다른 족보는 배율 절반'),r:2,ic:'cushion',s:'hand',f:c=>['x',c.k==='p1'?3:.5]});
 g('oBribe',{n:T('뇌물 주머니 바지'),d:T('하루에 한 번, 주문을 어겨도 깎이지 않아요'),r:1,ic:'broke',s:'pants',f:null});
 g('oFickle',{n:T('짝짝이 장화'),d:T('오늘 아직 안 판 족보를 팔면 배율 x1.6'),r:1,ic:'recycle',s:'shoes',f:c=>(G.odH||[]).includes(c.k)?0:['x',1.6]});
 g('oStub',{n:T('고집불통 릴'),d:T('바로 전과 같은 족보를 팔면 배율 +4. 이어서 팔수록 4씩 더 커져요'),r:1,ic:'junk',s:'reel',cur:j=>j.last?`${HANDS[j.last][0]}: `+T`지금 배율 +${(j.v||0)+4}`:'',f:(c,j)=>j.last===c.k?['m',(j.v||0)+4]:0});
 g('oFam',{n:T('한 가족 낚싯줄'),d:T('한 가족을 팔면 배율 x3, 다른 족보는 배율 절반'),r:2,ic:'plain',s:'line',f:c=>['x',c.k==='fl'||c.k==='sf'?3:.5]});
 g('oThree',{n:T('세 바늘 낚싯대'),d:T('딱 3마리를 팔면 배율 +8'),r:0,ic:'whisker',s:'rod',f:c=>(c.base||c.sel).length===3?['m',8]:0});
 KS.forEach((k,i)=>{GI78[k]=91+i;GN78[k]=JOK[k].n;SET_OF[k]='order'});
 SETS.order={n:T('주문'),c:'#a8543a',d2:T('주문을 맞추면 코인 +2 더'),d3:T('주문을 어겨도 배율이 절반만 깎여요'),k:KS};
 D479.order=[T('주문을 맞추면 배율 x1.6'),(s,k)=>G.od&&odOk(G.od,s,k)?1.6:0];SETS.order.d4=D479.order[0]}
/* what the player sees */
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71)return;let B=$('od50');if(!B){$('stage').insertAdjacentHTML('beforeend','<div id="od50"></div>');B=$('od50')}const o=G.od,H=$('hpre'),lb=$('lb77');if(lb){const x=lb.querySelector('.ol50');if(x)x.remove();lb.classList.remove('od')}
  $('rel40').dataset.tip=`${T('놓아주기')}|${qa(T('놓아준 만큼 캐스팅이 돌아와요. 어망에 남은 물고기와 숫자나 모양이 맞는 친구도 숫자를 보이며 찾아와요 (3마리까지)'))}||`;
  B.style.display=o?'':'none';H.classList.remove('ok50','no50');H.classList.toggle('go50',!!G.goOn);if(!o){B._h='';return}const nm=odName(o),tip=`${qa(o.x?T('덤 주문'):o.lord?T('주인의 조건'):T('손님 주문'))}|${qa(nm)}|${qa(T`맞추면 배율 x1.5와 코인 +2, 어기면 배율 x${odCut()}`)}|`;
  const on=o.lord&&lb&&lb.style.display!=='none'&&G.lb&&G.lb.k;if(on){B.style.display='none';lb.classList.add('od');lb.querySelector('.it>b').insertAdjacentHTML('afterend',`<span class="ol50${LANG50&&o.L.length>1?' sm':''}">${T('조건')} <b>${nm}</b></span>`)}
  else{const h=`${pk79('order',20)}<small>${o.x?T('덤 주문'):o.lord?T('조건'):T('주문')}</small><b>${nm}</b>${o.x?`<u>${pzIc(o.pz,16)}</u>`:`<u>x1.5 <i class="coin"></i>+${2+(hasJ('oApron')?2:0)+(setN('order')>=2?2:0)}</u>`}`;B.dataset.tip=tip;if(B._h!==h){B._h=h;B.innerHTML=h;B.className=(o.x?'x':'');void B.offsetWidth;B.classList.add('in');if(!modalOn())rec('flip',.5)}}
  if(G.sel.length){const s=G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]),R=score40(s,true);H.classList.add(R.od?'no50':'ok50');H.insertAdjacentHTML('afterbegin',`<i class="ck50">${R.od?'✗ '+T('주문과 달라요'):'✓ '+T('주문대로')}</i> `)}
  else if(G.net.length){H.innerHTML=T`주문에 맞는 물고기를 직접 골라요: <b>${nm}</b>`;H.dataset.b=''}}}
/* the first order is explained once */
setInterval(()=>{if(!G||!G.od||G.od.x||(META.od50&&1)||G.ended||phase!=='idle'||modalOn()||$('cine71')||G.tdO||$('game').classList.contains('ttl')||$('bcut').classList.contains('on')||(G.t80&&Date.now()<G.t80))return;META.od50=1;saveMeta();phase='chest';sfx.page();
  modal(`<div class="si83 ex50">${pk79('order',96)}<div><b>${T('주문이 들어왔어요!')}</b><p>${T('조건에 맞춰 팔면 배율 x1.5에 코인 +2를 얻어요. 어기면 배율이 x0.2로 깎여요.')}</p><p>${T('주문이 있을 때는 팔 물고기를 직접 골라야 해요. 필요 없는 물고기를 놓아주면 어망에 맞는 친구가 찾아와요.')}</p><em>${odName(G.od)}</em><button class="go" id="odOk50">${T('좋아!')}</button></div></div>`);$('panel').classList.add('p81');$('odOk50').onclick=()=>{closeModal();phase='idle';render()}},300);
{const st=document.createElement('style');st.textContent=`
#od50{position:absolute;left:185px;top:133px;width:270px;height:20px;box-sizing:border-box;z-index:4;display:flex;align-items:center;gap:4px;padding:0 5px 0 2px;background:#fff3d2;border:2px solid #7a3a1c;color:#4a2c1a;white-space:nowrap;box-shadow:0 2px 0 #2a0f2088}#od50 .pic{flex:none}#od50 small{font:9px/12px 'Galmuri9',sans-serif;color:#b0482c}#od50 b{font:400 11px/14px 'Galmuri11B',sans-serif;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#od50 b i,.ol50 i,.dx50 em i,.ex50 em i,#hpre i{position:static!important;display:inline-block;vertical-align:-1px}#od50 u{text-decoration:none;font:9px/12px 'Galmuri9',sans-serif;color:#8a5a10;display:flex;align-items:center;gap:2px}
#od50.x{background:#ffe08a;border-color:#c0561f}#od50.in{animation:od50 .45s cubic-bezier(.3,1.5,.5,1)}@keyframes od50{from{transform:translateY(-14px) scale(.9);opacity:0}}
#game:is(.ttl,.fight,:has(#cine71)) #od50{visibility:hidden}
#lb77 .it{position:relative}.ol50{font:9px/14px 'Galmuri9',sans-serif;color:#ffe08a;white-space:nowrap}.ol50 b{font:400 11px/14px 'Galmuri11B',sans-serif;color:#fff4df}#lb77.od .it>b:first-child{display:none}#lb77.od .it{padding-right:3px}#lb77 .ol50.sm b{font:9px/14px 'Galmuri9',sans-serif}
#hpre.go50{box-sizing:border-box;padding-right:52px}#hpre .ck50{font-style:normal;margin-right:3px}#hpre.ok50{border-color:#5fbf5a}#hpre.ok50 .ck50{color:#8fe08a}#hpre.no50{border-color:#e0503a;background:#4a1410e6}#hpre.no50 .ck50{color:#ff9a8a}
.os50{position:absolute;right:16px;top:14px;transform:rotate(-7deg);font:400 16px/22px 'Galmuri11B',sans-serif;padding:2px 10px;border:3px solid;background:#fff8e6;z-index:5;animation:os50 .3s cubic-bezier(.3,1.7,.5,1)}.os50.ok{color:#2f8a4a}.os50.no{color:#c0392b}@keyframes os50{from{transform:rotate(-7deg) scale(2.2);opacity:0}}
.dx50{display:grid;grid-template-columns:2fr 3fr;gap:10px;margin-top:8px}.dx50>div{display:flex;flex-direction:column;align-items:center;gap:5px;background:#fffaf0;border:2px solid #4a2c1a;padding:8px;text-align:center}.dx50>div.x{background:#fff0c0;border-color:#c0561f}.dx50 b{font:400 14px/18px 'Galmuri11B',sans-serif;color:#7a4426}.dx50 em{font:400 14px/19px 'Galmuri11B',sans-serif;font-style:normal;color:#c0392b}#panel .dx50 p{margin:0;font:10px/13px 'Galmuri9',sans-serif;color:#6a4a30}.dx50 button{margin-top:auto;width:100%}.pz50{display:flex;align-items:center;gap:8px;font:12px/16px 'Galmuri11',sans-serif;color:#4a2c1a;text-align:left}.pz50 small{display:block;font:9px/11px 'Galmuri9',sans-serif;color:#8a6a50}.pc50{display:inline-flex;width:34px;height:34px;align-items:center;justify-content:center}.pc50 .coin{transform:scale(1.8)}#od50 .pc50{width:16px;height:16px}#od50 .pc50 .coin{transform:none}
.ex50>.pic{align-self:center}.ex50 em{font:400 14px/20px 'Galmuri11B',sans-serif;color:#c0392b}
#game .fc.fr50{box-shadow:0 0 0 2px #7fe0a0,0 0 8px 2px #7fe0a088!important}#game .fc.fr50.in{animation:fr50 .55s cubic-bezier(.3,1.5,.5,1)}@keyframes fr50{from{transform:translateY(40px) scale(.6);opacity:0}}.fn50{position:absolute;left:3px;top:2px;font:400 12px/13px 'Galmuri11B',sans-serif;color:#9ff0b8}
#game .rk75 .rk{padding:14px 4px!important;justify-content:flex-start}.rk75 p{margin:0;font:9px/12px 'Galmuri9',sans-serif;white-space:normal;word-break:keep-all}.rk75 .rk.on p{color:#ffe2b0}
`;document.head.appendChild(st)}
