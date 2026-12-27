/* V773: more trousers, shops that fill empty slots, and pond works worth thinking about.
   Works let the player aim (which shape, number, trait, fish). Facilities stand on four plots and work by themselves every day. */
{const g=(n,i,set,o)=>{JOK[n]=o;o.s='pants';JSLOT[n]='pants';JKEYS.push(n);GI78[n]=200+i;GN78[n]=o.n;if(set){SET_OF[n]=set;SETS[set].k.push(n)}};
 g('gStarP',0,'star',{n:T('별밤 바지'),d:T('★★★ 물고기마다 배율 +3'),r:0,ic:'moon',f:c=>{const n=c.sel.filter(x=>(x.pf||0)>=3).length;return n?['m',3*n]:0}});
 g('gLowP',1,'low',{n:T('꼬마 멜빵바지'),d:T('숫자 1~5를 3마리 이상 팔면 배율 x1.5'),r:1,ic:'bell',f:c=>c.sel.filter(isL72).length>=3?['x',1.5]:0});
 g('gRoyP',2,'royal',{n:T('호박 바지'),d:T('팔지 않고 어망에 남긴 J·Q·K마다 배율 x1.25'),r:2,ic:'gambler',f:c=>{const L=c.base||c.sel,n=held73(L).filter(isF72).length;return n?['x',+(1.25**n).toFixed(2)]:0}});
 g('gPatchP',3,'',{n:T('조각보 바지'),d:T('서로 다른 모양이 3가지 이상이면 배율 +8'),r:0,ic:'plain',f:c=>new Set((c.base||c.sel).filter(x=>!x.wild).map(x=>x.suit)).size>=3?['m',8]:0});
 g('gWorkP',4,'',{n:T('목수 바지'),d:T('낚시터 시설의 레벨을 모두 더한 만큼 배율 +1씩'),r:1,ic:'box',cur:()=>T`지금 배율 +${lvs73()}`,f:()=>lvs73()?['m',lvs73()]:0});
 g('gWadeP',5,'shape',{n:T('물장화 바지'),d:T('한 모양만 3마리 이상 팔면 배율 +7'),r:0,ic:'junk',f:c=>{const L=(c.base||c.sel).filter(x=>!x.wild);return (c.base||c.sel).length>2&&new Set(L.map(x=>x.suit)).size<=1?['m',7]:0}})}
function held73(L){return (L.net||(G&&G.net)||[]).filter(x=>!L.includes(x))}
{const _g=gear78;gear78=function(k,sz){const i=GI78[k];if(!(i>=200))return _g(k,sz);const n=i-200;return `<i class="pic ric2 g78i" style="width:${sz}px;height:${sz}px;background-image:url(art/pants.webp);background-size:${3*sz}px ${2*sz}px;background-position:-${n%3*sz}px -${(n/3|0)*sz}px"></i>`}}
/* a shop shows different slots, and always something for an empty one */
{const _r=rollJs;rollJs=function(n){const L=_r.apply(this,arguments);if(!G||!G.v71||n<3)return L;const full=new Set(G.jok.map(j=>jSlot(j.k))),emp=SLK.filter(s=>!full.has(s));
  const one=ok=>{for(let i=0;i<80;i++){const k=rollJ(L);if(!L.includes(k)&&ok(jSlot(k)))return k}return null};
  for(let i=1;i<L.length;i++){const has=L.filter((_,j)=>j!==i).map(jSlot);if(has.includes(jSlot(L[i]))){const k=one(s=>!has.includes(s));if(k)L[i]=k}}
  if(emp.length&&!L.some(k=>emp.includes(jSlot(k)))){const s=emp[rnd76(emp.length)],k=one(x=>x===s)||one(x=>emp.includes(x));if(k)L[rnd76(L.length)]=k}
  return L}}
