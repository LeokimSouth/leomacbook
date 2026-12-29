/* V783: secret gear. it is not in any shop until the player opens it with shells, and each piece changes how a sale is built */
const ENG83=['xHeld','xEcho','xSolo','xSet','xTwin','xOne','xMix','xEgg','xLvl','xSac','xGold','xBase','xPlus','xAll','xLast','xGrow'];
/* a secret piece joins every set that is already started */
const st83=J=>J.filter(j=>JOK[j.k]&&JOK[j.k].x83).length;
const own83=()=>META.eng||(META.eng={}),cost83=()=>{const n=Object.keys(own83()).length;return n?12+6*n:0};
{const g=(n,i,s,name,d,cur)=>{JOK[n]={n:name,d,r:2,ic:'paw',s,f:null,x83:1};if(cur)JOK[n].cur=cur;JSLOT[n]=s;GI78[n]=300+i;GN78[n]=name};
 g('xHeld',0,'head',T('어망지기 모자'),T('팔지 않고 어망에 남긴 물고기의 값도 모두 더하고, 남긴 물고기마다 배율 x1.35'));
 g('xEcho',1,'head',T('메아리 모자'),T('맨 왼쪽 물고기를 4번 더 세요'));
 g('xSolo',2,'chest',T('홑겹 조끼'),T('비어 있는 장비 칸마다 배율 x2'));
 g('xSet',3,'chest',T('가문의 조끼'),T('가장 많이 모은 세트의 장비마다 배율 x1.3'));
 g('xTwin',4,'hand',T('쌍거울 장갑'),T('신발과 낚싯대의 기본 효과를 3번 더 일으켜요'));
 g('xOne',5,'hand',T('도장 장갑'),T('팔고 나면 맨 오른쪽 물고기가 낚시터에서 맨 왼쪽 물고기와 똑같아져요'));
 g('xMix',6,'pants',T('소중대 바지'),T('소·중·대를 한 번에 섞어 팔면 배율 x6'));
 g('xEgg',7,'pants',T('알주머니 바지'),T('팔 때마다 맨 왼쪽 물고기가 낚시터에 1마리 더 생기고, 그때마다 배율이 +8씩 영영 커져요'),j=>T`지금 배율 +${8*(j.v||0)}`);
 g('xLvl',8,'shoes',T('족보 등산화'),T('팔 때마다 그 족보의 레벨이 2 올라가요'));
 g('xSac',9,'shoes',T('작별의 장화'),T('팔 때마다 맨 오른쪽 물고기가 낚시터를 영영 떠나고, 배율이 x0.4씩 영영 커져요'),j=>T`지금 x${+(1+.4*(j.v||0)).toFixed(2)}`);
 g('xGold',10,'rod',T('연금술 낚싯대'),T('그날 첫 판매의 맨 왼쪽 물고기가 황금 물고기로 변하고, 황금 물고기를 팔 때마다 배율 x2'));
 g('xBase',11,'rod',T('저울 낚싯대'),T('판매 값 100마다 배율 x1.25 (10번까지)'));
 g('xPlus',12,'reel',T('톱니 릴'),T('배율 +를 준 다른 장비마다 배율 x1.6'));
 g('xAll',13,'reel',T('되감기 릴'),T('판 물고기를 모두 2번 더 세요. 대신 장날마다 캐스팅 -2'));
 g('xLast',14,'line',T('배수진 낚싯줄'),T('남은 판매를 모두 써서 한 번에 팔아요. 함께 쓴 판매마다 배율 x4'));
 g('xGrow',15,'line',T('눈덩이 낚싯줄'),T('바로 전 판매보다 높은 점수로 팔 때마다 배율이 x0.5씩 영영 커져요'),j=>T`지금 x${+(1+.5*(j.v||0)).toFixed(2)}`)}
{const _g=gear78;gear78=function(k,sz){const i=GI78[k];if(!(i>=300))return _g(k,sz);const n=i-300;return `<i class="pic ric2 g78i" style="width:${sz}px;height:${sz}px;background-image:url(art/eng.webp);background-size:${4*sz}px ${4*sz}px;background-position:-${n%4*sz}px -${(n>>2)*sz}px"></i>`}}
/* fish counted again (called from rep72) */
function rep83(x,sel){return (hasJ('xEcho')&&sel[0]===x?4:0)+(hasJ('xAll')?2:0)}
/* the pieces work after all other gear, in wearing order */
{const _e=evo62;evo62=function(sel,k,C,M,S){[C,M]=_e(sel,k,C,M,S);if(!sel.length)return [C,M];
 const x=v=>{M=+(M*v).toFixed(2)},put=(j,t)=>S.push({k:'r',n:JOK[j.k].n+' '+t,C,M}),mul=(j,v)=>{if(v===1)return;v=+v.toFixed(2);x(v);put(j,'x'+v)};
 G.jok.forEach(j=>{const a=j.k;if(!JOK[a]||!JOK[a].x83)return;
  if(a==='xHeld'){const h=held73(sel);if(h.length){const c=h.reduce((s,q)=>s+fchips(q),0);const v=+(1.35**h.length).toFixed(2);C+=c;x(v);put(j,T('값')+' +'+c+', x'+v)}}
  else if(a==='xSolo')mul(j,2**(SLK.length-new Set(G.jok.map(q=>jSlot(q.k))).size));
  else if(a==='xSet')mul(j,1.3**Math.max(0,...Object.keys(SETS).map(s=>setN(s))));
  else if(a==='xTwin'){for(const s of S.slice()){if(s.k!=='j'||!['shoes','rod'].includes(jSlot((G.jok[s.ji]||{}).k)))continue;for(let q=0;q<3;q++){if(s.o==='c')C+=s.v;else if(s.o==='m')M+=s.v;else x(s.v);put(j,(s.o==='c'?T('값')+' +':s.o==='m'?T('배율')+' +':'x')+s.v)}}}
  else if(a==='xMix'){if(new Set(sel.filter(q=>!q.wild).map(q=>BAND(q.r))).size===3)mul(j,6)}
  else if(a==='xEgg'){if(j.v){M+=8*j.v;put(j,T('배율')+' +'+8*j.v)}}
  else if(a==='xSac')mul(j,1+.4*(j.v||0));
  else if(a==='xGold')mul(j,2**sel.filter(q=>q.wild).length);
  else if(a==='xBase')mul(j,1.25**Math.min(10,Math.floor(C/100)));
  else if(a==='xPlus')mul(j,1.6**new Set(S.filter(s=>s.k==='j'&&s.o==='m').map(s=>s.ji)).size);
  else if(a==='xLast')mul(j,4**Math.max(0,(G.sells||1)-1));
  else if(a==='xGrow')mul(j,1+.5*(j.v||0))});
 return [C,M]}}
