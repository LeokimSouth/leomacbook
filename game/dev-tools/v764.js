/* V764: a tidy shop. Every item is a small tile on one grid; one detail box explains the chosen item and holds its buttons.
   The older shop is still built underneath (hidden) and does the buying, so all of its rules keep working. */
let SEL64=null,SHP64=null;const MAP64=new Map();
{const _g=gpos;gpos=function(el){const c=el&&el.closest&&el.closest('.old64 .sh4'),m=c&&MAP64.get(c);return _g(m&&m.isConnected?m:el)}}
const coin64=n=>`<span class="cn64"><i class="coin"></i>${n}</span>`;
function items64(){const P=$('panel'),S=G.shop,L=[],q=(s,k)=>P.querySelector(`.old64 [data-${s}="${k}"]`);
  S.j.forEach((k,i)=>{const b=k&&q('bj',i);if(!b)return L.push({t:'j',i,no:1});const c=b.closest('.sh4'),o=jOcc(k),fd=c.querySelector('.fd62'),tag=(s,cl)=>{const e=c.querySelector(s);return e?`<i class="tg64 ${cl}" style="${s==='.stg'?'background:'+SETS[SET_OF[k]].c:s==='.dl78'?'background:'+getComputedStyle(e).backgroundColor:''}">${e.textContent}</i>`:''};
    L.push({t:'j',i,c,r:JOK[k].r,ic:s=>jicon(k,s),n:JOK[k].n,sub:SLN[jSlot(k)],d:JOK[k].d,p:JPRICE[JOK[k].r],b,set:tag('.stg','a64'),pct:tag('.dl78',''),duo:tag('.du79','u64'),o,fd,fp:fd?fdP62(k):0})});
  S.c.forEach((k,i)=>{const b=k&&q('bc',i);if(!b)return L.push({t:'c',i,no:1});L.push({t:'c',i,c:b.closest('.sh4'),ic:s=>cicon(k,s),n:CONS[k].n.replace(/ (지도|Map)\s*$/,''),sub:CONS[k].map?T('족보 지도'):T('미끼'),d:CONS[k].d,lv:CONS[k].map?`Lv${hlv(CONS[k].map)} → ${hlv(CONS[k].map)+1}`:'',p:cPrice(k),b,full:!CONS[k].map&&G.cons.length>=CMAX})});
  (S.p||[]).forEach((k,i)=>{const b=k&&q('bp',i);if(!b)return L.push({t:'p',i,no:1});L.push({t:'p',i,c:b.closest('.sh4'),ic:s=>pk79(k,s),n:PACKS[k].n,sub:T('꾸러미'),d:PACKS[k].d,p:packP(k),b})});
  const f=$('frg');if(f){const l=G.rodLv||0,ms=RMS40.find(m=>m[0]>l),mx=l>=RODMAX;L.push({t:'f',i:0,c:f.closest('.sh4'),ic:s=>micon(2,s),n:mx?`${T('낚싯대')} +${l}`:`${T('낚싯대')} +${l} → +${l+1}`,sub:T('대장간'),d:`${T('강화할 때마다 모든 판매 배율 +1, 감는 힘 증가')}${ms?`<br><em>+${ms[0]}: ${ms[1]}</em>`:''}`,lv:mx?'':`${T('성공률')} ${ENHR[Math.min(l,14)]}%${l>=7?' · '+T('실패하면 -1'):''}`,p:forgeCost(l),b:f,off:S.f?T('오늘은 끝'):mx?T('최대'):''})}
  return L}