/* ---- works with a target ---- */
const GR73={lo:{t:'1~5',a:1,b:5},mid:{t:'6~10',a:6,b:10},hi:{t:'J·Q·K',a:11,b:13}},inG73=(k,q)=>GR73[k]?q.r>=GR73[k].a&&q.r<=GR73[k].b:q.suit===k,gl73=k=>GR73[k]?GR73[k].t:sicon(k,16);
const cS73=D=>Object.fromEntries(cnt68(D,q=>q.suit)),cR73=D=>Object.fromEntries(cnt68(D,q=>q.r));
/* q: which fish an option counts, l: its label */
const WN73={
 suit:{n:T('물길 돌리기'),i:'pSuit',p:5,b:9,s:'shape',g:n=>T`고른 모양으로 ${n}마리를 바꿔요`,o:()=>SK.map(s=>({s})),l:o=>sicon(o.s,18),q:o=>q=>q.suit===o.s,f:(D,o,n)=>{const c=cS73(D);return swap68(D,ord68(D,q=>c[q.suit]*20+q.r).filter(d=>qr68(d).suit!==o.s).slice(0,n),(d,q)=>d.n=C52[o.s][q.r-1])}},
 size:{n:T('몸집 바꾸기'),i:'tonic',p:5,b:7,s:'royal',g:n=>T`고른 숫자대로 ${n}마리를 바꿔요`,o:()=>['lo','mid','hi'].map(k=>({k})),l:o=>gl73(o.k),q:o=>q=>inG73(o.k,q),f:(D,o,n)=>{const g=GR73[o.k],m=(g.a+g.b)/2;let i=0;return swap68(D,ord68(D,q=>-Math.abs(q.r-m)).filter(d=>!inG73(o.k,qr68(d))).slice(0,n),(d,q)=>d.n=C52[q.suit][g.a+i++%(g.b-g.a+1)-1])}},
 one:{n:T('숫자 맞추기'),i:'bfour',p:5,b:4,s:'pair',g:n=>T`${n}마리를 고른 숫자로 바꿔요`,o:()=>RL.slice(1).map((_,i)=>({r:i+1})),l:o=>RL[o.r],q:o=>q=>q.r===o.r,f:(D,o,n)=>{const c=cR73(D);return swap68(D,ord68(D,q=>c[q.r]*20+q.r).filter(d=>qr68(d).r!==o.r).slice(0,n),(d,q)=>d.n=C52[q.suit][o.r-1])}},
 seq:{n:T('차례로 줄 세우기'),i:'guide',p:4,b:10,s:'run',g:n=>T`${n}마리를 이어지는 숫자 5개로 고르게 바꿔요`,o:()=>[1,3,5,7,9].map(r=>({r})),l:o=>RL[o.r]+'~'+RL[o.r+4],q:o=>q=>q.r>=o.r&&q.r<=o.r+4,f:(D,o,n)=>{let i=0;const c=cR73(D);return swap68(D,ord68(D,q=>-Math.abs(q.r-o.r-2)*20-c[q.r]).slice(0,n),(d,q)=>d.n=C52[q.suit][o.r+i++%5-1])}},
 cut:{n:T('솎아내기'),i:'bsuit',p:3,b:9,s:'free',g:n=>T`고른 물고기 ${n}마리까지 떠나보내요`,o:()=>SK.concat(['lo','mid','hi']).map(k=>({k})),l:o=>gl73(o.k),q:o=>q=>inG73(o.k,q),ok:(D,o,n)=>D.length-Math.min(n,D.filter(d=>qr68(d)&&inG73(o.k,qr68(d))).length)>=14&&D.some(d=>qr68(d)&&inG73(o.k,qr68(d))),f:(D,o,n)=>{const c=cS73(D);return cut68(D,ord68(D,q=>c[q.suit]*20+q.r).filter(d=>inG73(o.k,qr68(d))).slice(0,n))}},
 fat:{n:T('먹이 배'),i:'bfat',p:4,b:8,s:'low',g:n=>T`고른 물고기가 모두 값 +${n}, 영영 가요`,o:()=>SK.concat(['lo','mid','hi']).map(k=>({k})),l:o=>gl73(o.k),q:o=>q=>inG73(o.k,q),f:(D,o,n)=>swap68(D,D.filter(d=>qr68(d)&&inG73(o.k,qr68(d))),d=>d.fat=(d.fat||0)+n)},
 crowd:{n:T('한 배 풀기'),i:'pF',p:4,b:12,s:'shape',g:n=>T`고른 모양 ${n}마리가 새로 들어와요`,o:()=>SK.map(s=>({s})),l:o=>sicon(o.s,18),q:o=>q=>q.suit===o.s,f:(D,o,n)=>add68(D,Array.from({length:n},(_,i)=>mk68(o.s,1+(i*5+3)%13)))},
 trait:{n:T('특성 뿌리기'),i:'pM',p:5,b:5,s:'star',g:n=>T`특성 3가지 중 하나를 ${n}마리에게 줘요`,o:()=>{const L=[];for(let i=0;L.length<3&&i<60;i++){const m=rt79();if(!L.includes(m))L.push(m)}return L.map(m=>({m}))},l:o=>TR79[o.m].n,x:o=>ts68(o.m),q:o=>(q,d)=>d.m===o.m,ok:(D,o,n)=>D.filter(d=>qr68(d)&&!d.m).length>=n,f:(D,o,n)=>{const b=cnt68(D,q=>q.suit)[0][0];return swap68(D,ord68(D,q=>(q.suit===b?0:20)-q.r).filter(d=>!d.m).slice(0,n),d=>d.m=o.m)}},
 clone:{n:T('쌍둥이 연못'),i:'pF',p:6,b:3,s:'pair',g:n=>T`물고기 하나를 골라 똑같은 ${n}마리를 더해요`,o:D=>D.filter(qr68).map(d=>[Math.random()+(d.m?.35:0)+Math.min(.4,(d.fat||0)/60),d]).sort((a,b)=>b[0]-a[0]).slice(0,6).map(a=>({d:Object.assign({},a[1])})),l:o=>`<u class="fc73">${cardHTML(dcard(o.d)).replace(/<(\/?)button/g,'<$1span')}</u>`,q:o=>(q,d)=>d.n===o.d.n,f:(D,o,n)=>add68(D,Array.from({length:n},()=>Object.assign({},o.d,{id:nid68(),nw:1})))},
 gold:{n:T('황금 손님'),i:'cGold',p:5,b:4,s:'trade',g:n=>T`황금 물고기 ${n}마리가 낚시터에 살아요`,o:()=>[{g:1}],l:()=>pk79('cGold',26),q:()=>(q,d)=>!q,ok:()=>setN('trade')>0,f:(D,o,n)=>{const g=GOLDF();return add68(D,Array.from({length:n},(_,i)=>({id:nid68(),n:g[i%g.length][0],fat:0,nw:1})))}}};