/* what a sale leaves behind */
{const _s=sell40;sell40=function(){const n=G&&G.sells,a=G&&G.score,f=G&&!G.soldDay,sel=G?G.sel.slice().sort((p,q)=>p-q).map(i=>G.net[i]).filter(Boolean):[],k=sel.length?evalHand(sel):'',r=_s.apply(this,arguments);
 if(!G||!(G.sells<n)||!sel.length)return r;const L=sel[0],Z=sel[sel.length-1],dl=L.did&&dget(L.did),dz=Z.did&&dget(Z.did),got=G.score-a;
 G.jok.forEach(j=>{const q=j.k;
  if(q==='xLvl')G.hl[k]=hlv(k)+2;
  else if(q==='xEgg'){if(dl)G.deck.push(Object.assign({},dl,{id:nid68(),nw:1}));j.v=(j.v||0)+1}
  else if(q==='xOne'){if(dl&&dz&&dl!==dz){dz.n=dl.n;if(dl.m)dz.m=dl.m}}
  else if(q==='xSac'){if(dz&&G.deck.length>16){G.deck.splice(G.deck.indexOf(dz),1);j.v=(j.v||0)+1}}
  else if(q==='xGold'){if(f&&dl&&!L.wild){const g=GOLDF();dl.n=g[rnd76(g.length)][0]}}
  else if(q==='xLast')G.sells=0;
  else if(q==='xGrow'){if(j.lt&&got>j.lt)j.v=(j.v||0)+1;j.lt=got}});
 return r}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.v71&&hasJ('xAll'))G.casts=Math.max(4,G.casts-2);return r}}
