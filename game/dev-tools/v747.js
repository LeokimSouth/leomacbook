/* V747: the growth tree gets a branch for baits, packs, visitors and tides, and fits on one screen */
TREE.push(
 {id:'e1',p:'r',x:1,y:8.5,k:'bstart',c:4,pk:'cMill',n:T('미끼 주머니'),d:T('미끼 2개를 더 들고 출발')},
 {id:'e2',p:'e1',x:2,y:8,k:'bcast',c:10,pk:'cLure',n:T('야무진 바늘'),d:T('바늘에 건 미끼를 캐스팅 1번 더 써요')},
 {id:'e3',p:'e2',x:3,y:8,k:'bslot',c:18,pk:'pB',n:T('큰 미끼통'),d:T('미끼 칸 +1')},
 {id:'e4',p:'e3',x:4,y:8,k:'bmix',c:24,pk:'cSpice',n:T('섞는 손맛'),d:T('섞은 미끼를 캐스팅 2번 더 써요')},
 {id:'e5',p:'e4',x:5,y:8,k:'rider',c:32,pk:'shell',n:T('물속 친구들'),d:T('물속 카드에 조개나 유리병 같은 것이 더 자주 붙어 와요')},
 {id:'e6',p:'e1',x:2,y:9,k:'pack',c:8,pk:'pF',n:T('꾸러미 단골'),d:T('꾸러미 값 -1 코인')},
 {id:'e7',p:'e6',x:3,y:9,k:'repick',c:14,pk:'pM',n:T('한 번만 더'),d:T('꾸러미마다 첫 다시 섞기는 공짜')},
 {id:'e8',p:'e7',x:4,y:9,k:'guest',c:20,pk:'bottle',n:T('소문난 낚시꾼'),d:T('장날마다 손님이 1명 더 찾아와요')},
 {id:'e9',p:'e8',x:5,y:9,k:'tide',c:28,pk:'turtle',n:T('물때 읽기'),d:T('물때를 하루에 한 번 다시 뽑을 수 있어요')});
TREE.forEach(t=>TRI[t.id]=t);TRI.r.y=4.5;
{const _t=treeSync;treeSync=function(){_t.apply(this,arguments);CMAX=3+U4('bslot');for(const k in HB79){const C=CONS[k];if(!C)continue;C.d87=C.d87||C.d;const w=T('다음 3번 동안');C.d=C.d87.replace(w,w.replace('3',3+U4('bcast')))}};treeSync()}
{const _u=consUI;itemsUI=consUI=function(){_u.apply(this,arguments);const e=$('items');if(e)e.classList.toggle('w87',CMAX>3)}}
/* what the new branch does */
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G&&G.cons&&U4('bstart')){for(let i=0;i<2*U4('bstart')&&G.cons.length<CMAX;i++)G.cons.push(rollBait79(G.cons));render();saveRun()}return r}}
{const _u=useCons;useItem=useCons=function(){const o=G&&G.hb,m=o&&o.k2,r=_u.apply(this,arguments),h=G&&G.hb;if(h&&h!==o){const x=h.k2&&!m?2*U4('bmix'):0;h.n=Math.min(6,h.n+U4('bcast')+x);if(U4('bcast')+x){render();saveRun()}}return r}}
{const _p=packP;packP=k=>Math.max(1,_p(k)-U4('pack'))}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.v71){G.tdR=0;if(U4('guest')&&!G.final&&G.vq&&G.vq.length>1&&G.casts>5)G.vq=G.vq.concat(G.casts-4).sort((a,b)=>b-a)}return r}}
{const _t=tide80;tide80=function(){const r=_t.apply(this,arguments);if(G&&G.tdO&&U4('tide')&&!G.tdR&&modalOn()){const H=$('panel').querySelector('.bn74h');H.insertAdjacentHTML('beforeend',`<button class="ghost" id="tdR87">↻ ${T('다시 뽑기')}</button>`);
  $('tdR87').onclick=()=>{if(G.tdR||!G.tdO)return;G.tdR=1;const o=G.tdO;let n=roll80(),g=20;while(g--&&n.filter(k=>o.includes(k)).length>0)n=roll80();G.tdO=n;rec('flip',.7);tide80()}}return r}}