for(const k in WK68)delete WK68[k];Object.assign(WK68,WN73);
mkW68=k=>{try{return {k,w73:1,L:WK68[k].o(G.deck)}}catch(e){return null}};
okW68=o=>{if(!o||!o.L)return false;const n=n68(o.k),K=WK68[o.k];return o.L.some(x=>!K.ok||K.ok(G.deck,x,n))};
rollW68=()=>{const ks=Object.keys(WK68),out=[];while(out.length<2&&ks.length){const w=k=>setN(WK68[k].s)>0?1.8:1;let r=Math.random()*ks.reduce((a,k)=>a+w(k),0),i=0;for(;i<ks.length-1&&(r-=w(ks[i]))>0;i++);const o=mkW68(ks.splice(i,1)[0]);if(okW68(o))out.push(o)}return out};
/* choosing the target: how many there are now, how many there will be, and a name if the pond earns one */
function pick73(i){const S=G.shop,o=S.w[i],K=o&&WK68[o.k],p=o&&wp68(o);if(!o)return;sfx.page();const n=n68(o.k),D=G.deck,p0=pn68(D),C=(E,x)=>E.filter(d=>{const q=qr68(d),f=K.q(x);return o.k==='gold'||o.k==='trait'||o.k==='clone'?f(q,d):q&&f(q)}).length;
 const cell=o.L.map((x,j)=>{const ok=!K.ok||K.ok(D,x,n),r=ok?K.f(D,x,n):null,a=C(D,x),b=r?C(r.deck,x):a,p1=r&&pn68(r.deck),got=r&&Object.keys(PN68).find(k=>p1[k].l>p0[k].l),lost=r&&Object.keys(PN68).find(k=>p1[k].l<p0[k].l);
  return `<button data-p73="${j}" ${ok&&r.ch.length?'':'disabled'}><b>${K.l(x)}</b>${K.x?`<p>${K.x(x)}</p>`:''}<em>${o.k==='fat'?T`${a}마리가 값 +${n}`:T`${a} → ${b}마리`}</em>${got?`<i style="--c:${PN68[got].c}">${T`${PN68[got].n} 완성!`}</i>`:lost?`<i class="ls">${T`${PN68[lost].n} 이름이 약해져요`}</i>`:''}</button>`}).join('');
 modal(`<div class="fh62"><span class="r1">${pk79(K.i,38)}</span><div><h2>${K.n}</h2><p>${K.g(n)}</p></div></div><div class="pk73 k_${o.k} n${Math.min(7,o.L.length)}">${cell}</div><div class="row"><button class="ghost" id="p73x">${T('뒤로')}</button><span class="note">${T`지금 낚시터 ${D.length}마리`} · ${T('공사비')} ${coin64(p)}</span></div>`);$('panel').classList.add('p62','w73');
 $('p73x').onclick=()=>shop40();$('panel').querySelectorAll('[data-p73]').forEach(b=>b.onclick=()=>{if(G.coins<p)return;const x=o.L[+b.dataset.p73],r=K.f(G.deck,x,n);G.coins-=p;S.w[i]=null;sfx.buy();G.deck=r.deck;G.deck.forEach(d=>delete d.nw);G.pile=null;base68.c=0;G.wl=Object.assign({},G.wl,{[o.k]:lv68(o.k)+1});done68(o,r.ch,p0,()=>shop40())})}