function tile64(x,n){if(x.no)return `<div class="tl64 no">${x.t==='p'?T('열었어요'):T('팔렸어요')}</div>`;return `<button class="tl64 ${x.t} r${x.r||0}${x.b.disabled&&!x.off?' poor':''}" data-s64="${n}">${x.t==='j'?x.set||'<i class="tg64 a64 e64"></i>':''}<span class="tp64">${x.ic(30)}${x.duo||''}</span><b>${x.n}</b><span class="pr64">${x.off?`<span class="cn64">${x.off}</span>`:coin64(x.p)}${x.pct||''}</span></button>`}
function det64(x){const D=$('dt64');if(!D)return;if(!x){D.innerHTML=`<p class="dn64">${T('살 수 있는 물건을 모두 샀어요')}</p>`;return}
  const act=x.t==='j'?(x.o?T('바꿔 끼기'):T('사서 끼기')):x.t==='c'?(x.full?T('자리 없음'):x.lv?T('배우기'):T('사기')):x.t==='p'?T('열어 보기'):x.off||x.act||T('강화하기');
  D.innerHTML=`<span class="di64">${x.ic(48)}</span><div class="dx64"><div class="dh64"><b>${x.n}</b><small>${x.sub}</small>${x.lv?`<small class="lv">${x.lv}</small>`:''}${x.set||''}${x.pct||''}${x.duo||''}</div><p>${x.d}</p>${x.o?`<div class="dw64">${T('지금')} ${jicon(x.o.k,16)} <span>${JOK[x.o.k].n}</span><u>${T`바꾸면 코인 +${jSv(x.o)}`}</u></div>`:''}</div>
   <div class="da64"><button class="go b64" ${x.b.disabled?'disabled':''}><span>${act}</span>${x.off||x.full?'':coin64(x.p)}</button>${x.fd?`<button class="ghost f64" ${x.fd.disabled?'disabled':''}><span>${T('먹이기')}</span>${coin64(x.fp)}</button>`:''}</div>`;
  D.querySelector('.b64').onclick=()=>x.b.click();const f=D.querySelector('.f64');if(f)f.onclick=()=>x.fd.onclick({stopPropagation(){}});
  D.querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',()=>{}));}
function tidy64(fx){const P=$('panel'),S=G.shop,g8=P.querySelector('.gear8');if(!g8)return;
  const O=document.createElement('div');O.className='old64';const keep=[...P.children].filter(e=>!e.classList.contains('setup7'));keep.forEach(e=>O.append(e));P.prepend(O);
  const sets=g8.nextElementSibling;
  if(SHP64!==S){SHP64=S;SEL64=null}
  const L=items64(),J=L.map((x,n)=>[x,n]),of=t=>J.filter(a=>a[0].t===t),row=t=>of(t).map(a=>tile64(...a)).join(''),nj=of('j').length,nc=of('c').length,np=of('p').length;
  const V=document.createElement('div');V.className='vw64';V.innerHTML=`
   <h3 style="--g:#c0561f"><b>${T('장비')}</b><small>${P.querySelector('.old64 .dl78')?T('▲▼ 사서 끼면 한 번 팔 때 점수가 달라지는 정도'):''}</small><button class="ghost" id="rr64" ${$('rr').disabled?'disabled':''}>${T('새로고침')} ${coin64(S.rr)}</button></h3>
   <div class="g64" style="--n:${nj}">${row('j')}</div>
   <div class="h64" style="--n:${nc+np+1}"><h3 style="--g:#3a8f5a;grid-column:span ${nc}"><b>${T('미끼 · 지도')}</b><small>${T('미끼')} ${G.cons.length}/${CMAX}</small></h3><h3 style="--g:#7a4fb0;grid-column:span ${np}"><b>${T('꾸러미')}</b><small>${T('열어서 골라요')}</small></h3><h3 style="--g:#2f6fb0"><b>${T('대장간')}</b></h3></div>
   <div class="g64" style="--n:${nc+np+1}">${row('c')}${row('p')}${row('f')}</div>
   <div id="dt64"></div>
   <h3 style="--g:#8a6a50"><b>${T('내 장비')}</b><small>${G.jok.length}/8 · ${T('낚싯대')} +${G.rodLv||0}</small><button class="ghost" data-o64="su78">${T('내 세팅 보기')}</button><button class="ghost" data-o64="shDk">${T('낚시터 보기')}</button><button class="ghost" data-o64="shFr" ${S.fr?'disabled':''}>${T('무료 방생 1마리')}</button></h3>
   <div class="m64"></div>`;
  O.after(V);const m=V.querySelector('.m64');m.append(g8);if(sets)m.append(sets);
  MAP64.clear();V.querySelectorAll('[data-s64]').forEach(b=>{const x=L[+b.dataset.s64];MAP64.set(x.c,b.querySelector('.tp64'));b.onclick=()=>{SEL64=[x.t,x.i];sfx.tick?sfx.tick():tone(520,.04,'square',.04);pick()}});
  const pick=()=>{let n=SEL64?L.findIndex(x=>!x.no&&x.t===SEL64[0]&&x.i===SEL64[1]):-1;if(n<0){n=SEL64?L.findIndex(x=>!x.no&&x.t===SEL64[0]):-1;if(n<0)n=L.findIndex(x=>!x.no);}V.querySelectorAll('[data-s64]').forEach(b=>b.classList.toggle('on',+b.dataset.s64===n));det64(L[n])};pick();
  V.querySelectorAll('[data-o64]').forEach(b=>b.onclick=()=>{const o=$(b.dataset.o64);o&&o.onclick&&o.onclick({stopPropagation(){}})});$('rr64').onclick=()=>$('rr').click();
  if(fx&&fx.rr)V.querySelectorAll('.tl64').forEach((e,i)=>{e.classList.add('rin2');e.style.animationDelay=i*40+'ms'});if(fx&&fx.forge){const f=V.querySelector('.tl64.f');f&&f.classList.add(fx.forge)}
  P.classList.add('v64');V.querySelectorAll('.tl64.poor').forEach(b=>b.addEventListener('pointerdown',()=>bossSay('poor',2)))}
{const _m=modal;modal=function(){const P=$('panel');if(P)P.classList.remove('v64');return _m.apply(this,arguments)};
 const _s=shop40;shop40=function(msg,fx){const r=_s.apply(this,arguments);const P=$('panel');if(G&&G.v71&&G.shop&&P&&P.classList.contains('shopC')&&!P.classList.contains('v64')&&$('nxt2'))tidy64(fx);return r}}
{const st=document.createElement('style');st.textContent=`
#game #modal.shp .panel.v64{height:344px!important;max-height:344px!important;overflow:hidden!important;padding:4px 8px!important;box-sizing:border-box}
.old64{display:none!important}
.vw64{display:flex;flex-direction:column;gap:2px;height:100%;color:#4a2c1a}
#game .vw64 h3{display:flex;align-items:center;gap:6px;height:15px;margin:0!important;padding:0!important;border:0!important;border-bottom:2px solid var(--g)!important;box-sizing:border-box;min-width:0;background:none!important}
#game .vw64 h3 b{font:400 12px/14px 'Galmuri11B',sans-serif;color:var(--g);white-space:nowrap}#game .vw64 h3 small{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50;white-space:nowrap;margin-right:auto;min-width:0}
#game #panel .vw64 h3 button{flex:none;display:flex;align-items:center;gap:4px;width:auto!important;min-height:0!important;height:14px!important;margin:0 0 1px!important;padding:0 6px!important;font:9px/11px 'Galmuri9',sans-serif!important;background:#fff6df!important;color:#4a2c1a!important;border:1px solid #7a4a2a!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important}#game #panel .vw64 h3 button:disabled{opacity:.45}
.h64,.g64{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:4px}.h64{gap:4px}
#game #panel .tl64{position:relative;display:flex;flex-direction:column;align-items:center;gap:0;height:73px;width:100%!important;min-height:0!important;min-width:0;margin:0!important;padding:1px 2px 2px!important;box-sizing:border-box;background:#fffaf0!important;color:#4a2c1a!important;border:2px solid #b08a5c!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important;white-space:normal;overflow:hidden;transition:transform .1s}
#game #panel .g64:has(.tl64.j) .tl64{height:85px}#game #panel .tl64.j{padding-top:0!important}#game #panel .tl64.r1{background:#eef5ff!important}#game #panel .tl64.r2{background:#fff3c4!important}#game #panel button.tl64:hover{border-color:#7a4a2a!important}#game #panel .tl64.on{border-color:#e0632a!important;box-shadow:inset 0 0 0 1px #e0632a!important}
#game #panel .tl64.no{justify-content:center;background:#ead9b8!important;border:2px dashed #c9ae84!important;color:#a58a66!important;font:9px/12px 'Galmuri9',sans-serif}
.tp64{position:relative;display:flex;align-items:center;justify-content:center;height:30px;width:100%;flex:none}#game .tl64 .a64{display:block;width:100%;margin:0;padding:0;flex:none;height:12px;box-sizing:border-box}.e64{visibility:hidden}.pr64{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;margin-top:auto}.vw64>*{flex:none}
#game .tg64{font:9px/12px 'Galmuri9',sans-serif;font-style:normal;color:#fff;background:#e8842a;padding:0 3px;white-space:nowrap;text-align:center;text-shadow:0 1px 0 #0006}#game .tl64 .u64{position:absolute;right:0;top:0}
#game .tl64 b{font:400 10px/11px 'Galmuri11',sans-serif;height:23px;display:flex;align-items:center;justify-content:center;text-align:center;word-break:keep-all;text-wrap:balance;width:100%}
#game .cn64{display:inline-flex;align-items:center;gap:3px;font:400 11px/13px 'Galmuri11',sans-serif;color:#8a4a12;white-space:nowrap}#game .cn64 .coin{width:10px;height:10px;margin:0;flex:none}#game .tl64.poor>*{opacity:.5}
#dt64{display:flex;align-items:center;gap:8px;height:63px;flex:none;box-sizing:border-box;padding:0 8px;background:#fff6df;border:2px solid #e0632a}.di64{flex:none;width:50px;display:flex;justify-content:center}.dx64{flex:1;min-width:0}.dh64{display:flex;align-items:center;gap:5px;white-space:nowrap}
#game .dh64 b{font:400 13px/15px 'Galmuri11',sans-serif;color:#7a3a1c}#game .dh64 small{font:9px/12px 'Galmuri9',sans-serif;color:#8a6a50}#game .dh64 small.lv{color:#2f7a42}
#game #panel #dt64 p{margin:1px 0!important;font:10.5px/13px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;word-break:keep-all;text-align:left}#game #dt64 p em{font-style:normal;color:#c0561f}.dw64{display:flex;align-items:center;gap:4px;font:9px/14px 'Galmuri9',sans-serif;color:#8a5a34;white-space:nowrap}.dw64 u{text-decoration:none;color:#c0561f;margin-left:4px}#game #panel .dn64{width:100%;text-align:center!important}
.da64{flex:none;width:104px;display:flex;flex-direction:column;gap:5px}#game #panel .da64 button{display:flex;align-items:center;justify-content:space-between;width:100%!important;min-height:0!important;height:24px!important;margin:0!important;padding:0 7px!important;font:11px/14px 'Galmuri11',sans-serif!important;border-image:none!important;border:2px solid #7a3a1c!important;box-shadow:0 2px 0 #3a1f12!important;text-shadow:none!important;white-space:nowrap}#game #panel .da64 .b64{background:#ffd05a!important;color:#4a2c1a!important}#game #panel .da64 .f64{background:#bfe3a4!important;color:#23401c!important}#game #panel .da64 button:disabled{opacity:.45}.da64 .cn64{margin-left:auto}
.m64{display:flex;gap:6px;align-items:center;min-height:0}#game #panel .m64 .gear8{display:flex;gap:3px;margin:0!important;flex:none}
#game #panel.shopC .m64 .gear8 .sr{height:29px!important;min-height:0!important;box-sizing:border-box}#game #panel .m64 .sr .gsn{display:none!important}#game #panel .m64 .set7 b{display:none}#game #panel .m64>:last-child:not(.gear8){display:flex;flex-wrap:wrap;gap:2px 3px;margin:0!important;padding:0!important}#game .tl64.ok{animation:ok64 .5s}#game .tl64.bad{animation:su63 .1s 4}@keyframes ok64{40%{filter:brightness(1.6);transform:scale(1.05)}}
`;document.head.appendChild(st)}


/* V765: calmer pace (one thing at a time) and steady cards */
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71)return r;if(G.day!==1||G.final){G.tdO=null}
  const c=G.casts,g=(G.dkT?1:0);if(G.vq&&G.vq.length){if(G.day===2||G.final)G.vq=g?G.vq.slice(0,1):[];else{const v=[c-4-rnd76(3)];if(U4('guest')&&c>9)v.push(v[0]-4);G.vq=v.filter(x=>x>0);if(g)G.vq[0]=c-1}}return r}}
{const st=document.createElement('style');st.textContent=`#shl40 .shc:hover{transform:none!important}@media(hover:hover){#game #shl40 .shc:hover{scale:1!important;filter:brightness(1.05) drop-shadow(0 0 0 #fff) drop-shadow(0 0 4px #fff0a0)!important}}
#game .bnc:hover,#game .tc80:hover{translate:none!important}#game .pg80 .fc:hover,.hg53>button:not(:disabled):hover,#game .eo62 button:hover{transform:none!important}#game .eo62 button:hover,#game .tc80:hover,#game .bnc:hover{filter:brightness(1.04);box-shadow:0 0 0 2px #ffd23f!important}`;document.head.appendChild(st)}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);const c=$('ch63'),s=$('set72');if(s)s.style.top=c&&c.offsetHeight?c.offsetTop+c.offsetHeight+3+'px':''}}
/* V766: the corner box says what it does: spend a feel star to change one fish's number */
{const lb=r=>r===1?1:r>10?'JQK'[r-11]:r;
adjUI=function(){if(!G||!G.v71)return;let a=$('adj40');if(!a){$('stage').insertAdjacentHTML('beforeend','<div id="adj40"></div>');a=$('adj40')}
  if(!a.classList.contains('v66')){a.className='v66';a.innerHTML=`<div class="ah66"><b>${T('숫자 바꾸기')}</b><span class="tv"></span></div><p></p><div class="ab66"><button class="ab" id="adjM"></button><button class="ab" id="adjP"></button></div>`;$('adjM').onclick=()=>adjDo(-1);$('adjP').onclick=()=>adjDo(1)}
  const c=adjSel(),n=G.tas||0,idle=phase==='idle'&&!modalOn(),M=c&&(n>0||c.r0)&&adjOk(c,-1),Q=c&&(n>0||c.r0)&&adjOk(c,1);a.style.display=(idle&&G.casts!=null)?'flex':'none';a.querySelector('.tv').innerHTML=`${T('손맛')} <i>✦${n}</i>/${tasMax()}`;
  a.querySelector('p').textContent=M||Q?'':!G.net.length?T('물고기를 낚으면 쓸 수 있어요'):!n&&!(c&&c.r0)?T('완벽하게 낚으면 손맛 ✦가 모여요'):!c?T('어망에서 물고기 1마리를 눌러요'):T('이 물고기는 더 바꿀 수 없어요');a.classList.toggle('rd66',!!(M||Q));
  for(const [id,o,d] of [['adjM',M,-1],['adjP',Q,1]]){const b=$(id);b.disabled=!o;b.innerHTML=c&&o?`${lb(c.r)} → <b>${lb(c.r+d)}</b>`:d<0?'−1':'+1'}
  a.dataset.tip=T('숫자 바꾸기')+'|'+qa(T('어망 물고기 1마리를 고르고 손맛 ✦ 1개를 쓰면 숫자가 1 바뀌어요. 물고기마다 한 번만 돼요.'))+'||'}}
{const st=document.createElement('style');st.textContent=`#game #act.pick{visibility:hidden!important}
#game #adj40.v66{position:absolute;right:6px;bottom:5px;left:auto;top:auto;width:146px;height:44px;box-sizing:border-box;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:3px;padding:3px 6px 4px;background:#2a1c14ee;border:2px solid #7a5535;color:#ffe9c0;transform:none;z-index:6}
#game .ah66{display:flex;align-items:center;justify-content:space-between;white-space:nowrap}#game .ah66 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#fff4df}#game .ah66 .tv{font:9px/12px 'Galmuri9',sans-serif;color:#cbb594;margin:0}#game .ah66 .tv i{font-style:normal;color:#ffe14d;font-size:11px}
#game #adj40 p{margin:0!important;font:9px/16px 'Galmuri9',sans-serif;color:#d8c3a0;text-align:center;white-space:nowrap}#game #adj40.rd66 p{display:none}#game .ab66{display:none;gap:5px}#game #adj40.rd66 .ab66{display:flex}
#game #adj40 .ab66 button{flex:1;width:auto!important;height:18px!important;min-height:0!important;margin:0!important;padding:0!important;font:11px/14px 'Galmuri11',sans-serif!important;background:#ffd05a!important;color:#4a2c1a!important;border:1px solid #fff0b8!important;border-radius:0!important;box-shadow:none!important}#game #adj40 .ab66 button:disabled{opacity:.3}#game #adj40 .ab66 b{font-weight:400;color:#b0381c}`;document.head.appendChild(st)}
{const _o=offer63;offer63=function(L,next){G.chR=(G.round||0)+1;return _o.apply(this,arguments)}}

