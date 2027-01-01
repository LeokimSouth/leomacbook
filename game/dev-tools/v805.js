/* V805: a bait is a tool for the fish in the net: pick fish, press the bait. Changes stay for the whole trip. No hook, no timer, no mixing */
const B805={
 cSmall:{x:3,s:'small',d:T('고른 물고기 {}마리까지 ●로 바꿔요')},cBig:{x:3,s:'big',d:T('고른 물고기 {}마리까지 ■로 바꿔요')},
 cLong:{x:3,s:'long',d:T('고른 물고기 {}마리까지 ◆로 바꿔요')},cHard:{x:3,s:'hard',d:T('고른 물고기 {}마리까지 ▲로 바꿔요')},
 cScent:{m:2,x:2,fix:1,d:T('고른 2마리 중 왼쪽이 오른쪽과 똑같아져요')},
 cLure:{x:3,d:T('고른 물고기 {}마리까지 ★★★이 돼요')},
 cGlow:{m:2,x:5,fix:1,d:T('고른 물고기가 맨 왼쪽 숫자부터 차례로 이어져요')},
 cGold:{x:1,fix:1,d:T('고른 1마리를 만능 황금 물고기로 바꿔요')},
 cTwin:{x:1,fix:1,d:T('고른 1마리를 똑같이 복사해요')},
 cSpice:{x:2,d:T('고른 물고기 {}마리까지 같은 특성 하나가 붙어요')},
 cMill:{x:2,d:T('고른 물고기 {}마리까지 숫자 1이 돼요')},cHoney:{x:2,d:T('고른 물고기 {}마리까지 K가 돼요')},
 cWeed:{x:5,fix:1,w:1,d:T('고른 물고기를 영영 빼고 캐스팅으로 돌려받아요')},
 cAll:{x:0,d:T('다음 판매에서 낀 장비가 모두 한 번 더 발동해요')}};
const mx805=k=>B805[k].x+(B805[k].fix||!B805[k].x?0:U4('bcast')?1:0);
for(const k in B805)Object.defineProperty(CONS[k],'d',{configurable:true,enumerable:true,get:()=>B805[k].d.replace('{}',mx805(k)),set(){}});
cPrice=k=>CONS[k].map?3:({cAll:9,cGold:5,cTwin:4,cMill:4,cHoney:4,cScent:4,cGlow:4}[k]||3);BW79.cAll=.7;
function ok805(k){const B=B805[k];if(!B)return true;if(!B.x)return !G.al5;const L=(G.sel||[]).map(i=>G.net[i]).filter(Boolean);if(L.length<(B.m||1)||L.length>mx805(k))return false;if(!B.w&&k!=='cLure'&&k!=='cTwin'&&L.some(c=>c.wild))return false;if(k==='cTwin')return G.net.length<NETCAP();if(k==='cWeed')return G.deck.length-L.length>=14;if(k==='cSpice')return L.every(c=>!c.m);return true}
function why805(k){const B=B805[k],n=mx805(k);if(!B.x)return T('이미 준비됐어요. 이제 팔아 보세요.');if(k==='cTwin'&&G.net.length>=NETCAP())return T('어망이 꽉 차서 못 써요.');const L=(G.sel||[]).map(i=>G.net[i]).filter(Boolean);if(L.length&&L.length<=n&&L.length>=(B.m||1))return T('고른 물고기에는 쓸 수 없어요.');return B.m?B.x===2?T('어망에서 물고기 2마리를 고른 다음 눌러요.'):T('어망에서 물고기를 2마리 이상 고른 다음 눌러요.'):n===1?T('어망에서 물고기 1마리를 고른 다음 눌러요.'):T`어망에서 물고기를 ${n}마리까지 고른 다음 눌러요.`}
function set805(c,s,r){const d=c.did&&dget(c.did),q=C52I[c.n];if(!q)return;const s1=s||q.suit,r1=r||q.r,n=C52[s1][r1-1],f=fishByName(n);c.n=n;c.suit=s1;if(r){c.r=r;c.r0=0;c.t=rkT(r)}if(f)c.tags=f[5];if(d)d.n=n}
function use805(k){const I=G.sel.slice().sort((a,b)=>a-b),L=I.map(i=>G.net[i]),B=B805[k];let hit=I;
 if(B.s)L.forEach(c=>set805(c,B.s));else if(k==='cMill')L.forEach(c=>set805(c,null,1));else if(k==='cHoney')L.forEach(c=>set805(c,null,13));
 else if(k==='cGlow'){const a=Math.min(L[0].r,14-L.length);L.forEach((c,i)=>set805(c,null,a+i))}
 else if(k==='cScent'){const [a,b]=L;set805(a,C52I[b.n].suit,C52I[b.n].r);a.r=b.r;a.t=b.t;a.r0=b.r0;a.m=b.m;a.pf=Math.max(a.pf||0,b.pf||0);a.fat=Math.max(a.fat||0,b.fat||0);const d=a.did&&dget(a.did),e=b.did&&dget(b.did);if(d&&e){d.m=e.m;d.fat=Math.max(d.fat||0,e.fat||0)}hit=[I[0]]}
 else if(k==='cLure')L.forEach(c=>c.pf=3);
 else if(k==='cGold'){const g=GOLDF(),n=g[rnd76(g.length)][0],c=L[0],d=c.did&&dget(c.did)||{id:c.did,n,fat:c.fat||0};d.n=n;const z=dcard(d);z.pf=c.pf;z.id=c.id;G.net[I[0]]=z}
 else if(k==='cTwin'){const c=L[0],d=c.did&&dget(c.did),id=nid68();if(d)G.deck.push(Object.assign({},d,{id}));G.net.push(Object.assign({},c,{id:c.id+'t'+id,did:d?id:c.did}));hit=[G.net.length-1]}
 else if(k==='cSpice'){const m=rt79();L.forEach(c=>{c.m=m;const d=c.did&&dget(c.did);if(d)d.m=m});setTimeout(()=>say(T`${TR79[m].n}: ${TR79[m].d}`),60)}
 else if(k==='cWeed'){const S=new Set(L.map(c=>c.did).filter(Boolean));G.net=G.net.filter((_,i)=>!I.includes(i));G.deck=G.deck.filter(d=>!S.has(d.id));if(G.pile)G.pile=G.pile.filter(i=>!S.has(i));G.casts+=L.length;G.sel=[];hit=[]}
 else if(k==='cAll')G.al5=1,hit=[];
 PNC68=null;base68.c=0;return hit}
{const _u=useCons;useItem=useCons=function(i){if(phase!=='idle'||modalOn()||!G)return;const k=G.cons[i];if(!k||!B805[k])return _u.apply(this,arguments);
 if(!ok805(k)){say(why805(k));const h=$('hcards');if(h){h.classList.remove('n805');void h.offsetWidth;h.classList.add('n805')}return sfx.bad&&sfx.bad()}
 const hit=use805(k);G.baitDay=(G.baitDay||0)+1;G.cons.splice(i,1);sfx.item();if(k!=='cSpice')say(T`${CONS[k].n} 사용!`);rec('flip',.7);render();saveRun();
 hit.forEach((h,n)=>{const e=document.querySelector(`#hcards [data-h="${h}"]`);if(!e)return;e.style.animationDelay=n*70+'ms';e.classList.add('f805');const g=gpos(e);setTimeout(()=>{sparkles(g.x,g.y,'#ffe14d',8);tone(520+n*90,.07,'triangle',.07)},n*70+120)});if(k==='cAll'){rec('boon',.8);const s=$('shelf');if(s){s.classList.add('a805');setTimeout(()=>s.classList.remove('a805'),900)}}}}