/* ---- facilities ---- */
const FMAX73=4,FP73=[5,8,14];
const FC73={
 nest:{n:T('새끼 둥지'),i:0,c:'#3a7fd0',v:[1,2,3],d:v=>T`장날마다 가장 많은 모양의 새끼 ${v}마리가 태어나요`},
 smoke:{n:T('훈제 오두막'),i:1,c:'#8a5a34',v:[1,2,3],d:v=>T`장날마다 숫자가 가장 작은 ${v}마리를 훈제해 마리당 코인 +2`},
 stair:{n:T('왕의 계단'),i:2,c:'#8a4fc8',v:[1,2,3],d:v=>T`장날마다 숫자 6~10 ${v}마리가 J·Q·K로 자라요`},
 sand:{n:T('꼬마 모래밭'),i:3,c:'#4a9a4a',v:[4,7,10],d:v=>T`숫자 1~5를 팔 때마다 그 물고기 값이 영영 +${v}`},
 mirror:{n:T('거울 바위'),i:4,c:'#d0508a',v:[1,2,3],d:v=>T`그날 첫 판매의 맨 왼쪽 물고기가 ${v}마리 더 생겨요`},
 gate:{n:T('물살 문'),i:5,c:'#2f6fb0',v:[2,3,5],d:v=>T`장날마다 캐스팅 +${v}, 대신 놓아주기 -1번`},
 pool:{n:T('깊은 웅덩이'),i:6,c:'#2a4a8a',v:[1,2,3],d:v=>T`팔지 않고 어망에 남긴 물고기마다 배율 +${v}`},
 light:{n:T('등대'),i:7,c:'#c0392b',v:[1.2,1.35,1.5],d:v=>T`5마리를 꽉 채워 팔면 배율 x${v}`},
 raft:{n:T('작은 뗏목'),i:8,c:'#b07a3a',v:[1.3,1.5,1.8],d:v=>T`3마리 이하로 팔면 배율 x${v}`},
 clam:{n:T('조개 금고'),i:9,c:'#c88a2a',v:[3,5,8],d:v=>T`장날마다 가진 코인 5개에 1개씩 불어나요 (최대 ${v}개)`},
 moss:{n:T('이끼 정원'),i:10,c:'#4a8a60',v:[10,16,24],d:v=>T`놓아준 물고기는 값이 영영 +${v}`},
 star:{n:T('별 전망대'),i:11,c:'#d9a400',v:[4,7,11],d:v=>T`판 물고기의 ★ 하나마다 값 +${v}`}};