/* the whole tree on one page; what you picked is explained in the bar below it */
treeHTML=function(){const W=74,H=24.6,ox=26,oy=14,X=t=>ox+t.x*W,Y=t=>oy+t.y*H;
  const ln=TREE.filter(t=>t.p).map(t=>{const p=TRI[t.p];return `<path d="M${X(p)} ${Y(p)} C${X(p)+W/2} ${Y(p)},${X(t)-W/2} ${Y(t)},${X(t)} ${Y(t)}" class="tl${tOwn(t.id)?' on':tOwn(t.p)?' rd':''}"/>`}).join('');
  const nd=TREE.map(t=>{const own=tOwn(t.id),rd=!own&&tOwn(t.p),cls=own?'own':rd?(META.shells>=t.c?'rd ok':'rd'):'lk';return `<button class="tn ${cls}${TSEL===t.id?' sel':''}" data-tn="${t.id}" style="left:${X(t)-11}px;top:${Y(t)-11}px" data-tip="${qa(t.n)}|${qa(t.d)}|${own?qa(T('키웠어요')):qa(t.c+T(' 조개'))}|">${t.pk?pk79(t.pk,17):micon(t.ic,16)}${rd?`<i class="tc">${t.c}</i>`:''}</button>`}).join('');
  const S=TSEL&&TRI[TSEL],own=S&&tOwn(S.id),rd=S&&!own&&tOwn(S.p);
  const st=!S?'':own?T('키웠어요'):rd?(META.shells<S.c?T`조개가 모자라요 (${S.c})`:S.c+T(' 조개')):T('앞의 가지를 먼저 키워요');
  return `<div class="tree"><svg width="580" height="250">${ln}</svg>${nd}</div><div class="ti87">${S?`${S.pk?pk79(S.pk,28):micon(S.ic,28)}<div><b>${S.n}</b> <em>${st}</em><p>${S.d}</p></div>`:`<div><b>${T('추억 조개')} ${META.shells}</b><p>${T('이어진 가지를 누르면 바로 키워져요.')}</p></div>`}${undoB()}</div>`};
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments),i=$('panel').querySelector('.pb75 .ti87');if(i){i.closest('.pb75').classList.add('tr87');const f=$('panel').querySelector('.ft75>div');f.innerHTML='';f.append(i)}return r}}
{const st=document.createElement('style');st.textContent=`
#game .pb75.tr87{padding:0;overflow:hidden}#game .tr87 .tree{height:100%;margin:0;background:none}
#game .tr87 .tn{width:22px;height:22px;box-shadow:0 1px 0 #2a0f20}#game .tr87 .tn .tc{left:17px;bottom:-3px;transform:none}#game .tr87 .tn.lk{opacity:1;filter:none;background:#e6dac4;border-color:#b9a88e!important}#game .tr87 .tn.lk>*{opacity:.45;filter:grayscale(1)}#game .tr87 .tn .pic{flex:none}
.ti87{display:flex;align-items:center;gap:8px}.ti87>div{flex:1;min-width:0}#game .ti87 em{font:9px/12px 'Galmuri9',sans-serif;color:#ff9f6a;margin-left:4px}#game .ti87 button{flex:none;white-space:nowrap;min-height:0!important;font-size:10px!important;padding:3px 8px!important}
#game #tdR87{margin-left:auto;flex:none;white-space:nowrap;min-height:0!important;font-size:10px!important;line-height:14px!important;padding:2px 8px!important}
#panel:has(.pt80 small) .pf80{display:none}#panel .pt80:has(small){overflow:visible!important;height:auto!important;padding-bottom:5px!important}#panel .pt80 button{margin:0!important}
#items.w87 .hk79:not(.s){position:absolute;bottom:calc(100% + 3px);left:4px;margin:0}#items.w87 .hk79:not(.s)~.hk79.s{left:62px}#items.w87 .hk79:not(.s)~.hk79.s~.hk79.s{left:92px}
#game:has(#lb77:not([style*=none])) #shl40 .ei85{top:auto;bottom:-27px}
`;document.head.appendChild(st)}
/* gear cards in the shop: icon with its set and gain beside it, then name, text and a full-width price, nothing hanging over an edge */
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments),P=$('panel');if(!G||!G.v71||!P.classList.contains('shopC'))return r;
  P.querySelectorAll('.sh4.j:not(.sold)').forEach(c=>{c.classList.add('j87');const b=c.querySelector('b'),s=b&&b.querySelector('small');if(s)s.remove();if(!b)return;b.textContent=b.textContent.trim();const n=c.querySelector('p');if(n){n.style.fontSize='';const em=n.querySelector('em');const o=jOcc(G.shop.j[+c.querySelector('[data-bj]').dataset.bj]);if(em&&o)em.textContent=T`교체 (코인 +${jSv(o)})`}
    const bt=c.querySelector('[data-bj]');if(/^(↔|바꾸기|Swap)/.test(bt.textContent))bt.textContent='↔ '+bt.textContent.replace(/\D/g,'')+T(' 코인');
    const w=()=>{const R=document.createRange();R.selectNodeContents(b);return R.getBoundingClientRect().width<=b.getBoundingClientRect().width+.5&&b.scrollWidth<=b.clientWidth};for(const [f,l] of [[10,0],[10,-.5],[9,0],[9,-.5],[9,-.9],[8,-.3],[8,-.8],[7,-.5]]){b.style.setProperty('font-size',f+'px','important');b.style.letterSpacing=l+'px';if(w())break}
    const g=c.querySelector('.stg');if(g&&g.scrollWidth>g.clientWidth)g.style.cssText+=';padding:0 2px!important;letter-spacing:-.7px;font-size:7px!important'});
  P.classList.remove('ti87a','ti87b','ti87c');for(const k of ['ti87a','ti87b','ti87c'])if(P.scrollHeight>P.clientHeight+1)P.classList.add(k);
  const h=P.querySelector('h3.sg small');if(h&&P.querySelector('.dl78')&&!h.querySelector('.lg87'))h.insertAdjacentHTML('beforeend',` <span class="lg87">${T('▲▼ 사서 끼면 한 번 팔 때 점수가 달라지는 정도')}</span>`);return r}}
{const st=document.createElement('style');st.textContent=`
#game #panel.shopC .sh4.j87{grid-template-columns:24px minmax(0,1fr)!important;grid-template-rows:24px auto 1fr auto!important;padding:3px 4px 4px!important}
#game #panel.shopC.ti87a{padding-top:4px!important;padding-bottom:3px!important}#game #panel.shopC.ti87a .sh4 p{line-height:8px!important}#game #panel.shopC.ti87a .sh4:not(.forge)>div>p{margin-bottom:1px!important}#game #panel.shopC.ti87b .sh4.j87>div>p{letter-spacing:-.5px}#game #panel.shopC.ti87c .sh4 p{font-size:7px!important;line-height:7.5px!important}#game .lg87{color:#2f7a42;margin-left:6px}#game #panel.shopC .sh4.j87>.du79{left:auto;right:auto;position:static!important;grid-column:1/3;grid-row:1;justify-self:end;align-self:start;font-size:8px;line-height:11px;border:0}#game #panel.shopC .sh4.j87:has(.du79)>.stg{display:none}#game #panel.shopC .sh4g:has(.du79){margin-top:4px!important}
#game #panel.shopC .sh4.j87>.sic{grid-column:1;grid-row:1;margin:0!important;align-self:center}
#game #panel.shopC .sh4.j87>.stg{position:static!important;grid-column:2;grid-row:1;align-self:start;justify-self:end;width:auto!important;max-width:100%;overflow:hidden;font-size:8px;line-height:11px;padding:0 4px}
#game #panel.shopC .sh4.j87>.dl78{position:static!important;grid-column:2;grid-row:1;align-self:end;justify-self:end;font-size:8px;line-height:10px;border:0;padding:0 4px}
#game #panel.shopC .sh4.j87>div>b{grid-column:1/3!important;grid-row:2!important;width:100%;text-align:left}
#game #panel.shopC .sh4.j87>div>p{grid-row:3!important;-webkit-line-clamp:7!important}
#game #panel.shopC .sh4.j87>button{grid-column:1/3!important;grid-row:4!important;margin:0!important;width:100%!important}
`;document.head.appendChild(st)}
/* V748: a fake that breaks says so in a note that stays until it is read, and the gear it replaced comes back */
function fake88(L){const f=L[0];let n=0;const go=()=>{if(modalOn()&&$('panel').querySelector('#sellOk,.nsell')&&n++<200)return void setTimeout(go,200);
  const o=$('fk88');if(o)o.remove();sfx.snap();const e=document.createElement('div');e.id='fk88';
  e.innerHTML=`<section><span>${jicon(f.k,40)}</span><div><b>${T`${JOK[f.k].n}이(가) 부서졌어요!`}</b><p>${T('손님에게 산 가짜 장비였어요. 가짜는 한 번 팔고 나면 부서져요.')}${f.old?'<br>'+T`전에 끼던 ${JOK[f.old.k].n}을(를) 다시 꼈어요.`:''}</p></div><button class="go">${T('확인')}</button></section>`;
  e.querySelector('button').onclick=()=>e.remove();$('game').append(e)};setTimeout(go,600)}
{const D=DL76.gear,_g=D.goods;D.goods=v=>{const h=_g(v);return v.k==='gear'&&!v.seen?h.replace(/<\/p><\/div>$/,`<br><u class="fw88">${T('가짜일 수도 있어요. 가짜는 한 번 팔면 부서져요.')}</u></p></div>`):h}}
{const st=document.createElement('style');st.textContent=`
#fk88{position:absolute;inset:0;z-index:70;background:#0a1420c0;display:flex;align-items:center;justify-content:center;animation:mx84b .3s}#fk88 section{display:flex;align-items:center;gap:12px;width:400px;box-sizing:border-box;background:#fff6dc;border:3px solid #b0392a;box-shadow:0 4px 0 #2a0f20;padding:12px 16px}#fk88 section>span{flex:none;filter:grayscale(1)}#fk88 section>div{flex:1;min-width:0}#fk88 b{display:block;font:400 13px/18px 'Galmuri11B',sans-serif;color:#b0392a}#fk88 p{margin:2px 0 0;font:11px/15px 'Galmuri11',sans-serif;color:#3b1f2b;word-break:keep-all}#game #fk88 button{flex:none;white-space:nowrap}
.fw88{text-decoration:none;color:#b0392a}
`;document.head.appendChild(st)}
/* a filled gear slot is light, so brown gear does not vanish into the wood, and a new piece flashes */
let NW88={g:null,k:[],t:{}};
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.jok||!$('shelf'))return;const ks=G.jok.map(j=>j.k),now=Date.now();if(NW88.g===G&&!modalOn())ks.forEach(k=>{if(!NW88.k.includes(k))NW88.t[k]=now});if(NW88.g!==G||!modalOn())NW88={g:G,k:ks,t:NW88.g===G?NW88.t:{}};
  document.querySelectorAll('#shelf .g8c').forEach((e,i)=>{const j=G.jok.find(x=>jSlot(x.k)===SLK[i]);if(j&&now-(NW88.t[j.k]||0)<2400){e.classList.add('nw88');e.style.animationDelay=-(now-NW88.t[j.k])+'ms'}})}}
{const st=document.createElement('style');st.textContent=`
#game .hshelf .g8c:not(.e){background:#f3e0b8;box-shadow:inset 0 0 0 1px #3a1f0c}#game .hshelf .g8c.st7{box-shadow:inset 0 -3px 0 var(--sc7),inset 0 0 0 1px #3a1f0c}#game .hshelf .g8c.on7{background:color-mix(in srgb,var(--sc7) 42%,#fff3d0)}
#game .hshelf .g8c.nw88{animation:nw88 .6s ease-in-out 4}@keyframes nw88{50%{background:#fff;box-shadow:0 0 0 2px #ffe14d,0 0 9px 3px #ffe14d;transform:scale(1.12)}}
`;document.head.appendChild(st)}
/* V749: multipliers never show a long tail of decimals */
{const r2=x=>typeof x==='number'?+x.toFixed(2):x;const _s=score40;score40=function(){const R=_s.apply(this,arguments);if(R){R.mult=r2(R.mult);R.chips=r2(R.chips);(R.steps||[]).forEach(s=>{s.C=r2(s.C);s.M=r2(s.M);if('v' in s)s.v=r2(s.v)})}return R}}
/* what you wear now stands next to what you could wear, wherever gear is offered */
function worn89(k,o){if(o===undefined)o=jOcc(k);if(!o)return `<div class="wn89 e"><small>${SLN[jSlot(k)]}</small><p>${T('지금 이 칸은 비어 있어요')}</p></div>`;const c=JOK[o.k].cur&&JOK[o.k].cur(o);
  return `<div class="wn89"><small>${T('지금 낀 것')}</small><div>${jicon(o.k,24)}<span><b>${JOK[o.k].n}</b><p>${JOK[o.k].d}${c?` <u>${c}</u>`:''}</p></span></div></div>`}
{const _p=packOpen;packOpen=function(k){const r=_p.apply(this,arguments);if(k==='pG'){const P=$('panel');P.classList.add('pg89');P.querySelectorAll('[data-pg]').forEach(b=>{const c=b.closest('.sh4'),n=c.dataset.k89;const em=c.querySelector('p em');if(em){if(em.previousSibling&&em.previousSibling.nodeName==='BR')em.previousSibling.remove();em.remove()}
   b.insertAdjacentHTML('beforebegin',worn89(n));const o=jOcc(n);if(o)b.innerHTML=T('바꾸기')+` <small>(${T`코인 +${jSv(o)}`})</small>`})}return r}}
{const _c=closeModal;closeModal=function(){$('panel').classList.remove('pg89');return _c.apply(this,arguments)};const _m=modal;modal=function(){$('panel').classList.remove('pg89');return _m.apply(this,arguments)}}
for(const q of ['gear','upg']){const D=DL76[q],_g=D.goods;D.goods=v=>_g(v).replace(/<br><em>.*?<\/em>/,'')+(v.j?worn89(v.j):'')}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop||!$('panel').classList.contains('shopC'))return r;$('panel').querySelectorAll('[data-bj]').forEach(b=>{const k=G.shop.j[+b.dataset.bj],c=b.closest('.sh4'),o=k&&jOcc(k);if(!o)return;const em=c.querySelector('p em');if(em)em.innerHTML=`${T('지금')} ${jicon(o.k,14)} ${T`코인 +${jSv(o)}`}`;
   const a=(c.dataset.tip||'|||').split('|');while(a.length<4)a.push('');a[1]=(a[1]||'').replace(/(교체: |Swap: |Replaces: ).*$/,'').replace(em?em.textContent:'\u0000','');a[3]=(a[3]?a[3]+'<br>':'')+qa(`<b>${T('지금 낀 것')}: ${JOK[o.k].n}</b> ${JOK[o.k].d}`);c.dataset.tip=a.join('|')});return r}}
{const st=document.createElement('style');st.textContent=`
#game .wn89{box-sizing:border-box;width:100%;background:#efe0c2;border:1px dashed #a5815a;padding:3px 6px 4px;text-align:left}#game .wn89>small{display:block;background:none!important;padding:0!important;margin:0!important;font:9px/11px 'Galmuri9',sans-serif;color:#8a5a30}#game .wn89>div{display:flex;gap:6px;align-items:center}#game .wn89 .pic,#game .wn89 i{flex:none}#game .wn89 span{min-width:0;flex:1}#game .wn89 b{display:block;font:400 11px/13px 'Galmuri11',sans-serif!important;color:#4a2c1a;padding:0!important}#game .wn89 p{margin:0!important;font:9px/11px 'Galmuri9',sans-serif!important;color:#6a4a30;word-break:keep-all}#game .wn89 u{text-decoration:none;color:#c0561f}
#panel.pg89 .pkt .sh4{padding:6px 6px 7px!important;gap:3px!important}#panel.pg89 .pkt .sh4>div:not(.wn89){flex:1}#panel.pg89 .pkt .wn89{flex:none!important;padding:3px 6px 4px!important}#panel.pg89 .pkt .stg{position:absolute;left:4px;top:4px}#panel.pg89 .pkt .dl78{right:4px;top:4px;border:0;line-height:13px}#panel.pg89 .pkt button small{font-size:9px}#panel.pg89 .pkt .du79{left:4px;top:18px}#panel.pg89 .pkn{margin:0 0 4px!important}
#game #panel.pg89{padding-top:5px!important;padding-bottom:5px!important}#panel.pg89 .pkt .jsl{display:none}#panel.pg89 h2{margin:0 0 2px!important}#panel.pg89 .pkt{margin:2px 0!important}html[lang=en] #panel.pg89 .pkt .sh4>div:not(.wn89) p{font-size:9px;line-height:11px;margin-top:1px}html[lang=en] #panel.pg89 .wn89 p{line-height:10px!important}
#panel .gd76{flex-wrap:wrap}#panel .gd76>.wn89{flex:0 0 100%}#panel .gd76>div:not(.wn89){flex:1 1 60%}
#game #panel.shopC .sh4.j87 em{display:flex;align-items:center;gap:2px;line-height:14px;white-space:nowrap}
`;document.head.appendChild(st)}