/* opened pieces come up in shops */
{const _r=rollJs;rollJs=function(n){const L=_r.apply(this,arguments);if(!G||!G.v71||n<3||Math.random()>.55)return L;const P=ENG83.filter(k=>own83()[k]&&!hasJ(k)&&!L.includes(k));if(!P.length)return L;const k=P[rnd76(P.length)],i=L.findIndex(q=>jSlot(q)===jSlot(k));L[i<0?rnd76(L.length):i]=k;return L}}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);document.querySelectorAll('#panel .tl64.j[data-gk]').forEach(b=>{if(JOK[b.dataset.gk].x83&&!b.classList.contains('en83')){b.classList.add('en83');const e=b.querySelector('.e64');if(e){e.classList.remove('e64');e.classList.add('tg83');e.textContent=T('비법')}}});return r}}
/* the page on the home chart */
let SEL83=null;
function page83(){const O=own83(),c=cost83(),k=SEL83||ENG83.find(k=>!O[k])||ENG83[0],J=JOK[k],ok=!O[k]&&META.shells>=c;
 return `<div class="eg83"><div class="gr83">${ENG83.map(q=>`<button data-e83="${q}" class="${O[q]?'own':'no83'}${q===k?' sel':''}">${gear78(q,38)}<span>${JOK[q].n}</span></button>`).join('')}</div><div class="dt83"><small>${SLN[jSlot(k)]}</small><b>${J.n}</b>${gear78(k,56)}<p>${J.d}</p><p class="al83">${T('비법 장비는 끼고 있는 모든 세트에 1개씩 더해져요')}</p>${O[k]?`<em>${T('이제 가게에 나와요')}</em>`:`<button class="go83" id="buy83" ${ok?'':'disabled'}>${c?T`조개 ${c}개로 열기`:T('첫 비법은 무료')}</button>`}</div></div>`}
{const _p=prep40;prep=prep40=function(){const nov=!(META.runs>0);if(TAB75==='eng'&&nov)TAB75='map';const r=_p.apply(this,arguments),M=$('modal'),b0=M.querySelector('.tp75 [data-tb75="tree"]');if(nov||!b0)return r;
 const left=ENG83.some(k=>!own83()[k])&&META.shells>=cost83();b0.insertAdjacentHTML('beforebegin',`<button data-tb75="eng" class="${TAB75==='eng'?'on':''}">${T('비법 장비')}${left?'<i class="nw56">!</i>':''}</button>`);const b=b0.previousSibling;b.style.position='relative';b.onclick=()=>{TAB75='eng';sfx.page();prep40()};
 if(TAB75==='eng'){const B=M.querySelector('.pb75');B.innerHTML=page83();const f=M.querySelector('.ft75 p');if(f)f.textContent=T('열어 둔 비법 장비는 다음 여행부터 가게에 나와요.');
  B.querySelectorAll('[data-e83]').forEach(e=>e.onclick=()=>{SEL83=e.dataset.e83;sfx.click&&sfx.click();prep40()});
  const u=$('buy83');if(u)u.onclick=()=>{const k=(M.querySelector('.gr83 .sel')||{dataset:{}}).dataset.e83,c=cost83();if(!k||own83()[k]||META.shells<c)return;META.shells-=c;own83()[k]=1;SEL83=k;saveMeta();rec('boon',.9);sfx.lvl();prep40();const e=$('modal').querySelector('.dt83');if(e)e.classList.add('up')}}
 return r}}
{const st=document.createElement('style');st.textContent=`.eg83{display:grid;grid-template-columns:1fr 172px;gap:12px;height:100%}.gr83{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
#game .gr83 button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:#fffaf0;border:1px solid #dcc49a;box-shadow:none;border-radius:0;padding:2px;min-height:0;height:56px;transform:none}#game .gr83 button span{font:9px/11px 'Galmuri9',sans-serif;color:#4a2f1c;white-space:nowrap}
#game .gr83 .no83{background:#e2d3b4}.gr83 .no83 .g78i{filter:brightness(.35) saturate(.3);opacity:.75}#game .gr83 .own{border-color:#d9a400;background:#fff3c4}#game .gr83 .sel{outline:2px solid #c0561f}
.dt83{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;background:#fffaf0;border:2px solid #c9a878;padding:8px 9px;box-sizing:border-box;height:236px}#game .dt83 small{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a4a}#game .dt83 b{font:400 14px/18px 'Galmuri14',sans-serif;color:#7a3a1c;white-space:nowrap}#game .dt83 p{font:11px/16px 'Galmuri11',sans-serif;color:#4a2c1a;margin:0;word-break:keep-all;flex:1}#game .dt83 .al83{flex:none;font:9px/12px 'Galmuri9',sans-serif;color:#8a5a00}#game .dt83 em{font:normal 11px/16px 'Galmuri11',sans-serif;color:#3a8f5a}
#game .dt83 .go83{width:100%;font:11px/16px 'Galmuri11B',sans-serif;background:#ffc94a;color:#3a2010;border:2px solid #7a4a10;padding:4px 0;box-shadow:none}#game .dt83 .go83:disabled{background:#cdbb98;color:#7a6a50;border-color:#a8926a}.dt83.up{animation:up83 .5s}@keyframes up83{0%{box-shadow:0 0 0 0 #ffd23f}40%{box-shadow:0 0 0 6px #ffd23f}}
#game .tl64.en83{border-color:#d9a400!important;background:#fff3c4!important}#game .tg83{background:#8a5a00!important;color:#fff!important}`;document.head.appendChild(st)}