const fc73=k=>{const f=((G&&G.fc)||[]).find(x=>x.k===k);return f?FC73[k].v[f.l-1]:0},fD73=f=>FC73[f.k].d(FC73[f.k].v[f.l-1]);
function lvs73(){return ((G&&G.fc)||[]).reduce((a,f)=>a+f.l,0)}
const fic73=(k,sz)=>{const i=FC73[k].i;return `<i class="pic" style="width:${sz}px;height:${sz}px;background:url(art/site.webp) -${i%4*sz}px -${(i/4|0)*sz}px/${4*sz}px ${3*sz}px no-repeat"></i>`},fpr73=l=>Math.max(1,FP73[l]-U4('pack')),pip73=l=>`<s>${[1,2,3].map(i=>`<u${i<=l?' class="f"':''}></u>`).join('')}</s>`;
{const _t=tideScore80;tideScore80=function(sel,C,M,S){if(G&&G.v71&&sel.length&&G.fc&&G.fc.length){const add=(k,c,m)=>{C+=c;M=+(M+m).toFixed(2);S.push({k:'r',n:FC73[k].n+' +'+(c||m),C,M})},mul=(k,v)=>{M=+(M*v).toFixed(2);S.push({k:'r',n:FC73[k].n+' x'+v,C,M})};let v;
  if(v=fc73('star')){const n=sel.reduce((a,x)=>a+Math.min(3,x.pf||0),0);if(n)add('star',n*v,0)}
  if(v=fc73('pool')){const n=held73(sel).length;if(n)add('pool',0,n*v)}
  if((v=fc73('light'))&&sel.length===5)mul('light',v);if((v=fc73('raft'))&&sel.length<4)mul('raft',v)}
 return _t(sel,C,M,S)}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||G.rem||!G.fc||!G.fc.length)return r;const m=[];let v;
  if(v=fc73('nest')){const s=cnt68(G.deck,q=>q.suit)[0][0];for(let i=0;i<v;i++){const d=mk68(s,1+rnd76(13));delete d.nw;G.deck.push(d)}m.push(`${FC73.nest.n}: ${sicon(s,10)} +${v}`)}
  if(v=fc73('smoke')){const L=ord68(G.deck,q=>q.r).slice(0,Math.max(0,Math.min(v,G.deck.length-14)));if(L.length){const S=new Set(L);G.deck=G.deck.filter(d=>!S.has(d));G.coins+=2*L.length;m.push(`${FC73.smoke.n}: ${T('코인')} +${2*L.length}`)}}
  if(v=fc73('stair')){const L=ord68(G.deck,q=>-q.r).filter(d=>{const r=qr68(d).r;return r>5&&r<11}).slice(0,v);L.forEach(d=>d.n=C52[qr68(d).suit][10+rnd76(3)]);if(L.length)m.push(`${FC73.stair.n}: J·Q·K +${L.length}`)}
  if(v=fc73('gate')){G.casts+=v;G.rels=Math.max(0,G.rels-1);m.push(`${FC73.gate.n}: ${T('캐스팅')} +${v}`)}
  if(v=fc73('clam')){const c=Math.min(v,Math.floor(G.coins/5));if(c){G.coins+=c;m.push(`${FC73.clam.n}: ${T('코인')} +${c}`)}}
  G.pile=null;PNC68=null;G.fm=m;return r}}
{const _s=sell40;sell40=function(){const n=G&&G.sells,first=G&&!G.soldDay,L=G?G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]).filter(Boolean):[],r=_s.apply(this,arguments);if(!G||G.sells===n||!L.length)return r;let v;
  if(v=fc73('sand'))L.forEach(c=>{const d=c.did&&dget(c.did);if(d&&isL72(c)&&!c.wild)d.fat=(d.fat||0)+v});
  if((v=fc73('mirror'))&&first){const d=L[0].did&&dget(L[0].did);if(d)for(let i=0;i<v;i++)G.deck.push(Object.assign({},d,{id:nid68()}))}return r}}
{const _r=release40;release40=function(){const b=G&&G.rels,L=G?G.sel.map(i=>G.net[i]).filter(Boolean):[],v=G&&fc73('moss'),r=_r.apply(this,arguments);if(v&&G.rels<b)L.forEach(c=>{const d=c.did&&dget(c.did);if(d)d.fat=(d.fat||0)+v});return r}}
{const _s=spChip83;spChip83=()=>{const L=(G&&G.fc)||[];return _s()+(L.length?`<i class="set7 on td" style="--sc7:#7a4fb0" data-tip="${qa(T('낚시터 시설'))}|${L.map(f=>qa(`${FC73[f.k].n} Lv${f.l}: ${fD73(f)}`)).join('<br>')}|${qa(((G.fm)||[]).join(', '))}|">${T('시설')} ${L.length}</i>`:'')}}
/* what the facilities did this morning, one short line */
setInterval(()=>{if(G&&G.fm&&G.fm.length&&!G.fmS&&phase==='idle'&&!modalOn()&&!$('cine71')){G.fmS=1;say(G.fm.join(' · '))}},900);
{const _s=startDay40;startDay40=function(){if(G)G.fmS=0;return _s.apply(this,arguments)}}
const nB73=()=>{const h=new Set((G.fc||[]).map(f=>f.k)),L=Object.keys(FC73).filter(k=>!h.has(k)),o=[];while(o.length<3&&L.length)o.push(L.splice(rnd76(L.length),1)[0]);return o};
function site73(put){const S=G.shop;G.fc=G.fc||[];if(!S.b73)S.b73=nB73();const B=S.b73,full=G.fc.length>=FMAX73;sfx.page();
 const plot=[0,1,2,3].map(i=>{const f=G.fc[i];if(!f)return `<div class="e"><span>${T('빈 터')}</span></div>`;const F=FC73[f.k],p=f.l<3?fpr73(f.l):0;
   return `<div style="--c:${F.c}"><b>${F.n}</b><span>${fic73(f.k,44)}</span>${pip73(f.l)}<p>${fD73(f)}</p>${put?`<button class="b68 rp" data-r73="${i}">${T('헐고 짓기')}</button>`:p?`<button class="b68" data-u73="${i}" data-tip="${qa(T('다음 레벨'))}|${qa(F.d(F.v[f.l]))}||" ${G.coins<p?'disabled':''}><span>${T('키우기')}</span>${coin64(p)}</button>`:`<small>${T('다 키웠어요')}</small>`}</div>`}).join('');
 const bp=put?`<div class="one" style="--c:${FC73[put].c}">${fic73(put,48)}<div><b>${FC73[put].n}</b><p>${FC73[put].d(FC73[put].v[0])}</p></div></div>`:`<div class="b73">${B.map((k,i)=>{if(!k)return `<div class="e"><span>${T('지었어요')}</span></div>`;const F=FC73[k],p=fpr73(0);return `<div style="--c:${F.c}">${fic73(k,38)}<div><b>${F.n}</b><p>${F.d(F.v[0])}</p></div><button class="b68" data-n73="${i}" ${G.coins<p?'disabled':''}><span>${T('짓기')}</span>${coin64(p)}</button></div>`}).join('')}</div>`;
 modal(`<div class="hd73"><h2>${T('낚시터 시설')}</h2><p>${put?T('터가 꽉 찼어요. 어느 시설을 헐까요?'):T('시설은 장날마다 저절로 일해요. 터는 4칸뿐이에요.')}</p><em>${coin64(G.coins)}</em></div><div class="f73">${plot}</div><h3 class="h73">${put?T('새로 지을 시설'):T('오늘의 설계도')}</h3>${bp}<div class="row"><span></span><button class="${put?'ghost':'go'}" id="f73x">${put?T('뒤로'):T('가게로')}</button></div>`);
 const P=$('panel');P.classList.add('p62','s73');$('f73x').onclick=()=>put?site73():shop40();
 const pay=(c,f)=>{if(G.coins<c)return;G.coins-=c;sfx.buy();rec('bigstamp',.6);f();base68.c=0;site73()};
 P.querySelectorAll('[data-u73]').forEach(b=>b.onclick=()=>{const f=G.fc[+b.dataset.u73];pay(fpr73(f.l),()=>f.l++)});
 P.querySelectorAll('[data-n73]').forEach(b=>b.onclick=()=>{const i=+b.dataset.n73,k=B[i];if(full)return site73(k);pay(fpr73(0),()=>{G.fc.push({k,l:1});B[i]=null})});
 P.querySelectorAll('[data-r73]').forEach(b=>b.onclick=()=>pay(fpr73(0),()=>{G.fc[+b.dataset.r73]={k:put,l:1};B[B.indexOf(put)]=null}))}