/* V767: the blacksmith engraves a mark on worn gear (a choice of three); the rod grows by itself after every market day */
const ENP67=3,okEn67=(j,s)=>{const v=(j.im||{})[s]||0;return v<3&&(v||Object.keys(j.im||{}).length<IMX62)};
function roll67(S){if(!S.mk){const own=G.jok.map(j=>SET_OF[j.k]).filter(Boolean),a=SF62.slice().sort(()=>Math.random()-.5);const o=own.length?own[rnd76(own.length)]:a[0];S.mk=[o].concat(a.filter(s=>s!==o).slice(0,2)).sort(()=>Math.random()-.5)}return S.mk}
function engr67(back){const S=G.shop,L=roll67(S),w0=pow78();let cur=S.mk0!=null?S.mk0:0;
  const draw=()=>{const s=L[cur];modal(`<div class="fh62"><span class="r1">${evi62('order',0,40)}</span><div><h2>${T('각인 새기기')}</h2><p>${T('각인을 하나 고르고, 새길 장비를 눌러요. III이 되면 그 세트로도 쳐요.')}</p></div></div>
   <div class="mk67">${L.map((m,i)=>`<button class="${i===cur?'on':''}" data-mk="${i}" style="--sc7:${SETS[m].c}"><b>${SETS[m].n}</b><span>${imD62(m,1)}</span></button>`).join('')}</div>
   <div class="fg62">${G.jok.filter(j=>!j.fk).map(j=>{const v=(j.im||{})[s]||0,ok=okEn67(j,s),h=ok?Object.assign({},j,{im:Object.assign({},j.im,{[s]:v+1})}):j,p=ok&&w0?Math.round(100*(pow78(G.jok.map(x=>x===j?h:x))/w0-1)):0;
    return `<button class="fc62" data-en="${G.jok.indexOf(j)}" ${ok?'':'disabled'}><span class="ic">${jicon(j.k,34)}</span><b>${JOK[j.k].n}</b><small class="im67">${imt62(j)||T('각인 없음')}</small><p>${ok?`${SETS[s].n} ${v?RN62[v]+' → ':''}${RN62[v+1]}`:v>=3?T('이미 III이에요'):T('각인 자리가 없어요')}</p>${p>0?`<q>▲${Math.min(999,p)}%</q>`:''}</button>`}).join('')}</div>
   <div class="row"><span class="note">${T('한 장비에 각인은 세 가지까지')}</span><button class="ghost" id="enX">${T('그만두기')}</button></div>`);const P=$('panel');P.classList.add('p62','pn67');
   P.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{if(P.dataset.bz)return;cur=S.mk0=+b.dataset.mk;tone(520,.04,'square',.04);draw()});$('enX').onclick=()=>{if(!P.dataset.bz)back()};
   P.querySelectorAll('[data-en]').forEach(b=>b.onclick=()=>{if(P.dataset.bz||G.coins<ENP67||S.f)return;const j=G.jok[+b.dataset.en];if(!okEn67(j,s))return;P.dataset.bz=1;G.coins-=ENP67;S.f=1;const had=sc62(j).map(x=>x[2]);j.im=Object.assign({},j.im,{[s]:((j.im||{})[s]||0)+1});b.classList.add('ate');sfx.stamp&&sfx.stamp();shake();b.querySelector('.im67').innerHTML=imt62(j);
    setTimeout(()=>{delete P.dataset.bz;const n=sc62(j).find(x=>!had.includes(x[2])&&!(META.isc||{})[x[0]+x[1]]);if(n)secret62(j,n,back);else back()},800)})};draw()}
{const _i=items64;items64=function(){const L=_i.apply(this,arguments),x=L.find(o=>o.t==='f'),S=G.shop;if(!x)return L;const none=!G.jok.some(j=>!j.fk);
  Object.assign(x,{n:T('각인 새기기'),ic:s=>evi62('order',0,s),d:T('각인 하나를 골라 내 장비에 새겨요. 팔 때마다 힘을 보태요.'),lv:T('가게에 올 때마다 1번'),p:ENP67,off:S.f?T('오늘은 끝'):none?T('장비 없음'):'',b:{disabled:!!S.f||none||G.coins<ENP67,click(){sfx.page();engr67(()=>shop40())}},act:T('새기러 가기')});return L}}
{const _s=shop40;shop40=function(){let up=null;if(G&&G.v71&&!G.dadNext&&G.rdD!==day63()&&(!G.shop||!G.rdD)){G.rdD=day63();if(!G.shop&&(G.rodLv||0)<RODMAX){G.rodLv=(G.rodLv||0)+1;G.rdU=1;rodUI()}}
  const r=_s.apply(this,arguments);if(G&&G.rdU&&$('panel').classList.contains('v64')){G.rdU=0;up=RMS40.find(m=>m[0]===G.rodLv);const p=$('bs75')&&$('bs75').querySelector('p');if(up&&p)p.textContent=T`낚싯대가 +${G.rodLv}로 자랐군! ${up[1]}!`}return r}}
{const st=document.createElement('style');st.textContent=`.mk67{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:4px 0 6px}#game #panel .mk67 button{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%!important;min-height:0!important;height:40px!important;margin:0!important;padding:0 4px!important;background:#fffaf0!important;color:#4a2c1a!important;border:2px solid var(--sc7)!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important;opacity:.75;white-space:nowrap}#game #panel .mk67 button.on{opacity:1;background:#fff0c0!important;box-shadow:0 0 0 2px #e0632a!important}#game .mk67 b{width:calc(100% + 8px);background:var(--sc7);color:#fff;font:400 11px/16px 'Galmuri11',sans-serif;text-shadow:0 1px 0 #0006;flex:none}#game .mk67 span{font:10px/16px 'Galmuri9',sans-serif}#game .im67{display:flex!important;gap:2px;justify-content:center;flex-wrap:wrap;min-height:13px}#game #panel .fc62:disabled{opacity:.45}`;document.head.appendChild(st)}