/* the tray: a bait that fits the picked fish lights up */
{const _c=consUI;itemsUI=consUI=function(){if(G){if(G.nb&&G.nb.length){G.nb.forEach(k=>G.cons.length<CMAX?G.cons.push(k):G.coins+=3);G.nb=[]}G.hb=null}_c.apply(this,arguments);const el=$('items');if(!el||!G)return;
 el.querySelectorAll('.is[data-i]').forEach(b=>{const k=G.cons[+b.dataset.i];if(!B805[k])return;b.classList.toggle('ok805',B805[k].x>0&&ok805(k));b.dataset.tip=`${qa(CONS[k].n)}|${qa(CONS[k].d)}|${B805[k].x?qa(why805T(k)):''}|`});
 if(G.al5&&el.style.display!=='none'&&!el.querySelector('.al805'))el.insertAdjacentHTML('beforeend',`<span class="hk79 s al805" data-tip="${qa(CONS.cAll.n)}|${qa(CONS.cAll.d)}||">${cicon('cAll',22)}</span>`)}}
function why805T(k){return T('어망에서 물고기를 고르고 누르면 써요')}
{const _s=sell40;sell40=function(){const n=G&&G.sells,r=_s.apply(this,arguments);if(G&&G.al5&&G.sells<n){G.al5=0;saveRun()}return r}}
/* the shop: bought baits go to the tray */
{const _i=items64;items64=function(){const L=_i.apply(this,arguments),P=$('panel');L.forEach(x=>{if(x.t!=='c'||x.no||x.lv)return;const k=G.shop.c[x.i];if(!B805[k]&&k!=='cLocal')return;x.d=CONS[k].d;x.pct='';x.b=P.querySelector(`.old64 [data-bc="${x.i}"]`)||x.b;x.full=G.cons.length>=CMAX});return L}}
{const st=document.createElement('style');st.textContent=`#game .is.ok805{box-shadow:0 0 0 2px #ffe14d,0 0 9px 2px #ffe14daa!important}#game #hcards .f805{animation:f805 .38s backwards}@keyframes f805{0%{transform:scaleX(1)}45%{transform:scaleX(0);filter:brightness(2.4)}100%{transform:scaleX(1)}}#game #hcards.n805{animation:n805 .3s steps(4)}@keyframes n805{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}#game #shelf.a805 .g8c{animation:a805 .4s 2}@keyframes a805{50%{box-shadow:0 0 0 2px #ffe14d,0 0 10px 3px #ffe14d}}#game .cb804{display:flex;gap:5px;margin:0 0 2px}#game #panel .cb804 button{font:400 12px/20px 'Galmuri11',sans-serif!important;min-height:0!important;width:auto!important;margin:0!important;padding:1px 10px!important;color:#4a2c1a!important;background:#fffaf0!important;border:2px solid #b08a5c!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important}#game #panel .cb804 button.on{color:#fff3c4!important;background:#6a3f08!important;border-color:#ffc94a!important}`;document.head.appendChild(st)}