/* the shop row: two works to aim and the facilities */
{const _i=items64;items64=function(){const S=G.shop;if(!S.w||S.w.length>2||S.w.some(o=>o&&!o.w73)){S.w=rollW68()}const keep=S.w;S.w=[];const L=_i.apply(this,arguments);S.w=keep;
  const W=keep.map((o,i)=>{if(!o)return {t:'w',i,no:1};const K=WK68[o.k],p=wp68(o);return {t:'w',i,w:1,n:K.n,ic:s=>pk79(K.i,s),d:K.g(n68(o.k)),p,b:{disabled:G.coins<p,click:()=>pick73(i)}}}),n=(G.fc||[]).length;
  W.push({t:'w',i:2,w:1,fc:1,n:T('낚시터 시설'),ic:()=>`<span class="mp73">${[0,1,2,3].map(i=>G.fc&&G.fc[i]?fic73(G.fc[i].k,17):'<u></u>').join('')}</span>`,d:n?T`장날마다 저절로 일해요. 터 ${n}/4`:T('지어 두면 장날마다 저절로 일해요'),b:{disabled:false,click:()=>site73()}});return W.concat(L)}}
{const _t=tile64;tile64=function(x,n){let h=_t.apply(this,arguments);if(x.fc)h=h.replace(/(<button class="b68" data-b64="\d+"[^>]*>)[\s\S]*?<\/button>/,(m,a)=>`${a}<span>${T('짓기 · 키우기')}</span></button>`).replace('class="tl64 w','class="tl64 fc7 w');else if(x.w)h=h.replace(`<span>${T('공사하기')}</span>`,`<span>${T('고르기')}</span>`);return h}}
{const _t=tidy64;tidy64=function(){_t.apply(this,arguments);const h=$('panel').querySelector('.h64 h3 small');if(h)h.textContent=T('어디를 바꿀지 직접 골라요')}}
{const st=document.createElement('style');st.textContent=`
#game .mp73{display:flex;gap:1px;justify-content:center;align-items:center;height:28px}#game .mp73 u{width:15px;height:15px;margin:1px;border:1px dashed #b08a5c;box-sizing:border-box}#game #panel .tl64.fc7{background:#f1e8fa!important;border-color:#7a4fb0!important}#game .tl64.fc7 .tp64{width:auto!important;border:0!important;background:none!important}
#game .pk73{display:grid;gap:5px;margin:6px 0 8px;grid-template-columns:repeat(4,minmax(0,1fr))}#game .pk73.n3{grid-template-columns:repeat(3,minmax(0,1fr))}#game .pk73.n5{grid-template-columns:repeat(5,minmax(0,1fr))}#game .pk73.n6{grid-template-columns:repeat(6,minmax(0,1fr))}#game .pk73.n1{grid-template-columns:180px;justify-content:center}#game .pk73.k_one{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
#game #panel .pk73 button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%!important;min-height:62px!important;margin:0!important;padding:5px 3px!important;background:#fffaf0!important;border:2px solid #b08a5c!important;border-image:none!important;box-shadow:none!important;color:#4a2c1a!important;text-shadow:none!important;white-space:normal}#game #panel .pk73 button:hover:not(:disabled){background:#ffe9b0!important;border-color:#c0561f!important}#game #panel .pk73 button:disabled{opacity:.4}#game #panel .pk73.k_one button{min-height:46px!important}
#game .pk73 button>b{font:400 16px/20px 'Galmuri11B',sans-serif;color:#7a3a1c;display:flex;align-items:center;justify-content:center;min-height:20px}#game .pk73.k_trait button>b{font-size:14px}#game #panel .pk73 p{margin:0!important;font:10px/13px 'Galmuri9',sans-serif!important;color:#4a2c1a!important;text-align:center!important;word-break:keep-all}#game .pk73 button>em{font:9.5px/13px 'Galmuri9',sans-serif;font-style:normal;color:#8a5a34;white-space:nowrap}#game .pk73 button>i{font:8.5px/12px 'Galmuri9',sans-serif;font-style:normal;background:var(--c);color:#fff;padding:0 3px;word-break:keep-all}#game .pk73 button>i.ls{background:#8a8078}
#game .fc73{display:block;line-height:0;text-decoration:none;zoom:1.35;margin-bottom:3px}
#game .hd73{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}#game .hd73 h2{margin:0!important;white-space:nowrap}#game #panel .hd73 p{flex:1;margin:0!important;font:10px/14px 'Galmuri9',sans-serif!important;text-align:left!important;color:#6a4a34!important}#game .hd73 em{font-style:normal}
#game .f73{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}#game .f73>div{display:flex;flex-direction:column;align-items:center;gap:1px;height:128px;box-sizing:border-box;background:#fffaf0;border:2px solid var(--c,#b08a5c);padding:0 4px 4px;text-align:center}#game .f73 b{align-self:stretch;margin:0 -4px;background:var(--c);color:#fff;font:400 11px/15px 'Galmuri11',sans-serif;white-space:nowrap}#game .f73 span{line-height:0}#game #panel .f73 .b68 span{line-height:12px}#game #panel .f73 p{flex:1;margin:0!important;font:9.5px/12px 'Galmuri9',sans-serif!important;color:#4a2c1a!important;text-align:center!important;word-break:keep-all;text-wrap:balance;overflow:hidden}#game .f73 small{font:9px/14px 'Galmuri9',sans-serif;color:#2f7a42}
#game .f73 .e,#game .b73 .e{border:2px dashed #b08a5c;background:none;justify-content:center;align-items:center;color:#a08060;font:10px/14px 'Galmuri9',sans-serif}#game .f73 .e span,#game .b73 .e span{line-height:14px}#game .f73 s{display:flex;gap:2px;text-decoration:none;margin:1px 0}#game .f73 s u{width:12px;height:4px;background:#dcc49a}#game .f73 s u.f{background:var(--c)}
#game .h73{margin:6px 0 3px!important;font:400 12px/15px 'Galmuri11B',sans-serif!important;color:#7a4fb0!important}#game .b73{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#game .b73>div{display:grid;grid-template-columns:38px 1fr;gap:1px 4px;align-items:center;height:72px;box-sizing:border-box;background:#fffaf0;border:2px solid var(--c,#b08a5c);padding:2px 4px 3px}#game .b73>.e{display:flex}#game .b73 b,#game .s73 .one b{display:block;font:400 11px/14px 'Galmuri11',sans-serif;color:var(--c);white-space:nowrap}#game #panel .b73 p,#game #panel .one p{margin:0!important;font:9.5px/12px 'Galmuri9',sans-serif!important;color:#4a2c1a!important;text-align:left!important;word-break:keep-all}#game .b73 .b68{grid-column:1/-1}
#game .one{display:flex;gap:8px;align-items:center;justify-content:center;border:2px solid var(--c);background:#fffaf0;padding:4px 10px}#game #panel .rp{background:#f3c0a8!important}#game #panel.s73 .row{margin:5px 0 4px}
`;document.head.appendChild(st)}
