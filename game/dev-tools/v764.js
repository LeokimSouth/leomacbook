/* V764: a tidy shop. Every item is a small tile on one grid; one detail box explains the chosen item and holds its buttons.
   The older shop is still built underneath (hidden) and does the buying, so all of its rules keep working. */
let SEL64=null,SHP64=null;const MAP64=new Map();
{const _g=gpos;gpos=function(el){const c=el&&el.closest&&el.closest('.old64 .sh4'),m=c&&MAP64.get(c);return _g(m&&m.isConnected?m:el)}}
const coin64=n=>`<span class="cn64"><i class="coin"></i>${n}</span>`;
function items64(){const P=$('panel'),S=G.shop,L=[],q=(s,k)=>P.querySelector(`.old64 [data-${s}="${k}"]`);
  S.j.forEach((k,i)=>{const b=k&&q('bj',i);if(!b)return L.push({t:'j',i,no:1});const c=b.closest('.sh4'),o=jOcc(k),fd=c.querySelector('.fd62'),tag=(s,cl)=>{const e=c.querySelector(s);return e?`<i class="tg64 ${cl}" style="${s==='.stg'?'background:'+SETS[SET_OF[k]].c:s==='.dl78'?'background:'+getComputedStyle(e).backgroundColor:''}">${e.textContent}</i>`:''};
    L.push({t:'j',i,k,c,r:JOK[k].r,ic:s=>jicon(k,s),n:JOK[k].n,sub:SLN[jSlot(k)],d:JOK[k].d,p:JPRICE[JOK[k].r],b,set:tag('.stg','a64'),pct:tag('.dl78',''),duo:tag('.du79','u64'),o,fd,fp:fd?fdP62(k):0})});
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

/* V768: shop tiles explain themselves (no second detail box). Packs give way to pond works: each one changes many fish at once.
   A pond pushed far enough in one direction earns a name with its own power. */
const qr68=d=>C52I[d.n],nid68=()=>'d'+(++CID)+'_'+(Math.random()*1e6|0),mk68=(s,r,m)=>{const d={id:nid68(),n:C52[s][r-1],fat:0,nw:1};if(m)d.m=m;return d};
const cnt68=(D,f)=>{const n={};D.forEach(d=>{const q=qr68(d);if(q){const k=f(q);n[k]=(n[k]||0)+1}});return Object.keys(n).sort((a,b)=>n[b]-n[a]).map(k=>[k,n[k]])};
const swap68=(D,L,f)=>{const ch=[],S=new Set(L);return {deck:D.map(d=>{if(!S.has(d))return d;const c=Object.assign({},d);f(c,qr68(d));ch.push([d,c]);return c}),ch}};
const add68=(D,L)=>({deck:D.concat(L),ch:L.map(d=>[null,d])}),cut68=(D,L)=>{const S=new Set(L);return {deck:D.filter(d=>!S.has(d)),ch:L.map(d=>[d,null])}};
const ord68=(D,f)=>D.filter(qr68).sort((a,b)=>f(qr68(a))-f(qr68(b)));
/* o.s suit, o.r number, o.m trait, n how many */
const WK68={
 suit:{n:T('물길 돌리기'),i:'pSuit',p:5,b:9,s:'shape',o:D=>{const L=cnt68(D,q=>q.suit).map(a=>a[0]);return {s:L[Math.random()<.65?0:1]||SK[0]}},d:(o,n)=>T`다른 물고기 ${n}마리가 모두 ${sicon(o.s,10)} 모양이 돼요`,f:(D,o,n)=>{const c=Object.fromEntries(cnt68(D,q=>q.suit));return swap68(D,ord68(D,q=>c[q.suit]*20+q.r).filter(d=>qr68(d).suit!==o.s).slice(0,n),(d,q)=>d.n=C52[o.s][q.r-1])}},
 up:{n:T('쑥쑥 키우기'),i:'tonic',p:4,b:10,s:'royal',o:()=>({}),d:(o,n)=>T`숫자가 작은 ${n}마리의 숫자가 3씩 커져요`,f:(D,o,n)=>swap68(D,ord68(D,q=>q.r).slice(0,n),(d,q)=>d.n=C52[q.suit][Math.min(13,q.r+3)-1])},
 royal:{n:T('왕관 씌우기'),i:'pRoy',p:6,b:6,s:'royal',o:()=>({}),d:(o,n)=>T`숫자가 가장 작은 ${n}마리가 J·Q·K가 돼요`,f:(D,o,n)=>{let i=0;return swap68(D,ord68(D,q=>q.r).slice(0,n),(d,q)=>d.n=C52[q.suit][10+i++%3])}},
 low:{n:T('꼬마로 되돌리기'),i:'pLow',p:4,b:9,s:'low',o:()=>({}),d:(o,n)=>T`숫자가 큰 ${n}마리가 1~5가 돼요`,f:(D,o,n)=>{let i=0;return swap68(D,ord68(D,q=>-q.r).slice(0,n),(d,q)=>d.n=C52[q.suit][i++%5])}},
 one:{n:T('숫자 맞추기'),i:'bfour',p:5,b:5,s:'pair',o:D=>({r:+cnt68(D,q=>q.r)[rnd76(3)][0]}),d:(o,n)=>T`아무 물고기 ${n}마리가 숫자 ${RL[o.r]}이(가) 돼요`,f:(D,o,n)=>{const c=Object.fromEntries(cnt68(D,q=>q.r));return swap68(D,ord68(D,q=>c[q.r]*20+q.r).filter(d=>qr68(d).r!==o.r).slice(0,n),(d,q)=>d.n=C52[q.suit][o.r-1])}},
 cut:{n:T('솎아내기'),i:'bsuit',p:3,b:10,s:'free',o:D=>({s:cnt68(D,q=>q.suit).pop()[0]}),d:(o,n)=>T`${sicon(o.s,10)}부터 차례로 ${n}마리가 떠나요`,ok:(D,o,n)=>D.length-n>=14,f:(D,o,n)=>{const c=Object.fromEntries(cnt68(D,q=>q.suit));return cut68(D,ord68(D,q=>(q.suit===o.s?0:c[q.suit]*20)+q.r).slice(0,n))}},
 trait:{n:T('특성 뿌리기'),i:'pM',p:5,b:5,s:'star',o:()=>({m:rt79()}),d:(o,n)=>T`${n}마리에게 '${TR79[o.m].n}' 특성: ${ts68(o.m)}`,ok:(D,o,n)=>D.filter(d=>qr68(d)&&!d.m).length>=n,f:(D,o,n)=>{const b=cnt68(D,q=>q.suit)[0][0];return swap68(D,ord68(D,q=>(q.suit===b?0:20)-q.r).filter(d=>!d.m).slice(0,n),d=>d.m=o.m)}},
 fat:{n:T('먹이 배'),i:'bfat',p:4,b:12,s:'run',o:()=>({}),d:(o,n)=>T`숫자가 큰 ${n}마리의 값이 영영 +15`,f:(D,o,n)=>swap68(D,ord68(D,q=>-q.r).slice(0,n),d=>d.fat=(d.fat||0)+15)},
 seq:{n:T('차례로 줄 세우기'),i:'guide',p:4,b:10,s:'run',o:()=>({r:3+rnd76(6)}),d:(o,n)=>T`${n}마리가 숫자 ${RL[o.r]}~${RL[o.r+4]}(으)로 고르게 바뀌어요`,f:(D,o,n)=>{let i=0;return swap68(D,ord68(D,q=>-Math.abs(q.r-o.r-2)).slice(0,n),(d,q)=>d.n=C52[q.suit][o.r+i++%5-1])}},
 crowd:{n:T('한 배 풀기'),i:'pF',p:4,b:12,s:'shape',o:D=>({s:(L=>L[rnd76(Math.min(2,L.length))])(cnt68(D,q=>q.suit))[0]}),d:(o,n)=>T`${sicon(o.s,10)} 물고기 ${n}마리가 새로 들어와요`,f:(D,o,n)=>add68(D,Array.from({length:n},(_,i)=>mk68(o.s,1+(i*5+3)%13)))},
 gold:{n:T('황금 손님'),i:'cGold',p:6,b:3,s:'trade',o:()=>({}),d:(o,n)=>T`황금 물고기 ${n}마리가 낚시터에 살아요`,f:(D,o,n)=>{const g=GOLDF();return add68(D,Array.from({length:n},(_,i)=>({id:nid68(),n:g[i%g.length][0],fat:0,nw:1})))}}};
const lv68=k=>(G.wl||{})[k]||0,n68=k=>k==='x'?0:WK68[k].b+(WK68[k].b>5?2:1)*lv68(k)+(WK68[k].b>5?2:1)*U4('repick'),wp68=o=>Math.max(1,(o.k==='x'?1:WK68[o.k].p+lv68(o.k))-U4('pack'));
const X68=['bswap','bsuit','bfat','bdebt','bfour','bglass','bhand'];
let mkW68=function(k){if(k==='x'){const L=X68.filter(b=>BD84[b]&&(!BD84[b].ok||BD84[b].ok())),b=L[rnd76(L.length)];return {k,b,x:BD84[b].x?BD84[b].x():null}}try{return Object.assign({k},WK68[k].o(G.deck))}catch(e){return null}};
let okW68=o=>!!o&&(o.k==='x'||!WK68[o.k].ok||WK68[o.k].ok(G.deck,o,n68(o.k)));
/* average sale with another pond: every fish keeps its own luck, so both ponds are compared on the same draws */
const h68=(id,q)=>{let h=2166136261^q*7919;for(let i=0;i<id.length;i++)h=Math.imul(h^id.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0};
function powD68(D){const G0=G.deck,P0=P78;G.deck=D;PNC68=null;try{const L=D.filter(qr68),nets=[];if(L.length<8)return 0;for(let q=0;q<30;q++){const a=L.map((d,i)=>[h68(d.nw?'n'+i:d.id,q),d]).sort((x,y)=>x[0]-y[0]).slice(0,8);nets.push(a.map(([,d],i)=>{const c=dcard(d);c.pf=[1,2,0,3,1,2,1,0][i];return c}))}
   P78={key:D.map(d=>d.n+(d.fat||0)+(d.m||'')).join()+G.round,nets,ev:{}};return pow78()}finally{G.deck=G0;P78=P0;PNC68=null}}
const base68=()=>{const k=G.deck.map(d=>d.n+(d.fat||0)+(d.m||'')).join()+G.jok.map(j=>j.k+(j.x||0)+JSON.stringify(j.im||0)).join()+JSON.stringify(G.hl);if(!base68.c||base68.k!==k){base68.k=k;base68.c=powD68(G.deck)}return base68.c};
const res68=o=>o.k==='x'?null:WK68[o.k].f(G.deck,o,n68(o.k));
const pct68=o=>{const r=res68(o),b=r&&base68();return b?Math.round(100*(powD68(r.deck)/b-1)):null};
let rollW68=function(){const w=k=>k==='x'?1:(setN(WK68[k].s)>0?2.5:1),ks=Object.keys(WK68).concat('x'),out=[];while(out.length<6&&ks.length){let r=Math.random()*ks.reduce((a,k)=>a+w(k),0),i=0;for(;i<ks.length-1&&(r-=w(ks[i]))>0;i++);const o=mkW68(ks.splice(i,1)[0]);if(okW68(o))out.push(o)}
  /* one of the three is always the best fit for the present gear */
  let bi=0,bv=-1e9;out.forEach((o,i)=>{const v=o.k==='x'?-1e6:pct68(o);if(v>bv){bv=v;bi=i}});const b=out.splice(bi,1);return b.concat(out.slice(0,2)).sort(()=>Math.random()-.5)};
rollPacks=()=>{if(G&&G.shop)G.shop.w=null;return []};
{const _r=roll2C;roll2C=function(){const L=_r.apply(this,arguments);if(!L.some(k=>HB79[k]))L[0]=rollBait79(L);return L}}
/* ---- pond names ---- */
let PNC68=null;
const PN68={mono:{n:T('한빛깔 낚시터'),a:T('한 모양'),v:[.5,.7],c:'#3a7fd0',e:l=>T`같은 모양만 3마리 이상 팔면 배율 x${[1.4,1.8][l]}`},
 royal:{n:T('왕실 낚시터'),a:'J·Q·K',v:[.35,.55],c:'#8a4fc8',e:l=>T`J·Q·K마다 배율 +${[2,4][l]}`},
 low:{n:T('꼬마 낚시터'),a:'1~5',v:[.6,.8],c:'#4a9a4a',e:l=>T`숫자 1~5마다 배율 +${[2,4][l]}`},
 twin:{n:T('쌍둥이 낚시터'),a:T('한 숫자'),v:[10,16],c:'#d0508a',e:l=>T`같은 숫자를 3마리 이상 팔면 배율 x${[1.4,1.8][l]}`},
 odd:{n:T('별난 낚시터'),a:T('특성'),v:[12,22],c:'#c07a1a',e:l=>T`특성 물고기마다 배율 +${[2,4][l]}`},
 few:{n:T('알짜 낚시터'),a:T('모두'),v:[26,18],c:'#4a8a90',e:l=>T`장날마다 캐스팅 +${[1,2][l]}`},
 many:{n:T('북적북적 낚시터'),a:T('모두'),v:[64,84],c:'#b0562a',e:l=>T`팔 때마다 값 +${[50,120][l]}`}};
function pn68(D){const own=!D;D=D||G.deck;if(own&&PNC68&&PNC68.d===D&&PNC68.l===D.length&&performance.now()-PNC68.t<80)return PNC68.o;const N=D.length,o={},R={},S={};let ro=0,lo=0,od=0;D.forEach(d=>{const q=qr68(d);if(d.m)od++;if(!q)return;R[q.r]=(R[q.r]||0)+1;S[q.suit]=(S[q.suit]||0)+1;if(q.r>10)ro++;if(q.r<6)lo++});
  const V={mono:Math.max(0,...Object.values(S)),royal:ro,low:lo,twin:Math.max(0,...Object.values(R)),odd:od,few:N,many:N};for(const k in PN68){const g=PN68[k].v.map(v=>v<1?Math.ceil(v*N):v),hit=k==='few'?g.map(x=>V[k]<=x):g.map(x=>V[k]>=x),l=hit[1]?2:hit[0]?1:0;o[k]={v:V[k],g:g[Math.min(1,l)],l,p:k==='few'?Math.min(1,g[Math.min(1,l)]/V[k]):Math.min(1,V[k]/g[Math.min(1,l)])}}
  if(own)PNC68={d:D,l:N,t:performance.now(),o};return o}
{const _t=tideScore80;tideScore80=function(sel,C,M,S){if(G&&G.v71&&sel.length){const o=pn68(),x=(k,v)=>{M=+(M*v).toFixed(2);S.push({k:'r',n:PN68[k].n+' x'+v,C,M})},a=(k,v)=>{if(v){M+=v;S.push({k:'r',n:PN68[k].n+' +'+v,C,M})}},pl=sel.filter(c=>!c.wild),n=f=>pl.filter(f).reduce((t,c)=>t+1+rep72(c,sel),0);
   if(o.many.l){const v=[50,120][o.many.l-1];C+=v;S.push({k:'r',n:PN68.many.n+' +'+v,C,M})}
   if(o.royal.l)a('royal',2*o.royal.l*n(c=>c.r>10));if(o.low.l)a('low',2*o.low.l*n(c=>c.r<6));if(o.odd.l)a('odd',2*o.odd.l*n(c=>c.m));
   if(o.mono.l&&sel.length>2&&new Set(pl.map(c=>c.suit)).size<=1)x('mono',[1.4,1.8][o.mono.l-1]);
   if(o.twin.l){const c={};pl.forEach(q=>c[q.r]=(c[q.r]||0)+1);if(Math.max(0,...Object.values(c))+sel.length-pl.length>2)x('twin',[1.4,1.8][o.twin.l-1])}}
  return _t(sel,C,M,S)}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.v71&&!G.final){const l=pn68(G.deck).few.l;if(l){G.casts+=l;render()}}return r}}
const TS68={glass:T('팔면 배율 x1.6, 가끔 깨져요'),flock:T('같은 숫자 친구를 불러요'),rain:T('모든 모양으로 쳐요'),drum:T('어망에 들고 있으면 배율 x1.3')},ts68=m=>TS68[m]||TR79[m].d;
const sb68=k=>{const B=HB79[k];return B.suit?T`${sicon(B.suit,10)}가 몰려와요. 값 +20`:k==='cMill'?T`${'1~5'}가 몰려와요. 값 +20`:k==='cHoney'?T`${'J·Q·K'}가 몰려와요. 값 +20`:k==='cGold'?T('황금 물고기 1마리. 낚을 때마다 코인 +1'):B.a};
const sn68=k=>PN68[k].n.replace(/ (낚시터|Pond)$/,'');
const pch68=(k,o)=>`<span class="pn68${o.l?' on':''}" style="--c:${PN68[k].c};--p:${Math.round(o.p*100)}%"><b>${o.l?sn68(k)+(o.l>1?' II':''):sn68(k)}</b><i>${k==='few'?`${o.v} → ${o.g}`:`${o.v}/${o.g}`}</i></span>`;
function pnWin68(back){const o=pn68(G.deck);modal(`<div class="fh62"><span class="r1">${ricon('compass',38)}</span><div><h2>${T('낚시터 이름')}</h2><p>${T('낚시터 공사로 물고기를 한쪽으로 몰면 이름이 생기고 힘이 붙어요. 이름은 여러 개 가질 수 있어요.')}</p></div></div><div class="pw68">${Object.keys(PN68).map(k=>{const P=PN68[k],x=o[k],l=x.l;return `<div class="${l?'on':''}" style="--c:${P.c};--p:${Math.round(x.p*100)}%"><b>${P.n}${l>1?' II':''}</b><em><i></i><u>${P.a} ${k==='few'?T`${x.v}마리 → ${x.g}마리 이하`:T`${x.v}/${x.g}마리`}</u></em><p>${l?P.e(l-1):P.e(0)}</p><small>${l===2?T('다 키웠어요'):l?T('다음')+': '+P.e(1):''}</small></div>`}).join('')}</div><div class="row"><span class="note">${T`지금 낚시터 ${G.deck.length}마리`}</span><button class="go" id="pwX">${T('닫기')}</button></div>`);$('panel').classList.add('p62','pn68w');$('pwX').onclick=back}
/* a small pond never runs dry: once every fish has shown up, the ones not in the net or the water come round again */
function refill68(){if(!G||!G.v71||!G.pile||G.pile.length)return;const u=new Set((G.net||[]).concat(G.shc||[]).map(c=>c&&c.did));G.pile=shufD(G.deck.map(d=>d.id).filter(i=>!u.has(i)))}
{const _g=genShadows40;genShadows40=function(){refill68();return _g.apply(this,arguments)}}
/* ---- the change itself, shown card by card ---- */
function done68(o,ch,p0,back){const nm=o.k==='x'?BD84[o.b].n:WK68[o.k].n,p1=pn68(G.deck),got=Object.keys(PN68).filter(k=>p1[k].l>p0[k].l),lost=Object.keys(PN68).filter(k=>p1[k].l<p0[k].l),L=ch.slice(0,12),card=d=>d?cardHTML(dcard(d)):'';
  modal(`<h2>${nm}</h2><p class="note">${T`낚시터 물고기 ${ch.length}마리가 바뀌었어요`}${ch.length>12?' · '+T`그중 12마리`:''}</p><div class="dn68">${L.map(([a,b],i)=>`<span class="${a?b?'sw':'go6':'in'}" style="--i:${i}">${a?`<u class="o">${card(a)}</u>`:''}${b?`<u class="n">${card(b)}</u>`:''}</span>`).join('')}</div>${got.map(k=>`<div class="gt68" style="--c:${PN68[k].c}"><b>${T`${PN68[k].n+(p1[k].l>1?' II':'')}이(가) 됐어요!`}</b><span>${PN68[k].e(p1[k].l-1)}</span></div>`).join('')}${lost.map(k=>`<p class="note">${T`${PN68[k].n} 이름이 약해졌어요`}</p>`).join('')}<div class="row"><button class="go" id="dn68">${T('좋아!')}</button></div>`);$('panel').classList.add('p68');
  L.forEach((_,i)=>setTimeout(()=>{if($('dn68')){tone(420+i*45,.06,'triangle',.07)}},260+i*90));if(got.length)setTimeout(()=>{if($('dn68')){sfx.lvl&&sfx.lvl();sfx.star&&sfx.star(3);shake()}},420+L.length*90);$('dn68').onclick=back}
function buyW68(i){const S=G.shop,o=S.w[i],p=o&&wp68(o);if(!o||G.coins<p)return;const D0=G.deck.map(d=>Object.assign({},d)),p0=pn68(G.deck);G.coins-=p;S.w[i]=null;sfx.buy();
  if(o.k==='x'){BD84[o.b].f(o.x);const m0=new Map(D0.map(d=>[d.id,d])),ids=new Set(G.deck.map(d=>d.id)),ch=[];G.deck.forEach(d=>{const a=m0.get(d.id);if(!a)ch.push([null,d]);else if(a.n!==d.n||a.m!==d.m||a.fat!==d.fat)ch.push([a,d])});D0.forEach(d=>{if(!ids.has(d.id))ch.push([d,null])});G.pile=null;base68.c=0;if(!ch.length)return shop40(BD84[o.b].n+': '+BD84[o.b].g(o.x));return done68(o,ch,p0,()=>shop40())}
  const r=res68(o);G.deck=r.deck;G.deck.forEach(d=>delete d.nw);G.pile=null;base68.c=0;G.wl=Object.assign({},G.wl,{[o.k]:lv68(o.k)+1});done68(o,r.ch,p0,()=>shop40())}
/* ---- baits: bought ones go on the hook by themselves next morning (two of them mix) and last six casts ---- */
const BN68=6;
{const _c=consUI;itemsUI=consUI=function(){_c.apply(this,arguments);const h=G&&G.hb,e=$('items'),b=e&&e.querySelector('.hk79 b');if(b&&h)b.innerHTML=`<s>${h.n}</s>`;
  if(G&&G.nb&&G.nb.length&&phase==='idle'&&!modalOn()&&!G.shop&&!consUI.w){consUI.w=1;setTimeout(()=>{consUI.w=0;if(!G||!G.nb||!G.nb.length||phase!=='idle'||modalOn()||G.shop)return;const k=G.nb.shift();G.cons.unshift(k);useCons(0);if(G.cons[0]===k){G.cons.shift();G.hb=G.hb||{k,n:BN68}}saveRun()},700)}}}
function buyB68(i){const S=G.shop,k=S.c[i],p=cPrice(k);if(!k||G.coins<p)return 1;if(!HB79[k]||(G.nb||[]).length>=2)return 0;const b=$('panel').querySelector(`.old64 [data-bc="${i}"]`),c0=G.coins,fp=gpos(b.closest('.sh4').firstElementChild||b);G.coins-=p;G.nb=(G.nb||[]).concat(k);S.c[i]=null;sfx.buy();shop40(T`${CONS[k].n}을(를) 내일 낚싯바늘에 걸어 둘게요!`,{c0,fp,h:cicon(k,36),to:'c'});return 1}
function pb68(k){const B=HB79[k],f=!B?null:B.suit?q=>q.suit===B.suit:k==='cMill'?q=>q.r<=5:k==='cHoney'?q=>q.r>10:null;if(!f)return null;const D=G.deck.filter(qr68),A=D.filter(d=>f(qr68(d)));if(!A.length)return null;const t=[];while(t.length<D.length-A.length)A.forEach(d=>t.push(Object.assign({},d,{id:d.id+'x'+t.length})));const b=base68();return b?Math.round(100*(powD68(D.concat(t).map(d=>f(qr68(d))?Object.assign({},d,{fat:(d.fat||0)+20}):d))/b-1)):null}
/* ---- the shop ---- */
const pc68=v=>v==null||!isFinite(v)?'':v>0?`<i class="tg64 pc68" style="background:#2f8a46">▲${Math.min(999,v)}%</i>`:v<0?`<i class="tg64 pc68" style="background:#a5452c">▼${-v}%</i>`:'';
{const _i=items64;items64=function(){const L=_i.apply(this,arguments).filter(x=>x.t!=='p'),S=G.shop;if(!S.w)S.w=rollW68();L.forEach(x=>{if(x.t==='c'&&x.lv){const m=/\(([^)]*)\)/.exec(x.d);if(m)x.d=m[1]}if(x.t==='f')x.d=T('내 장비에 각인 하나를 새겨요')});const f=L.findIndex(x=>x.t==='f'),p0=pn68(G.deck);
  const W=S.w.map((o,i)=>{if(!o)return {t:'w',i,no:1};const X=o.k==='x',K=X?BD84[o.b]:WK68[o.k],r=X?null:res68(o),p1=r&&pn68(r.deck),got=r&&Object.keys(PN68).find(k=>p1[k].l>p0[k].l);if(o.v==null&&!X)o.v=pct68(o);const p=wp68(o);
    return {t:'w',i,w:1,n:K.n,ic:s=>pk79(X?o.b:K.i,s),d:X?o.b==='bglass'?`${T('아무 8마리가 유리가 돼요')}<em>${T('배율 x1.6, 가끔 깨져요')}</em>`:`${K.g(o.x)}<em>${K.b}</em>`:K.d(o,n68(o.k)),p,pct:pc68(o.v),got,x:X,b:{disabled:G.coins<p,click:()=>buyW68(i)}}});
  L.forEach(x=>{if(x.t==='c'&&!x.no&&!x.lv){const k=S.c[x.i];if(HB79[k]){x.d=`<em class="l">${T`던질 때 ${BN68+U4('bcast')}번`}</em>`+sb68(k);x.pct=pc68(pb68(k));if((G.nb||[]).length<2){x.full=false;const b=x.b;x.b={disabled:G.coins<x.p,click:()=>buyB68(x.i)}}}}});
  return W.concat(L.filter(x=>x.t!=='j'&&x.t!=='f'),L.filter(x=>x.t==='j'),f>=0?[L[L.findIndex(x=>x.t==='f')]]:[])}}
tile64=function(x,n){if(x.no)return `<div class="tl64 no">${x.t==='w'?T('공사 끝!'):T('팔렸어요')}</div>`;
  const act=x.t==='j'?(x.o?T('바꾸기'):T('끼기')):x.t==='c'?(x.full?T('자리 없음'):x.lv?T('배우기'):T('사기')):x.t==='w'?T('공사하기'):x.off||(LANG==='en'?'Mark':T('새기기')),off=x.off||x.full,sty=x.t==='j'?'':'z68',now=x.o?`<span class="nw68" data-tip="${qa(T('지금 낀 장비')+': '+JOK[x.o.k].n)}|${qa(JOK[x.o.k].d)}|${qa(T`바꾸면 코인 +${jSv(x.o)}`)}|"><small>${T('지금')}</small>${jicon(x.o.k,18)}</span>`:'';
  return `<div class="tl64 ${x.t} ${sty} r${x.r||0}${x.x?' xx':''}${x.got?' hg':''}"${x.t==='j'?` data-gk="${x.k}"`:''}>${x.t==='j'?x.set||'<i class="tg64 a64 e64"></i>':''}<span class="tp64" data-s64="${n}">${now}${x.ic(28)}</span>${x.pct||''}${x.duo||''}${x.got?`<i class="tg64 gt6">${T`${PN68[x.got].n} 완성!`}</i>`:''}<b>${x.n}</b><p data-tip="${qa(x.n)}|${qa(x.d)}||">${x.lv&&x.t==='c'?`<em class="l">${x.lv}</em>`:''}${x.d}</p><button class="b68" data-b64="${n}" ${x.b.disabled||off?'disabled':''}><span>${act}</span>${off?'':coin64(x.p)}</button>${x.fd?`<button class="b68 f68" data-f64="${n}" ${x.fd.disabled?'disabled':''}><span>${T('먹이기')}</span>${coin64(x.fp)}</button>`:''}</div>`};
tidy64=function(fx){const P=$('panel'),S=G.shop,g8=P.querySelector('.gear8');if(!g8)return;
  const O=document.createElement('div');O.className='old64';[...P.children].filter(e=>!e.classList.contains('setup7')).forEach(e=>O.append(e));P.prepend(O);const sets=g8.nextElementSibling;
  const L=items64(),J=L.map((x,n)=>[x,n]),of=t=>J.filter(a=>a[0].t===t),row=t=>of(t).map(a=>tile64(...a)).join(''),nj=of('j').length,nc=of('c').length,nw=of('w').length,nb=G.nb||[],po=pn68(G.deck);
  const cols=`repeat(${nw},minmax(0,1.3fr)) repeat(${nc+1},minmax(0,1fr))`,V=document.createElement('div');V.className='vw64';
  const near=Object.keys(PN68).sort((a,b)=>po[b].l-po[a].l||po[b].p-po[a].p).slice(0,3);
  V.innerHTML=`<h3 style="--g:#c0561f"><b>${T('장비')}</b><small>${P.querySelector('.old64 .dl78')?T('▲▼ 한 번 팔 때 점수가 달라지는 정도'):''}</small><button class="ghost" data-o64="su78">${T('내 세팅')}</button><button class="ghost" id="rr64" ${$('rr').disabled?'disabled':''}>${T('새로고침')} ${coin64(S.rr)}</button></h3>
   <div class="g64 gj68" style="--n:${nj}">${row('j')}</div>
   <div class="h64" style="grid-template-columns:${cols}"><h3 style="--g:#7a4fb0;grid-column:span ${nw}"><b>${T('낚시터 공사')}</b><small>${T('물고기를 한꺼번에 바꿔요')}</small></h3><h3 style="--g:#3a8f5a;grid-column:span ${nc}"><b>${LANG==='en'?'Baits':T('미끼 · 지도')}</b><small class="nb68" data-tip="${qa(T('내일 걸 미끼'))}|${qa(T('산 미끼는 다음 장날에 저절로 걸려요. 2개를 사면 섞여요.'))}||">${LANG==='en'?'Next':T('내일')} ${[0,1].map(i=>nb[i]?cicon(nb[i],13):'<u></u>').join('')}</small></h3><h3 style="--g:#2f6fb0"><b>${LANG==='en'?'Smith':T('대장간')}</b></h3></div>
   <div class="g64 gw68" style="grid-template-columns:${cols}">${row('w')}${row('c')}${row('f')}</div>
   <h3 class="ph68" style="--g:#8a6a50"><b>${T('내 낚시터')}</b><div class="nr68">${near.map(k=>pch68(k,po[k])).join('')}</div><button class="ghost" data-o64="shDk">${T`${G.deck.length}마리`} ${T('보기')}</button><button class="ghost" data-o64="shFr" ${S.fr?'disabled':''}>${T('무료 방생')}</button></h3>
   <div class="m64"></div>`;
  O.after(V);const m=V.querySelector('.m64');if(sets)m.prepend(sets);m.prepend(g8);
  MAP64.clear();V.querySelectorAll('[data-s64]').forEach(b=>{const x=L[+b.dataset.s64];if(x.c)MAP64.set(x.c,b)});
  V.querySelectorAll('[data-b64]').forEach(b=>b.onclick=()=>L[+b.dataset.b64].b.click());V.querySelectorAll('[data-f64]').forEach(b=>b.onclick=()=>L[+b.dataset.f64].fd.onclick({stopPropagation(){}}));
  V.querySelectorAll('[data-o64]').forEach(b=>b.onclick=()=>{const o=$(b.dataset.o64);o&&o.onclick&&o.onclick({stopPropagation(){}})});$('rr64').onclick=()=>$('rr').click();V.querySelector('.nr68').onclick=()=>pnWin68(()=>shop40());
  if(fx&&fx.rr)V.querySelectorAll('.tl64').forEach((e,i)=>{e.classList.add('rin2');e.style.animationDelay=i*40+'ms'});P.classList.add('v64');
  V.querySelectorAll('.tl64 b').forEach(b=>{let s=10;while(s>8.5&&b.scrollWidth>b.clientWidth)b.style.fontSize=(s-=.5)+'px';if(b.scrollWidth>b.clientWidth)b.classList.add('w2')});
  V.querySelectorAll('.tl64 p').forEach(p=>{let s=9.5;while(s>(LANG==='en'?6.5:7.5)&&p.scrollHeight>p.clientHeight+1)p.style.cssText=`font-size:${s-=.5}px!important;line-height:${Math.round(s+1.5)}px!important`})};
{const st=document.createElement('style');st.textContent=`
#game #panel .vw64{gap:2px}#game #panel .g64 .tl64,#game #panel .g64:has(.tl64.j) .tl64{height:130px}#game #panel .gw68 .tl64{height:102px!important}#game #panel .tl64{padding:0 3px 3px!important;gap:1px;transition:none;cursor:default}
#game #panel .tl64 .a64{margin:0 -3px;width:calc(100% + 6px)}#game .tl64 .tp64{height:28px}#game #panel .tl64>b{height:12px;white-space:nowrap;font:400 10px/12px 'Galmuri11',sans-serif;flex:none;overflow:visible}#game #panel .tl64>b.w2{white-space:normal;height:20px;line-height:10px;font-size:9px}
#game #panel .tl64 p{flex:1;min-height:0;width:100%;margin:0!important;overflow:hidden;font:9.5px/11px 'Galmuri9',sans-serif!important;color:#6a4a34!important;text-align:center!important;word-break:keep-all;text-wrap:balance}#game .tl64 p em{display:block;font-style:normal;color:#b03a20}#game .tl64 p em.l{color:#2f7a42}#game .tl64 p i{vertical-align:-1px}
#game #panel .b68{flex:none;display:flex;align-items:center;justify-content:center;gap:3px;width:100%!important;height:15px!important;min-height:0!important;margin:0!important;padding:0 2px!important;font:10px/12px 'Galmuri11',sans-serif!important;background:#ffd05a!important;color:#4a2c1a!important;border:1px solid #7a3a1c!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important;white-space:nowrap}#game #panel .b68:hover{background:#ffe08a!important}#game #panel .f68{background:#bfe3a4!important}#game #panel .f68:hover{background:#d4f0be!important}#game #panel .b68:disabled{opacity:.45}#game .b68 .cn64{font-size:10px;gap:2px}#game #panel .z68 .b68{font-size:9.5px!important;padding:0!important;letter-spacing:-.2px}#game .z68 .cn64 .coin{width:9px;height:9px}#game #panel .m64>:not(.gear8){flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:2px!important;align-content:center;margin:0!important;max-height:32px;overflow:hidden}
#game .tl64 .pc68,#game .tl64.j>i.tg64:not(.a64):not(.u64):not(.gt6){position:absolute;right:0;top:14px}#game .tl64.z68 .pc68{top:0}#game .tl64 .u64{right:0;top:27px}#game .tl64 .gt6{position:absolute;left:0;right:0;top:0;background:#c03a80;letter-spacing:-.2px}#game #panel .tl64.hg .tp64{margin-top:12px;height:20px}#game .tl64.hg .tp64>*{zoom:.72}#game .tl64.hg .pc68{top:12px!important}
#game .nw68{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;opacity:.8}#game .nw68 small{font:8px/9px 'Galmuri9',sans-serif;color:#8a6a50}#game #panel .tl64.xx{background:#efe6f4!important;border-color:#6a4a80!important}
.nb68{display:flex;align-items:center;gap:2px}.nb68 u{width:11px;height:11px;border:1px dashed #b08a5c;box-sizing:border-box}
#game .nr68{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;cursor:pointer;min-width:0}#game .pn68{position:relative;display:flex;justify-content:space-between;align-items:center;gap:2px;height:12px;padding:0 4px;background:#e4d2ae;overflow:hidden;color:#4a2c1a}#game .pn68::before{content:'';position:absolute;inset:0;width:var(--p);background:var(--c);opacity:.35}#game .pn68>*{position:relative;font:9px/12px 'Galmuri9',sans-serif!important;color:inherit!important;font-style:normal;white-space:nowrap}#game .pn68.on{background:var(--c);color:#fff}
#game #panel .m64>button{flex:none;width:auto!important;min-height:0!important;height:16px!important;margin:0 0 0 auto!important;padding:0 6px!important;font:9px/11px 'Galmuri9',sans-serif!important;background:#fff6df!important;color:#4a2c1a!important;border:1px solid #7a4a2a!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important}
#game .pw68{display:grid;grid-template-columns:1fr 1fr;gap:4px}#game .pw68>div{background:#fffaf0;border:2px solid #c9ae84;padding:2px 6px;display:grid;grid-template-columns:1fr 1.1fr;gap:0 6px;align-items:center;opacity:.92}#game .pw68>div.on{border-color:var(--c);background:#fff3c4;opacity:1}#game .pw68 b{font:400 11px/15px 'Galmuri11',sans-serif;color:var(--c);white-space:nowrap}#game .pw68 em{position:relative;height:13px;background:#e4d2ae;font-style:normal}#game .pw68 em i{position:absolute;inset:0;width:var(--p);background:var(--c);opacity:.4}#game .pw68 em u{position:relative;display:block;text-align:center;text-decoration:none;font:9px/13px 'Galmuri9',sans-serif;color:#3a2010;white-space:nowrap}#game #panel .pw68 p{grid-column:1/-1;margin:0!important;font:10px/13px 'Galmuri9',sans-serif!important;color:#4a2c1a!important;text-align:left}#game .pw68 small{grid-column:1/-1;font:9px/11px 'Galmuri9',sans-serif;color:#9a7a5a;min-height:11px}
#game #panel.p68{text-align:center}#game #panel.p68 .row{justify-content:center}#game .dn68{display:grid;grid-template-columns:repeat(6,46px);gap:6px 10px;justify-content:center;margin:6px auto;zoom:1.2}#game .dn68>span{position:relative;height:62px}#game .dn68 u{position:absolute;inset:0;text-decoration:none;display:block}#game .dn68 .sw .o{animation:fo68 .2s calc(.25s + var(--i)*.09s) ease-in both}#game .dn68 .sw .n{animation:fi68 .25s calc(.45s + var(--i)*.09s) ease-out both}#game .dn68 .in .n{animation:in68 .35s calc(.25s + var(--i)*.09s) cubic-bezier(.3,1.5,.6,1) both}#game .dn68 .go6 .o{animation:ou68 .5s calc(.35s + var(--i)*.09s) ease-in both}@keyframes fo68{to{transform:scaleX(0)}}@keyframes fi68{from{transform:scaleX(0);filter:brightness(2.2)}}@keyframes in68{from{transform:translateY(-30px) scale(.5);opacity:0}}@keyframes ou68{to{transform:translateY(24px);opacity:.12}}
#game .gt68{display:flex;flex-direction:column;align-items:center;background:var(--c);color:#fff;padding:3px 8px;margin:4px auto;max-width:360px;animation:in68 .4s 1s both}#game .gt68 b{font:400 14px/18px 'Galmuri11B',sans-serif}#game .gt68 span{font:10px/13px 'Galmuri9',sans-serif}#game .hk79 b s{text-decoration:none}`;document.head.appendChild(st)}

/* V769: big numbers read at a glance (130만), and a big sale gets its own show: value and mult crash together, the score climbs past 1만, 10만, 100만… */
{const _n=n57,U=LANG==='en'?[[1e15,'Q'],[1e12,'T']]:[[1e16,'경'],[1e12,'조']];n57=function(v){v=Math.round(v);for(const [d,u] of U)if(v>=d){const x=v/d;return (x>=100?Math.round(x).toLocaleString('en-US'):+x.toFixed(1))+u}return _n(v)}}
function m69(v){return v>=1000?n57(v):v>=100?String(Math.round(v)):String(+(+v).toFixed(2))}
const MS69=LANG==='en'?[[1e4,'10K!'],[1e5,'100K!!'],[1e6,'1 MILLION!!!'],[1e7,'10 MILLION!!!'],[1e8,'100 MILLION!!!!'],[1e9,'1 BILLION!!!!!'],[1e10,'10 BILLION!!!!!'],[1e11,'100 BILLION!!!!!'],[1e12,'1 TRILLION!!!!!!']]:[[1e4,'1만!'],[1e5,'10만!!'],[1e6,'100만!!!'],[1e7,'1000만!!!!'],[1e8,'1억!!!!!'],[1e9,'10억!!!!!'],[1e10,'100억!!!!!'],[1e11,'1000억!!!!!'],[1e12,'1조!!!!!!']];
const line69=R=>`<span class="l69"><i>${n57(R.chips)}</i> × <u>${m69(R.mult)}</u> =</span> <b>${n57(R.total)}</b>`;
const rat69=(t,g)=>{const r=t/Math.max(1,g);return r>=10?Math.floor(r):+(Math.floor(r*10)/10).toFixed(1)};
function boom69(e,R,tg,rest){const big=R.total>=1e4||R.total>=tg,old=$('bm69');if(old)old.remove();if(!big){e.innerHTML=line69(R);e.classList.add('big');return rest()}
  const best=META.bs||0,rec0=R.total>best;if(rec0){META.bs=R.total;saveMeta()}const L=MS69.filter(m=>m[0]<=R.total),tier=Math.min(6,L.length),fast=R.total<best*.2?.6:1,q=rat69(R.total,tg);
  const B=document.createElement('div');B.id='bm69';B.className='t'+tier;B.innerHTML=`<div class="ry69"></div><div class="cr69"><span class="a"><small>${T('값')}</small>${n57(R.chips)}</span><span class="b"><small>${T('배율')}</small>${m69(R.mult)}</span></div><div class="no69">0</div><div class="ms69"></div><div class="en69"></div>`;$('game').append(B);
  const N=B.querySelector('.no69'),M=B.querySelector('.ms69'),E=B.querySelector('.en69');let fin=false,gone=false,i=0;const alive=()=>B.isConnected&&$('sTot');
  const bye=()=>{if(gone)return;gone=true;B.classList.add('out');setTimeout(()=>B.remove(),220);const s=$('sTot');if(s){s.innerHTML=line69(R);s.classList.add('big');rest()}};
  const hit=(m,k)=>{M.innerHTML=`<b style="--k:${Math.min(1.5,.8+k*.14)}">${m[1]}</b>`;B.dataset.k=k;shake();rec(k>1?'boom':'stamp',k>1?.35+.1*Math.min(4,k):.5,.9+k*.07);tone(440*1.19**k,.12,'square',.07);if(k>1)flash(['#fff','#fff','#ffd23f','#ff9a3a','#ff6ab0','#b07aff'][Math.min(5,k)])};
  const end=()=>{if(fin)return;fin=true;B.classList.add('done');N.textContent=n57(R.total);M.innerHTML='';
    E.innerHTML=(q>=1.5?`<b class="x${q>=100?3:q>=10?2:1}">${T`목표의 ${n57(q)}배`}${'!'.repeat(q>=100?3:q>=10?2:1)}</b>`:'')+(rec0&&best?`<i>${T('내 최고 기록!')}</i>`:'')+(tier?`<small>${R.total.toLocaleString('en-US')}</small>`:'');
    if(tier>1){B.insertAdjacentHTML('beforeend',cfs(16+tier*12)+Array.from({length:tier*7},()=>`<i class="coin cn69" style="left:${Math.random()*100}%;animation-delay:${(Math.random()*.7).toFixed(2)}s;animation-duration:${(.9+Math.random()*.7).toFixed(2)}s"></i>`).join(''));rec('boom',.9);rec('cheer',.5)}else sfx.fan();shake();flash('#fff2b0');
    const v=R.total>=1e8?'m8':R.total>=1e7?'m7':R.total>=1e6?'m6':R.total>=1e5?'m5':null;if(v)vox(v,3);setTimeout(()=>{if(!gone&&B.isConnected)bye()},(tier>2?2100:1500)*fast)};
  B.addEventListener('pointerdown',ev=>{ev.stopPropagation();fin?bye():end()});
  setTimeout(()=>{if(!alive())return B.remove();if(fin)return;B.classList.add('go69');shake();rec('stamp',.6);const D=(550+L.length*430)*fast,t0=performance.now(),lo=Math.log(Math.max(10,Math.min(R.total*.2,900))),hi=Math.log(Math.max(11,R.total));if(L.length>1)rec('riser',.5,Math.max(.8,3600/Math.max(1400,D)));
    (function tick(){if(fin)return;if(!alive()){B.remove();return}const k=Math.min(1,(performance.now()-t0)/D),v=Math.exp(lo+(hi-lo)*k);N.textContent=Math.round(k<1?v:R.total).toLocaleString('en-US');while(i<L.length&&v>=L[i][0]*.999)hit(L[i],i++);if(k<1)requestAnimationFrame(tick);else setTimeout(end,240*fast)})()},620*fast)}
/* a day won by far: word spreads, the next goals rise, and it pays */
const hy69=()=>{const r=G.score/Math.max(1,target());if(G.final||r<5||!G.v71)return null;return {f:Math.floor(r),c:Math.min(12,2+Math.round(2*Math.log10(r)))}};
function hyC69(){const h=hy69();G.hyN=h?h.f:0;G.hyC=h?h.c:0;return G.hyC}
const hyR69=()=>G.hyC?`<div class="hy69"><span>${T('소문이 퍼졌어요!')} <b>${T`목표의 ${n57(G.hyN)}배`}</b></span><span>+${G.hyC}</span></div>`:'';
{const _s=shop40;shop40=function(){if(G){G.hyN=0;G.hy=1}return _s.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`
#bm69{position:absolute;inset:0;z-index:140;overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 48%,#3a1a3cf0,#0c0716fa 75%);color:#fff;text-align:center;animation:bi69 .18s}#bm69.out{opacity:0;transition:opacity .2s}@keyframes bi69{from{opacity:0}}
#bm69 .ry69{position:absolute;left:50%;top:48%;width:900px;height:900px;margin:-450px;background:repeating-conic-gradient(var(--rc,#ffffff14) 0 9deg,transparent 9deg 24deg);opacity:0;transition:opacity .3s;animation:ry69 14s linear infinite;-webkit-mask:radial-gradient(circle,#000 20%,transparent 65%);mask:radial-gradient(circle,#000 20%,transparent 65%)}@keyframes ry69{to{transform:rotate(360deg)}}#bm69.go69 .ry69{opacity:1}
#bm69[data-k="1"]{--rc:#ffd23f2e}#bm69[data-k="2"]{--rc:#ffd23f55}#bm69[data-k="3"]{--rc:#ff9a3a66}#bm69[data-k="4"]{--rc:#ff5aa866}#bm69:is([data-k="5"],[data-k="6"],[data-k="7"],[data-k="8"]){--rc:#a06aff77}
#bm69 .cr69{position:absolute;left:0;right:0;top:92px;display:flex;justify-content:center;gap:14px}#bm69 .cr69 span{min-width:104px;padding:3px 12px 5px;box-sizing:border-box;border:3px solid #1c0c1c;font:400 26px/30px 'Galmuri11B',sans-serif}#bm69 .cr69 small{display:block;font:10px/12px 'Galmuri9',sans-serif;opacity:.85}#bm69 .cr69 .a{background:#3f7fd0;animation:ca69 .6s cubic-bezier(.6,-.3,.8,.6) both}#bm69 .cr69 .b{background:#c84a36;animation:cb69 .6s cubic-bezier(.6,-.3,.8,.6) both}@keyframes ca69{from{transform:translateX(-260px)}80%{transform:translateX(-30px)}}@keyframes cb69{from{transform:translateX(260px)}80%{transform:translateX(30px)}}
#bm69 .no69{position:absolute;left:0;right:0;top:158px;font:400 54px/60px 'Galmuri11B',sans-serif;color:#fff;text-shadow:0 3px 0 #2a0f20,0 0 14px #000;opacity:0;white-space:nowrap}#bm69.go69 .no69{opacity:1}#bm69[data-k="1"] .no69{color:#fff0a8}#bm69[data-k="2"] .no69{color:#ffd23f}#bm69[data-k="3"] .no69{color:#ffa23a}#bm69[data-k="4"] .no69{color:#ff7ab8}#bm69:is([data-k="5"],[data-k="6"],[data-k="7"],[data-k="8"]) .no69{background:linear-gradient(90deg,#ff7a7a,#ffd23f,#8ff0a0,#7ad0ff,#d09aff,#ff7a7a) 0/200%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 3px 0 #2a0f20);animation:rb69 1.2s linear infinite}@keyframes rb69{to{background-position:200%}}
#bm69.done .no69{font-size:80px;line-height:84px;top:150px;animation:sl69 .32s cubic-bezier(.2,1.6,.5,1)}#bm69.done:is([data-k="5"],[data-k="6"],[data-k="7"],[data-k="8"]) .no69{animation:sl69 .32s cubic-bezier(.2,1.6,.5,1),rb69 1.2s linear infinite}@keyframes sl69{from{transform:scale(2.4);opacity:.2}}
#bm69 .ms69{position:absolute;left:0;right:0;top:236px;height:50px}#bm69 .ms69 b{display:inline-block;font:400 calc(30px*var(--k))/44px 'Galmuri11B',sans-serif;color:#fff;text-shadow:2px 0 0 #c0361f,-2px 0 0 #c0361f,0 2px 0 #c0361f,0 -2px 0 #c0361f,0 4px 0 #2a0f20;animation:ms69 .42s cubic-bezier(.2,1.7,.4,1) both;white-space:nowrap}@keyframes ms69{from{transform:scale(3) rotate(-10deg);opacity:0}}
#bm69 .en69{position:absolute;left:0;right:0;top:238px;display:flex;flex-direction:column;align-items:center;gap:4px}#bm69 .en69 b{font:400 24px/30px 'Galmuri11B',sans-serif;color:#ffe36a;text-shadow:0 2px 0 #7a1f10,0 3px 0 #2a0f20;animation:ms69 .4s .15s cubic-bezier(.2,1.7,.4,1) both}#bm69 .en69 b.x2{font-size:32px;line-height:38px}#bm69 .en69 b.x3{font-size:40px;line-height:46px}#bm69 .en69 i{font:400 13px/18px 'Galmuri11B',sans-serif;font-style:normal;background:#e0402f;padding:1px 10px;animation:ms69 .35s .4s both}#bm69 .en69 small{font:12px/16px 'Galmuri11',sans-serif;color:#ffffffb0;order:-1}
#bm69 .cn69{position:absolute;top:-20px;width:14px;height:14px;animation:cn69 1.2s linear both}@keyframes cn69{to{transform:translateY(400px) rotate(360deg)}}#bm69 .cf7{z-index:0}#bm69>div{z-index:1}
#game .stot .l69{font-size:17px}#game .stot .l69 i{font-style:normal;color:#2f6fc0}#game .stot .l69 u{text-decoration:none;color:#c0392b}#game .stot b{font-weight:400;display:inline-block;animation:sl69 .3s}
#sM.h1 span{color:#ffe36a}#sM.h2 span{color:#fff;text-shadow:0 0 6px #ffd23f,0 -2px 8px #ff9a3a}#sM.h2{animation:hm69 .25s infinite alternate}@keyframes hm69{to{box-shadow:0 0 14px 3px #ff8a3a}}
#panel .gs54{width:112px!important;top:37px!important;left:6px!important}#panel .gs54 p{font-size:9.5px!important;line-height:12px!important;padding:3px 4px!important;margin-bottom:3px!important}#panel .gs54 .gb54{zoom:.62}#panel .gs54 .gl58{margin-top:2px;line-height:10px}#panel .gs54 em{width:112px!important}
#game .hy69 span:first-child{color:#c0392b}#game .hy69 b{font-weight:400;color:#c0561f}`;document.head.appendChild(st)}

/* hovering a piece in the sale window: what it does and how it has grown, not the score again */
function tip69(j){const J=JOK[j.k],E=EV62[fam62(j)],F=forms62(j),c=J.cur?J.cur(j):j.k==='jSeq'?T`지금 +${j.v||0}`:'',li=(n,d)=>`<i class="tl69"><b>${n}</b> ${d}</i>`,G0=F.map(f=>li(E[f][0],E[f][1])).concat(Object.entries(j.im||{}).map(([s,l])=>li(`${SETS[s].n} ${T('각인')} ${RN62[l]}`,imD62(s,l))),sc62(j).map(x=>li(x[2],x[3])),awt70(j).map(x=>li(x[0],x[1]))),n=nx62(j);
  return `${qa(J.n)}|${qa(J.d+(c?`<br><i class="tc69">${c}</i>`:''))}|${G0.length?qa(`<i class="th69">${T('지금까지 자란 힘')}</i>`+G0.join('')):''}|${j.fk?'':qa((stage62(j)<2?T`다음 진화까지 경험 ${Math.max(1,n-(j.x||0))}`:T`다음 각성까지 경험 ${Math.max(1,n-(j.x||0))}`))}`}
{const _c=cont63;cont63=function(C){const r=_c.apply(this,arguments),B=$('panel').querySelector('.srel.ct63');if(B&&C)[...B.children].forEach((e,i)=>{if(C[i])e.dataset.tip=tip69(C[i][2]).replace(/&quot;/g,'"').replace(/&#39;/g,"'")});return r}}
{const st=document.createElement('style');st.textContent=`#ftip:has(.tl69,.th69,.tc69){max-width:250px!important;width:max-content;background:#241610f7!important}#ftip i{font-style:normal}#ftip .th69{display:block;color:#8fe08a;margin-top:2px}#ftip .tl69{display:block;color:#fff}#ftip .tl69 b{display:inline!important;font:inherit!important;color:#ffd23f!important;padding:0!important}#ftip .tc69{color:#8fe3ff}`;document.head.appendChild(st)}
/* V770 waking: after the last evolution a piece keeps growing for good; feeding gets dearer each time in one trip */
const AW70=[['p',T('힘'),j=>T('언제 팔아도 배율 +10%'),()=>.1],['h',T('외길'),(j,h)=>T`${HANDS[h][0]}만 팔면 배율 +25%`,(c,a)=>c.k===a[1]?.25:0],['s',T('어울림'),j=>T`${SETS[fam62(j)]?SETS[fam62(j)].n:''} 갈래 장비 하나마다 배율 +4%`,(c,a,j)=>.04*G.jok.filter(x=>fam62(x)===fam62(j)).length]];
function pv70(j){if(stage62(j)<2)return 0;const n=(j.aw||[]).length;let v=TH62[1];for(let i=0;i<n;i++)v+=8+4*i;return v}
function need70(j){const s=stage62(j);if(s<2)return TH62[s];if(!j.aw){j.aw=[];j.x=TH62[1]}return pv70(j)+8+4*j.aw.length}
const top70=()=>{const L=Object.entries((G&&G.hc70)||{}).filter(a=>HANDS[a[0]]).sort((a,b)=>b[1]-a[1])[0];return L?L[0]:'p1'};
const awv70=(c,j)=>(j.aw||[]).reduce((s,a)=>{const o=AW70.find(o=>o[0]===a[0]);return s+(o?o[3](c,a,j):0)},0);
const awt70=j=>{const m={};(j.aw||[]).forEach(a=>{const q=a.join();m[q]=(m[q]||0)+1});return Object.entries(m).map(([q,n])=>{const a=q.split(','),o=AW70.find(o=>o[0]===a[0]);return [T`각성 ${o[1]}`+(n>1?' ×'+n:''),o[2](j,a[1]||'p1')]})};
{const _s=sell40;sell40=function(){const n=G&&G.sells,sel=G?G.sel.map(i=>G.net[i]).filter(Boolean):[],k=sel.length?evalHand(sel):'',r=_s.apply(this,arguments);if(k&&G&&G.sells<n){G.hc70=G.hc70||{};G.hc70[k]=(G.hc70[k]||0)+1}return r}}
{const _e=evo62;evo62=function(sel,k,C,M,S){[C,M]=_e(sel,k,C,M,S);if(sel.length){const c={sel,k},v=G.jok.reduce((s,j)=>s+awv70(c,j),0);if(v>0){const x=+(1+v).toFixed(2);M=+(M*x).toFixed(2);S.push({k:'r',n:T('각성')+' x'+x,C,M})}}return [C,M]}}
{const _p=evoPick62;evoPick62=function(j,back){if(stage62(j)<2)return _p(j,back);
  need70(j);const s=fam62(j),h=top70(),n=j.aw.length+1,w0=pow78(),F=forms62(j),i=F[F.length-1];
  modal(`<div class="ep62 aw70" style="--sc7:${SETS[s].c}"><div class="et62"><small>${JOK[j.k].n} · ${EV62[s][i][0]}</small><h2>${T`각성 ${n}단계! 힘을 하나 골라요`}</h2></div><div class="eg62"><i class="ry"></i>${jicon(j.k,64)}</div><div class="eo62">${AW70.map((o,z)=>{const a=o[0]==='h'?['h',h]:[o[0]],p=w0?Math.round(100*(pow78(G.jok.map(x=>x===j?Object.assign({},j,{aw:j.aw.concat([a])}):x))/w0-1)):0;return `<button data-aw="${z}"><b>${o[1]}</b><p>${o[2](j,h)}</p>${p>0?`<q>${T('지금')} ▲${Math.min(999,p)}%</q>`:''}</button>`}).join('')}</div><p class="an70">${T('각성은 끝없이 이어지고, 모든 장비의 각성이 더해져요')}</p></div>`);
  $('panel').classList.add('p62','pe62');rec('boon',.8);sfx.fan&&sfx.fan();
  $('panel').querySelectorAll('[data-aw]').forEach(b=>b.onclick=()=>{const P=$('panel');if(P.dataset.bz)return;P.dataset.bz=1;const o=AW70[+b.dataset.aw];j.aw.push(o[0]==='h'?['h',h]:[o[0]]);b.classList.add('pk');rec('evo',1);const g=P.querySelector('.eg62');g.classList.add('ch');P.querySelector('.eo62').classList.add('off');
   setTimeout(()=>{if(!g.isConnected)return;flash('#fff');shake();rec('bigstamp',.9);g.classList.remove('ch');g.innerHTML=`<i class="ry"></i><i class="bm62"></i>${jicon(j.k,72)}`;g.classList.add('dn');confetti(26,[SETS[s].c,'#ffe14d','#fff']);P.querySelector('h2').textContent=T`각성 ${n}단계 · ${o[1]}!`},700);
   setTimeout(()=>{delete P.dataset.bz;back()},1900)})}}
{const _t=jtip72;jtip72=j=>{const a=_t(j).split('|'),L=awt70(j);while(a.length<4)a.push('');if(L.length)a[3]=(a[3]?a[3]+'<br>':'')+qa(L.map(x=>`<b>${x[0]}</b> ${x[1]}`).join('<br>'));return a.join('|')}}
{const _j=jokView;jokView=function(i){const r=_j.apply(this,arguments),j=G.jok[i],g=$('panel').querySelector('.gv62'),L=j?awt70(j):[];if(g&&L.length){let f=g.querySelector('.gf');if(!f){g.insertAdjacentHTML('beforeend','<div class="gf"></div>');f=g.querySelector('.gf')}f.insertAdjacentHTML('beforeend',L.map(x=>`<div class="s"><span><b>${x[0]}</b><p>${x[1]}</p></span></div>`).join(''))}return r}}
{const st=document.createElement('style');st.textContent=`#game .aw70 .eo62{grid-template-columns:repeat(3,1fr);gap:10px;padding:6px 10px 0}#game .aw70 .eo62 button{min-height:84px!important}.an70{margin:8px 0 0!important;font:10px/14px 'Galmuri11',sans-serif!important;color:#ffe08a!important}
#game .fg62{margin:5px 0 6px;gap:5px 7px}#game .fc62{min-height:0!important;gap:1px;padding:4px 4px 3px!important}#game .fc62 .ic{height:29px}#game .fc62 .ic>:first-child{transform:scale(.86);transform-origin:50% 0}#game .p62 .fh62 h2{margin:0 0 1px!important}/*#jS70*/html[lang=en] #game .fc62 p{font-size:8px!important;line-height:10px!important}html[lang=en] #game .fc62 b{font-size:10px;line-height:12px}#game .p62 .row .note{flex:1;text-align:left}`;document.head.appendChild(st)}
/* V771 no spoken lines any more: everyone mumbles, one short sound per letter, the same in every language */
const WHO71={dadhome:[128,.82],duel:[128,.82],duel2:[128,.82],end:[128,.82],title:[310,1.22],intro:[310,1.22]},GP71=[[250,1.1],[170,.9],[215,1.02],[285,1.18],[145,.85],[235,1.08],[190,.95],[265,1.15]];
const who71=k=>{if(WHO71[k])return WHO71[k];let m=k.match(/^g(?:ok)?(\d)/);if(m)return GP71[+m[1]];if(/^(shop|buy|poor|bye)/.test(k))return [172,.92];if(k[0]==='q'||k==='eotter'||k==='eshady'){let h=0;for(const c of k)h=h*31+c.charCodeAt(0)>>>0;return GP71[h%8]}return [310,1.22]};
const len71=k=>/^(cast|bite|good|boon|extra|chest|fin|perf|sell|lost|buy|shop2|m5)/.test(k)?4:/^(big|last|win|fail|lord|evolve|start|title|poor|bye|shop|gok|depart|g\d)/.test(k)?8:/^(duel|map|intro|end)/.test(k)?17:12;
const VW71=[[760,1250,2600],[480,1950,2600],[300,2300,3000],[500,900,2500],[330,800,2400],[620,1700,2500]];
function babble71(k){const sr=AC.sampleRate,[f0,fm]=who71(k),N=len71(k);let sd=7;for(const c of k)sd=sd*33+c.charCodeAt(0)>>>0;const R=()=>{sd=sd*1664525+1013904223>>>0;return sd/4294967296};
  const sy=[];let t=.01;for(let i=0;i<N;i++){const d=.062+R()*.03;sy.push([t,d,R()*6|0,1+(R()-.5)*.22+.1*Math.sin(i*.9)-(i/N)*.08+(i===N-1&&N>4?.12:0),R()]);t+=d+.012+(i%5===4&&i<N-2?.07:0)}
  const L=Math.ceil((t+.05)*sr),buf=AC.createBuffer(1,L,sr),o=buf.getChannelData(0);
  for(const [t0,d,v,p,c] of sy){const a=t0*sr|0,n=d*sr|0,F=VW71[v].map(f=>f*fm);let ph=0;const st=F.map((f,i)=>{const bw=[90,130,190][i],r=Math.exp(-Math.PI*bw/sr);return {a1:2*r*Math.cos(2*Math.PI*f/sr),a2:-r*r,g:(1-r)*[1,1.3,.8][i]*2.2,y1:0,y2:0}});
    for(let i=0;i<n&&a+i<L;i++){const u=i/n,fq=f0*p*(1+.06*Math.sin(u*3.1));ph+=fq/sr;if(ph>1)ph-=1;const src=(1-2*ph)*.6+(c>.55&&u<.16?(Math.random()*2-1)*.22:0);let y=0;for(const s of st){const z=s.g*src*6+s.a1*s.y1+s.a2*s.y2;s.y2=s.y1;s.y1=z;y+=z}
      const e=Math.min(1,u/.12)*Math.min(1,(1-u)/.3);o[a+i]+=y*e}}
  let m=0;for(const x of o)m=Math.max(m,Math.abs(x));if(m)for(let i=0;i<L;i++)o[i]*=.42/m;return buf}
{const _a=abuf;abuf=function(pk,k){if(pk==='sfx')return _a(pk,k);const id='b_'+k;return ABUF[id]=ABUF[id]||Promise.resolve(babble71(k))}}
vload=function(){if(VLOAD||!AC)return;VLOAD=1;afile('sfx');SFXN.forEach(n=>abuf('sfx',n))};
{const _v=vox;vox=function(n,pr=1,ch=1){return _v(n,pr,pr<2?ch*.5:ch)}}
/* V772 one voyage: creek, then lake or river, then marsh or harbor, then the sea and dad. the chart opens after each lord */
const NX72={0:[1,2],1:[3,4],2:[5]},GA72=[['lunch','gift','order','pair','sack','teach'],['snack','swap','dig','rod','hilo','lunch'],['order','dice','spice','box','rod','gear','teach'],['face','bet','hunt','spice','hilo','swap'],['gear','loan','upg','sack','box','pair'],null],
 GE72=[['shell','fry','weed'],['turtle','comet','bottle'],['otter','eel','bottle'],['weed','eel','comet'],['shell','otter','bottle'],null];
spotK=()=>0;
/* what a beaten lord leaves for the rest of the trip */
const KP72=[
 {n:T('수염왕의 수염'),d:T('팔 때마다 배율 +4'),f:()=>['m',4]},
 {n:T('서리 비늘'),d:T('장날마다 캐스팅 +2')},
 {n:T('철갑 조각'),d:T('팔 때마다 값 +60'),f:()=>['c',60]},
 {n:T('도깨비 등불'),d:T('특성 물고기를 팔 때마다 1마리에 배율 +4'),f:c=>['m',4*c.sel.filter(x=>x.tr||x.m).length]},
 {n:T('아귀의 초롱'),d:T('장날마다 코인 +5')},
 {n:T('고래의 노래'),d:T('팔 때마다 배율 x1.5'),f:()=>['x',1.5]}];
const SPD72=[T('작은 물고기가 많은 고요한 물이에요'),T('물속 카드가 1장 더 뜨고, 2장은 숫자까지 보여요'),T('판매 +1번, 캐스팅 -2. 낚을 때마다 맨 왼쪽 카드가 떠내려가요'),T('J·Q·K 3마리가 새로 들어와요. 도깨비불 카드는 오늘만 특성을 가져요'),T('가게에 장비가 1개 더 나와요. 날마다 인기 모양이 값 +10에 코인 +1'),T('황금 물고기가 자주 떠요. 세 번 낚을 때마다 큰 파도가 쳐요')];
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G){G.vy=1;G.rt=[0];G.kp=[]}return r}}
{const _l=loadRun;loadRun=function(){const r=_l.apply(this,arguments);if(r&&G&&G.v71&&!G.vy&&!G.rem){G.vy=1;G.rt=[G.area];G.kp=[]}return r}}
{const _e=evo62;evo62=function(sel,k,C,M,S){[C,M]=_e(sel,k,C,M,S);if(sel.length&&G.kp)G.kp.forEach(a=>{const K=KP72[a];if(!K.f)return;const o=K.f({sel,k});if(!o[1])return;if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'r',n:K.n+' '+(o[0]==='c'?T('값')+' +'+o[1]:o[0]==='m'?T('배율')+' +'+o[1]:'x'+o[1]),C,M})});return [C,M]}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.kp&&!G.rem){if(G.kp.includes(1))G.casts+=2;if(G.kp.includes(4))G.coins+=5}return r}}
for(const k in DL76){const f=DL76[k].ok;DL76[k].ok=function(){const L=G&&G.vy&&GA72[G.area];return (!L||L.includes(k))&&f.apply(this,arguments)}}
{const _e=evPick85;evPick85=function(){const L=G&&G.vy&&GE72[G.area];let k=_e();for(let i=0;L&&i<24&&!L.includes(k);i++)k=_e();return !L||L.includes(k)?k:null}}
/* beating a lord: chart piece, keepsake, gear pack */
function lord72(){const i=G.area,sea=i===5&&G.round>=2,rk=META.rank||0;META.spots=META.spots||{};META.spotWin=META.spotWin||{};const first=!META.spotWin[i];META.spotWin[i]=1;(META.rkW[rk]=META.rkW[rk]||{})[i]=1;if(!G.kp.includes(i))G.kp.push(i);if(sea)G.dadNext=true;saveMeta();G.won=sea;
  const L=LORDST[i],K=KP72[i],go=()=>sea?story(T('고래섬이 보여요'),T('저 멀리 주황 돛단배. <em>아빠</em>가 기다리고 있어요. 가게에서 준비를 마치고 마지막 승부를 하러 가요!'),T('가게로'),()=>shop40(),['catw','dadw']):packOpen('pG',m=>shop40(m||null)),
   keep=()=>{modal(`<div class="ep62 kp72" style="--sc7:#ffd23f"><div class="et62"><small>${T`${BOSS[i].n}을(를) 이겼어요`}</small><h2>${K.n}</h2></div><div class="eg62 dn"><i class="ry"></i>${bossImg(i,132)}</div><p class="sd62">${T('남은 여행 내내')} ${K.d}</p><button class="go" id="kp72">${sea?T('좋아!'):T('장비 꾸러미 열기')}</button></div>`);$('panel').classList.add('p62','pe62');rec('bigstamp',.8);$('kp72').onclick=()=>{closeModal();phase='chest';go()}};
  if(first)story(L[0],L[1],T('계속'),keep,['boss','catw']);else keep()}
/* the chart in the middle of a trip */
const rtLine72=(a,b)=>{const p=PIN75[a],q=PIN75[b],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2+(a%2?5:-5);const f=v=>+(v*3.6-4).toFixed(1);return `M${p[0]*6.4} ${f(p[1])}Q${mx*6.4} ${f(my)} ${q[0]*6.4} ${f(q[1])}`};
function chart72(pickable,cur){const R=G&&G.rt||[],D=[];if(pickable){for(let i=1;i<R.length;i++)D.push(`<path class="dn" d="${rtLine72(R[i-1],R[i])}"/>`);pickable.forEach(b=>D.push(`<path class="op" data-l="${b}" d="${rtLine72(cur,b)}"/>`))}else [[0,1],[0,2],[1,3],[1,4],[2,3],[2,4],[3,5],[4,5]].forEach(([a,b])=>D.push(`<path class="al" d="${rtLine72(a,b)}"/>`));
  return `<div class="ch75 vy72"><svg viewBox="0 0 640 360" preserveAspectRatio="none">${D.join('')}</svg>${SPOTS.map((s,i)=>{const won=pickable?R.includes(i):(META.spotWin||{})[i],op=pickable&&pickable.includes(i);return `<button class="pn75${won?' wn':''}${op?' op':pickable&&i!==cur&&!won?' dm':''}" data-v72="${i}" style="left:${PIN75[i][0]}%;top:${PIN75[i][1]}%"><i></i><b>${AREAS[i].n}</b></button>`}).join('')}<span class="dd72${(META.dadR||{})[META.rank||0]?' bt':''}"><b>${T('아빠')}</b></span>${pickable?`<img class="bt72" src="chars/cat_idle.png" alt="" style="left:${PIN75[cur][0]}%;top:${PIN75[cur][1]}%">`:''}</div>`}
function route72(){const L=NX72[G.round]||[5],cur=G.area,rd=G.round+1;MUSOV='prep';music('prep');sfx.page();
  modal(`<div class="tp72"><b>${L.length>1?T('어디로 갈까요?'):T('이제 바다예요')}</b></div>${chart72(L,cur)}<div class="ft72 n${L.length}">${L.map(i=>`<button data-go72="${i}"><span class="bs">${bossImg(i,62)}</span><span class="tx"><b>${AREAS[i].n}</b><p>${SPD72[i]}</p><p class="ld"><u>${T('주인')}</u> ${BOSS[i].n}: ${LRULE[i]}</p><p class="kp"><u>${T('이기면')}</u> ${KP72[i].n}: ${KP72[i].d}</p></span></button>`).join('')}</div>`);
  const M=$('modal'),P=$('panel');M.classList.add('mp75','vm72');const hl=i=>P.querySelectorAll('.op').forEach(e=>e.classList.toggle('hv',+(e.dataset.v72||e.dataset.l)===i));
  P.querySelectorAll('[data-go72]').forEach(b=>{const i=+b.dataset.go72;b.onmouseenter=()=>hl(i);b.onclick=()=>sail72(i)});P.querySelectorAll('.pn75.op').forEach(b=>{const i=+b.dataset.v72;b.onmouseenter=()=>hl(i);b.onclick=()=>sail72(i)})}
function sail72(i){const P=$('panel');if(P.dataset.bz)return;P.dataset.bz=1;sfx.stamp();const b=P.querySelector('.bt72'),l=P.querySelector(`path[data-l="${i}"]`);P.querySelectorAll('[data-go72]').forEach(x=>x.classList.toggle('no',+x.dataset.go72!==i));rec('splash',.4);
  if(l&&b){const n=l.getTotalLength(),t0=performance.now(),D=1500;(function f(t){if(!b.isConnected)return;const u=Math.min(1,(t-t0)/D),e=u<.5?2*u*u:1-2*(1-u)*(1-u),p=l.getPointAtLength(n*e);b.style.left=p.x/6.4+'%';b.style.top=p.y/3.6+'%';b.style.transform=`translate(-50%,-88%) rotate(${Math.sin(t/90)*5}deg)`;if(u<1)requestAnimationFrame(f)})(t0)}
  setTimeout(()=>{MUSOV=null;wipe(()=>{closeModal();G.rt.push(i);G.area=i;G.round++;G.day=i===5?2:0;if(i===3)for(const r of [11,12,13])G.deck.push({id:'d'+(++CID)+'_m'+r,n:C52[SK[rnd76(4)]][r-1],fat:0});startDay40();drawScene();render();saveRun()},()=>{META.vs=META.vs||{};const go=()=>{phase='idle';dayCard40();hint40()};if(!META.vs[i]&&STORY[i]){META.vs[i]=1;saveMeta();story(AREAS[i].n,STORY[i],T('낚시 시작'),go,i===5?['cat','dad']:['cat'])}else go()})},1650)}
{const _n=nextDay40;nextDay40=function(){if(G&&G.vy&&!G.rem&&!G.dadNext&&!G.final&&G.day===2&&G.round<3)return route72();return _n.apply(this,arguments)}}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(G&&G.vy&&!G.dadNext&&!G.final&&G.day===2){document.querySelectorAll('#nxt2,#nxt').forEach(b=>{if(b)b.textContent=T('해도 펼치기')+' →'})}return r}}
{const _p=odPeek52;odPeek52=function(){return G&&G.vy&&!G.rem&&G.day===2?null:_p.apply(this,arguments)}}
{const _s=spChip83;spChip83=()=>{const K=(G&&G.kp)||[];return _s()+(K.length?`<i class="set7 on td" style="--sc7:#c88a2a" data-tip="${qa(T('주인의 선물'))}|${[...new Set(K)].map(a=>{const c=K.filter(x=>x===a).length;return qa(`${KP72[a].n}${c>1?' ×'+c:''}: ${KP72[a].d}`)}).join('<br>')}||">${T('선물')} ${K.length}</i>`:'')}}
endStory51=(f=>function(k){if(!G.vy)return f.apply(this,arguments);const n=(G.kp||[]).length;if(k==='lose'){const lack=Math.max(0,target()-G.score);return [T('이번 여행은 여기까지'),[G.final?T('아빠의 돛단배가 다시 멀어졌어요.'):T`${AREAS[G.area].n}, ${DAYN[G.day]}에서 발길을 돌렸어요.`,T`목표까지 ${n57(lack)}점이 모자랐어요.`,n?T`이번에는 주인 ${n}마리를 이겼어요. 다음에는 더 멀리 갈 수 있어요.`:T('빈 양동이를 들고, 그래도 불 켜진 집으로 돌아갑니다.')]]}return f.apply(this,arguments)})(endStory51);
/* home: the chart only shows the way, difficulty sits next to the button */
dadOpen59=()=>false;
{const _p=prep40;prep=prep40=function(){if(TAB75==='rank')TAB75='map';const nw=META.rkNew;const r=_p.apply(this,arguments),M=$('modal');M.classList.remove('vm72');const rb=M.querySelector('[data-tb75="rank"]');if(rb)rb.remove();const go=$('goRun');if(go)go.textContent=T`${(META.runs||0)+1}번째 여행 떠나기`;
  if(TAB75==='map'){const C=M.querySelector('.ch75');C.outerHTML=chart72(null);M.querySelectorAll('[data-v72]').forEach(b=>{const i=+b.dataset.v72;const k=Object.keys(META.rkW||{}).filter(k=>META.rkW[k][i]).map(Number);if(k.length)b.insertAdjacentHTML('beforeend',`<s class="pp59">${T`${RANKN[Math.max(...k)]} 정복`}</s>`);b.dataset.tip=`${qa(AREAS[i].n)}|${qa(SPD72[i])}|${qa(T('주인')+' '+BOSS[i].n+': '+LRULE[i])}|${qa(T('이기면')+' '+KP72[i].n+': '+KP72[i].d)}`});
   const k=META.rank||0,mx=META.maxRank||0,F=M.querySelector('.ft75>div');F.innerHTML=`<b>${T('아빠를 찾아가는 여행')}</b><p>${T('하천에서 출발해 갈림길을 고르며, 바다에서 기다리는 아빠에게 가요')}</p>`;
   const c=M.querySelector('.pc75');if(c){c.className='rk72';c.innerHTML=mx?`<small>${T('난이도')}</small><span><button data-rk72="-1" ${k<=0?'disabled':''}>◀</button><b>${RANKN[k]}</b><button data-rk72="1" ${k>=mx?'disabled':''}>▶</button></span>`:'';c.dataset.tip=`${qa(T('난이도')+' '+RANKN[k])}|${k?qa(T`목표 점수 x${+rkM56(k,0).toFixed(1)}~${Math.round(rkM56(k,2))}`)+'<br>':''}${qa(RK50[k])}|${k?qa(T`추억 조개 +${25*k}%`):''}|${qa(T('가장 높은 난이도에서 아빠를 이기면 다음 난이도가 열려요'))}`;c.querySelectorAll('[data-rk72]').forEach(b=>b.onclick=()=>{META.rank=Math.max(0,Math.min(mx,k+ +b.dataset.rk72));META.rkNew=0;saveMeta();sfx.click&&sfx.click();prep40()});if(nw){c.classList.add('nw')}}}
  return r}}
{const _c=closeModal;closeModal=function(){$('modal').classList.remove('vm72');return _c.apply(this,arguments)};const _m=modal;modal=function(){$('modal').classList.remove('vm72');return _m.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`
.vy72 svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.vy72 path{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:7 7}.vy72 path.al{stroke:#b0382c;opacity:.75}.vy72 path.dn{stroke:#2f7a42;stroke-dasharray:none;stroke-width:4}.vy72 path.op{stroke:#c0392b;stroke-width:4;animation:vy72 1s linear infinite}.vy72 path.op.hv{stroke:#ffb400;stroke-width:6}@keyframes vy72{to{stroke-dashoffset:-14}}
#game .pn75.dm{filter:grayscale(.8) opacity(.55);pointer-events:none}#game .pn75.op{animation:op72 .7s ease-in-out infinite alternate}@keyframes op72{to{margin-top:-5px}}#game .pn75.op.hv b{background:#c0561f;color:#fff}
.bt72{position:absolute;width:44px;image-rendering:pixelated;transform:translate(-50%,-88%);z-index:5;pointer-events:none;filter:drop-shadow(0 2px 0 #0006)}
.dd72{position:absolute;left:91%;top:57%;width:60px;height:62px;transform:translate(-50%,-50%);background:url(chars/dad_idle.png) center top/50px auto no-repeat;image-rendering:pixelated}.dd72 b{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);background:#3a2418e0;color:#fff4df;font:400 11px/15px 'Galmuri11B',sans-serif;padding:0 7px;white-space:nowrap}.dd72.bt b{color:#ffd23f}
#game #modal.vm72 .ch75{top:-30px!important;bottom:30px!important}#game #modal.vm72{background-position:0 -30px!important;background-size:640px 360px!important;background-repeat:no-repeat!important}.tp72{position:absolute;left:478px;top:8px;transform:translateX(-50%);z-index:6;background:#3a2418ee;border:2px solid #c8955a;padding:3px 10px 4px;text-align:center;white-space:nowrap}.tp72 b{display:block;font:400 15px/19px 'Galmuri11B',sans-serif;color:#ffe08a}.tp72 span{font:10px/13px 'Galmuri11',sans-serif;color:#fff4df}
.ft72{position:absolute;left:0;right:0;bottom:0;height:104px;box-sizing:border-box;background:#2f1c12;border-top:3px solid #c8955a;display:grid;gap:8px;padding:7px 10px}.ft72.n2{grid-template-columns:1fr 1fr}#game .ft72 button{display:flex;gap:7px;align-items:center;text-align:left;padding:4px 8px!important;margin:0!important;height:auto!important;min-height:0!important;background:#fff6df!important;color:#4a2c1a!important;border:2px solid #c8955a!important;border-image:none!important;box-shadow:0 2px 0 #0008!important;text-shadow:none!important;white-space:normal}#game .ft72 button:hover{background:#ffe9a0!important;border-color:#ffd23f!important}.ft72 button.no{opacity:.35}.ft72 .bs{flex:none;width:62px;display:block}.ft72 .tx{flex:1;min-width:0}.ft72 .tx>b{display:block;font:400 13px/16px 'Galmuri11B',sans-serif;color:#7a3a1c}#game .ft72 p{margin:0!important;font:9px/12px 'Galmuri9',sans-serif!important;color:#4a2c1a!important;word-break:keep-all}#game .ft72 p.ld{color:#a83a24!important}#game .ft72 p.kp{color:#2f7a42!important}.ft72 u{text-decoration:none;background:#0001;padding:0 3px;margin-right:1px}
.en57 .ft72 .bs{width:50px;zoom:.8;width:62px}.en57 #game .ft72 p,#game.en57 .ft72 p,html.en57 #game .ft72 p{font-size:8px!important;line-height:10px!important}html.en57 #game .ft72 button{padding:2px 5px!important}
.rk72{display:flex;flex-direction:column;align-items:center;gap:2px;margin-right:8px}.rk72 small{font:9px/11px 'Galmuri9',sans-serif;color:#d9c3a0}.rk72 span{display:flex;align-items:center;gap:4px}.rk72 b{min-width:44px;text-align:center;font:400 13px/18px 'Galmuri11B',sans-serif;color:#ffe08a}#game .rk72 button{min-height:0!important;width:22px;height:22px;padding:0!important;font:10px/14px 'Galmuri9',sans-serif!important;background:#5a3a26!important;color:#ffe08a!important;border:1px solid #c8955a!important;border-image:none!important;box-shadow:none!important}#game .rk72 button:disabled{opacity:.3!important}.rk72.nw b{animation:up59 .6s 6 alternate}
.kp72 .go{margin:8px 0 4px}.kp72 .eg62{height:86px}`;document.head.appendChild(st)}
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
/* V774: every water fights differently, and the further the trip goes the harder the fish pull.
   Moves come faster, and some follow each other at once. */
const SP74=[null,
 {m:['dive','dash','dive','zig'],t:T('깊은 호수예요. 물고기가 자주 깊이 파고들어요!')},
 {m:['zig','dash','jump'],t:T('물살이 고리를 밀어요. 물살을 거슬러 움직여요!')},
 {m:['ink','rock','dive'],t:T('안개가 껴서 물고기가 가끔 안 보여요!')},
 {m:['rock','shock','jump','dash'],t:T('항구 물고기는 쉬지 않고 이어서 움직여요!')},
 {m:['jump','dash','dive','zig'],t:T('파도가 칠 때마다 고리가 밀려나요!')}];
const leg74=()=>G&&G.vy?Math.min(3,G.round||0):0,CH74=[0,.3,.42,.55];
{const _p=pick72;pick72=function(){const S=SP74[G.area];if(!leg74()||!S||Q72.n%2===0)return _p();let k=S.m[rnd76(S.m.length)];if(k===Q72.lk)k=S.m[(S.m.indexOf(k)+1)%S.m.length];return Q72.lk=k}}
/* a mistake lowers how many stars this fish can still give: 3, then 2, then 1. the second spot forgives one */
{const _l=lose72;lose72=function(t){const q=Q72,L=leg74(),h=F.hookG===2?1:0;let x='';if(L){q.ms=(q.ms||0)+1;const c=Math.max(1,3-Math.max(0,q.ms-(L<2?1:0)));if(c<(q.cap||3)){q.cap=c;x=' '+T`이제 ${'★'.repeat(c)}까지`;F.perf=Math.max(0,Math.min(F.perf,c-h))}}return _l((t||T('아차!'))+x)}}
{const _w=win72;win72=function(){const q=Q72,h=F.hookG===2?1:0;if(q.cap&&h+F.perf>=q.cap&&F.perf>0)F.perf--;return _w.apply(this,arguments)}}
/* sideways push on the ring: a steady current in the river, a wave now and then at sea */
function push74(q,now){const a=leg74()?G.area:0,t=(now-q.t74)/1000;if(a===2){const n=Math.floor(t/3.4),u=t/3.4-n;return (n%2?-1:1)*Math.min(1,u*5,(1-u)*5)}if(a===5){const n=Math.floor(t/3),u=(t/3-n-.55)/.45;q.wv=u>0?u:0;q.wd=n%2?-1:1;return u>0?q.wd*Math.sin(Math.PI*u)*2.1:0}return 0}
{const _s=start72;start72=function(now){_s.apply(this,arguments);const a=G.area;Q72.t74=now;Q72.g74=ST.add.graphics().setDepth(8.3);if(leg74()&&SP74[a]){META.f74=META.f74||{};if((META.f74[a]||0)<2){META.f74[a]=(META.f74[a]||0)+1;saveMeta();say(SP74[a].t)}}}}
/* a soft bank of fog, painted once in chunky pixels */
function fog74(){if(ST.textures.exists('fog74'))return 'fog74';const W=59,H=36,c=ST.textures.createCanvas('fog74',W,H),x=c.getContext(),P=[[30,18,17],[17,20,13],[43,20,13],[25,12,11],[37,12,10],[10,22,8],[50,22,8]];for(let j=0;j<H;j++)for(let i=0;i<W;i++){let a=0;P.forEach(([u,v,R])=>{a=Math.max(a,1-Math.hypot(i-u,(j-v)*1.15)/R)});a=a>.42?1:a>.26?.82:a>.13?.52:a>.04?.24:0;if(!a)continue;const l=(j<14?1:j<22?.95:.88)*(a<1?1.02:1);x.fillStyle=`rgba(${196*l|0},${210*l|0},${200*l|0},${a})`;x.fillRect(i,j,1,1)}c.refresh();return 'fog74'}
{const _e=end72;end72=function(){if(Q72&&Q72.fg)Q72.fg.forEach(i=>i.destroy());if(Q72&&Q72.g74)Q72.g74.destroy();return _e.apply(this,arguments)}}
{const _f=fight72;fight72=function(dt,now){const q=Q72,L=leg74();if(!q||!L)return _f.apply(this,arguments);if(modalOn())return;
  const v=push74(q,now),e0=q.ev;q.pu=v;if(v&&!q.fin&&!(q.stop>0)){q.rx+=v*190*dt;if(!q.air&&!(e0&&e0.ph==='act'&&e0.k==='rock'))q.x+=v*16*dt}
  _f.apply(this,arguments);if(Q72!==q)return;const e=q.ev;
  if(e&&!e.s74){e.s74=1;e.m=Object.assign({},e.m,{warn:e.m.warn*(1-.09*L),len:e.k==='shock'?e.m.len*(1+.12*L):e.k==='dash'||e.k==='ink'?e.m.len:e.m.len*(1-.07*L)})}
  /* an answered move may be followed by the next one straight away */
  if(!e&&e0&&e0.ok&&!e0.c74&&F.prog<92&&Math.random()<CH74[L]+(G.area===4?.2:0)){q.nextEv=now+60;q.ch74=1;pop72(q.x,q.y-58,T('또 온다!'),'#8fe3ff')}
  if(e&&q.ch74){e.c74=1;q.ch74=0}}}
{const _d=draw72;draw72=function(now,dt){_d.apply(this,arguments);const q=Q72;if(!q||!q.g74)return;const g=q.g74,z=1/ZM;g.clear();if(q.fg)q.fg.forEach(i=>i.setVisible(!q.fin));if(!leg74()||q.fin)return;const a=G.area,A=A72,t=now/1000;
  if(a===2&&q.pu){for(let i=0;i<18;i++){const y=A.y0+8+(i*37)%(A.y1-A.y0-10),w=A.x1-A.x0,x=A.x0+((((i*61+t*150*Math.sign(q.pu))%w)+w)%w),l=16+i%3*8,p=s2w(x,y);g.lineStyle(2,0xf2fdff,.85*Math.abs(q.pu)*Math.min(1,(x-A.x0)/30,(A.x1-x)/30));g.lineBetween(p.x-l*z/2,p.y,p.x+l*z/2,p.y)}}
  if(a===5&&q.wv>0){const x=q.wd>0?A.x0+(A.x1-A.x0)*q.wv:A.x1-(A.x1-A.x0)*q.wv,k=Math.sin(Math.PI*q.wv);for(let j=0;j<3;j++){g.lineStyle(4-j,j?0x9fe4f5:0xffffff,k*(.8-j*.22));g.beginPath();for(let y=A.y0-4;y<=A.y1+4;y+=6){const p=s2w(x-q.wd*j*9+Math.sin(y/11+t*5)*5,y);y===A.y0-4?g.moveTo(p.x,p.y):g.lineTo(p.x,p.y)}g.strokePath()}}
  if(a===3)for(let c=0;c<2;c++){const cx=A.x0+45+(A.x1-A.x0-90)*(.5+.5*Math.sin(t*.42+c*2.6)),cy=A.y0+30+(A.y1-A.y0-50)*(.5+.5*Math.sin(t*.63+c*1.7));const p=s2w(cx,cy),im=(q.fg=q.fg||[])[c]||(q.fg[c]=ST.add.image(0,0,fog74()).setDepth(8.3));im.setPosition(p.x,p.y).setDisplaySize(118*z,72*z).setAngle(Math.sin(t*.5+c)*8).setAlpha(.96*Math.min(1,(now-q.t74)/600))}}}
/* V775: errands. on the first market day of a spot a guest asks for a package to be taken to the next spot.
   It weighs on every market day until then, and whoever waits there pays well for it. Two packages: twice the weight, twice the pay. */
const EK75={
 ice:{g:1,r:7,i:'pF',n:T('얼음 상자'),b:n=>T`장날마다 캐스팅 -${n}`,w:n=>T`코인 ${12*n}개`,s:T('얼음이 녹기 전에 다음 낚시터의 바다코끼리 선원에게 전해 주세요!'),d:()=>{},day:n=>{G.casts=Math.max(4,G.casts-n)},f:n=>{G.coins+=12*n;rec('coins',.8);return T`코인 ${12*n}개를 받았어요!`}},
 egg:{g:6,r:2,i:'roe',n:T('알 바구니'),b:n=>T`장날마다 놓아주기 -${n}번`,w:n=>T`특성 물고기 ${3*n}마리`,s:T('깨지기 쉬운 알이란다. 왜가리 부인이 다음 낚시터에서 기다려.'),day:n=>{G.rels=Math.max(0,G.rels-n)},f:n=>{for(let i=0;i<3*n;i++){const d=mk68(SK[rnd76(4)],1+rnd76(13),rt79());delete d.nw;G.deck.push(d)}G.pile=null;return T`특성 물고기 ${3*n}마리가 낚시터에 들어왔어요!`}},
 lamp:{g:5,r:3,i:'moon',n:T('꺼지지 않는 등불'),b:n=>T`장날마다 목표 +${15*n}%`,w:n=>T`가장 많이 판 족보 레벨 +${2*n}`,s:T('눈부셔서 손님이 까다로워질 거요. 다음 낚시터의 거북 영감에게 부탁하오.'),day:n=>{G.tm84=(G.tm84||1)*(1+.15*n)},f:n=>{const h=top75();G.hl[h]=hlv(h)+2*n;sfx.lvl();return T`${HANDS[h][0]} 레벨이 ${2*n} 올랐어요!`}},
 stone:{g:3,r:5,i:'bfour',n:T('오래된 비석'),b:n=>T`장날마다 코인 -${3*n}`,w:n=>T`모든 시설 레벨 +${n}`,s:T('나르는 삯이 좀 들 게다. 두더지 광부가 다음 낚시터에서 받을 거야.'),day:n=>{G.coins=Math.max(0,G.coins-3*n)},f:n=>{G.fc=G.fc||[];if(!G.fc.length){const L=Object.keys(FC73);for(let i=0;i<2;i++)G.fc.push({k:L.splice(rnd76(L.length),1)[0],l:n});return T('두더지가 새 시설 2개를 지어 줬어요!')}G.fc.forEach(x=>x.l=Math.min(3,x.l+n));return T`모든 시설의 레벨이 ${n} 올랐어요!`}},
 seed:{g:0,r:6,i:'cWeed',n:T('물풀 모종'),b:n=>T`장날마다 물고기 ${2*n}마리가 달아나요`,w:n=>T`가장 많은 모양 모두 값 +${12*n}`,s:T('냄새가 고약해서 물고기가 싫어할걸? 다음 낚시터의 오리 할머니에게 줘.'),day:n=>{for(let i=0;i<2*n&&G.deck.length>16;i++)G.deck.splice(rnd76(G.deck.length),1);G.pile=null},f:n=>{const s=cnt68(G.deck,q=>q.suit)[0][0];G.deck.forEach(d=>{const q=qr68(d);if(q&&q.suit===s)d.fat=(d.fat||0)+12*n});return T`${SUITS[s].n} 모두 값 +${12*n}!`}}};
const top75=()=>{const o=G.hc70||{},k=Object.keys(o).sort((a,b)=>o[b]-o[a])[0];return k||'p1'};
const gd75=(k,n,at)=>{const E=EK75[k];return `${pk79(E.i,40)}<div class="er75"><b>${E.n}${n>1?' ×'+n:''}</b>${at?'':`<p class="b">${T('나르는 동안')} ${E.b(n)}</p>`}<p class="w">${at?T('보답'):T('도착하면')} ${E.w(n)}</p></div>`};
DL76.err={get g(){return EK75[G.vs?G.vs.e:'ice'].g},ok:()=>0,roll:()=>{const L=Object.keys(EK75).filter(k=>k!==G.erL);return {e:L[rnd76(L.length)]}},goods:v=>gd75(v.e,1),say:v=>EK75[v.e].s,
 opts:v=>{const t=n=>()=>{G.er={k:v.e,n,rd:G.round};G.erL=v.e;sfx.stamp();return T`${EK75[v.e].n}을(를) 배에 실었어요. 다음 장날부터 짐이 돼요.`};return [[T('맡기'),t(1)],[T('두 개 맡기 (모두 2배)'),t(2)],[T('거절'),()=>T('손님을 돌려보냈어요.'),1]]}};
DL76.dlv={get g(){return EK75[G.vs?G.vs.e:'ice'].r},ok:()=>0,roll:()=>({e:G.er.k,n:G.er.n}),goods:v=>gd75(v.e,v.n,1),say:()=>T('기다리고 있었어요! 먼 길 고생했어요. 약속한 보답이에요.'),opts:v=>[[T('짐 전하기'),()=>{G.er=null;G.erD=G.round;sfx.star(3);return EK75[v.e].f(v.n)}]]};
{const _r=roll76;roll76=function(){const q=G.eq;if(q&&!(q==='dlv'&&!G.er)){G.eq=null;return Object.assign({k:q},DL76[q].roll())}G.eq=null;return _r.apply(this,arguments)}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(!G||!G.vy||G.rem)return r;G.eq=null;if(G.final){G.er=null;return r}
  const E=G.er,here=E&&E.rd<G.round;if(E&&!here)EK75[E.k].day(E.n);
  if(here)G.eq='dlv';else if(!E&&G.round<3&&(META.runs>0||G.round>0)&&(G.day===0||G.day===1&&G.erD===G.round))G.eq='err';
  if(G.eq)G.vq=[G.casts-1];return r}}
{const _s=spChip83;spChip83=()=>{const E=G&&G.er;return _s()+(E?`<i class="set7 on td" style="--sc7:#b0562a" data-tip="${qa(T('나르는 짐')+': '+EK75[E.k].n)}|${qa(EK75[E.k].b(E.n))}<br>${qa(T('도착하면')+' '+EK75[E.k].w(E.n))}||">${T('짐')} ${E.n}</i>`:'')}}
{const st=document.createElement('style');st.textContent=`#game #panel .er75 p{margin:1px 0!important}#game #panel .er75 .b{color:#b03a20!important}#game #panel .er75 .w{color:#2f7a42!important}`;document.head.appendChild(st)}
/* V776: one gift from a beaten lord may come along from home. its owner wants it back: that lord day is 40% harder, and beating it doubles the gift */
const KPX=1.4,kpOwn=()=>[0,1,2,3,4,5].filter(i=>(META.spotWin||{})[i]),kpT=()=>{const k=META.kpT;return k!=null&&(META.spotWin||{})[k]?k:null};
{const _n=newRun40;newRun40=function(){const k=kpT(),r=_n.apply(this,arguments);if(G&&G.vy){G.kp0=k;if(k!=null){G.kp=[k];if(k===1)G.casts+=2;if(k===4)G.coins+=5;render()}}return r}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.vy&&!G.rem&&G.kp){const n=k=>G.kp.filter(x=>x===k).length;if(n(1)>1)G.casts+=2*Math.min(3,n(1)-1);if(n(4)>1)G.coins+=5*(n(4)-1);if(G.kp0!=null&&G.kp0===G.area&&G.day===2&&!G.final&&!G.deep)G.tm84=(G.tm84||1)*KPX}return r}}
{const _l=lord72;lord72=function(){const i=G.area,own=G.kp0===i&&G.kp.filter(x=>x===i).length===1,r=_l.apply(this,arguments);if(own)G.kp.push(i);return r}}
endStory51=(f=>function(k){const K=G.kp;if(!G.vy||!K||G.kp0==null)return f.apply(this,arguments);G.kp=K.slice(1);const r=f.apply(this,arguments);G.kp=K;return r})(endStory51);
{const _r=route72;route72=function(){const r=_r.apply(this,arguments),b=G.kp0!=null&&document.querySelector(`[data-go72="${G.kp0}"] .kp`);if(b)b.innerHTML=`<u class="rv">${T('되찾으러 와요')}</u> ${T('목표 +40%, 이기면 선물이 2배')}`;return r}}
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments);if(TAB75!=='map')return r;const M=$('modal'),F=M.querySelector('.ft75>div'),own=kpOwn(),k=kpT(),d=(META.dia||[])[0];
  if(d&&d.sp!=null&&d.k==='lose'){const b=M.querySelector(`[data-v72="${d.sp}"]`);if(b)b.insertAdjacentHTML('beforeend',`<s class="ls76">${T('지난 여행')}</s>`)}
  if(!F||!own.length)return r;
  F.innerHTML=`<div class="kr76"><div class="ks76">${[0,1,2,3,4,5].map(i=>own.includes(i)?`<button data-kt76="${i}" class="${k===i?'on':''}" data-tip="${qa(KP72[i].n)}|${qa(KP72[i].d)}||${qa(BOSS[i].n)}">${bossImg(i,24)}</button>`:`<button class="lk" data-tip="?|${qa(T`${AREAS[i].n}의 주인을 이기면 선물을 가져갈 수 있어요`)}||">?</button>`).join('')}</div><div class="kt76">${k==null?`<b>${T('가져갈 선물')}</b><p>${T('이겼던 주인의 선물 하나를 들고 떠나요')}</p>`:`<b>${KP72[k].n}</b><p>${k===3?T('특성 물고기 1마리마다 배율 +4'):KP72[k].d}</p><p class="w">${T('주인을 만나면 목표 +40%, 이기면 2배')}</p>`}</div></div>`;
  F.querySelectorAll('[data-kt76]').forEach(b=>b.onclick=()=>{const i=+b.dataset.kt76;META.kpT=k===i?null:i;saveMeta();sfx.stamp();prep40()});return r}}
{const st=document.createElement('style');st.textContent=`.kr76{display:flex;align-items:center;gap:8px}.ks76{display:flex;gap:2px;flex:none}#game #panel .ks76 button{width:27px!important;height:36px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;display:flex;align-items:center;justify-content:center;background:#d8b884!important;border:2px solid #7a5232!important;box-shadow:none!important;color:#8a6a50!important;font:12px/14px 'Galmuri11',sans-serif;overflow:hidden}#game #panel .ks76 button.on{border-color:#ffd23f!important;background:#fff1c4!important}
#game #panel .ks76 button.lk{background:#3a2214!important}#game .kt76{min-width:0}#game .kt76 b,#game .kt76 p{display:block;white-space:nowrap}#game .ft75 .kt76 p.w{color:#ffb27a}#game .ls76{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:2px;white-space:nowrap;text-decoration:none;background:#a8402a;color:#fff4df;font:9px/13px 'Galmuri9',sans-serif;padding:0 5px}#game .ft72 .kp u.rv{color:#c0392b}`;document.head.appendChild(st)}
/* V777: the best fish of the pond get a moment of darkness before the card turns. how rare one is comes from the pond itself, so it stays rare in any pond */
const pow77=x=>x.wild?999:(x.r||0)*3+(x.fat||0)+(x.m?30:0);
function rare77(c){if(!G||!G.v71||F.boss||!G.deck||G.deck.length<12)return null;const d=c.did&&dget(c.did),v=pow77(d?dcard(d):c),n=G.deck.filter(q=>pow77(dcard(q))>=v).length,s=Math.max(1,n)/G.deck.length;return s<=.045?{g:2,n:Math.max(1,n),of:G.deck.length}:s<=.1?{g:1,n:Math.max(1,n),of:G.deck.length}:null}
{const _rv=reveal40;reveal40=function(c,cb,pre){const R=rare77(c),a=arguments;if(!R)return _rv.apply(this,a);
  const col=R.g===2?'#ffd23f':'#c77dff',e=document.createElement('div'),old=$('dk77');if(old)old.remove();e.id='dk77';e.style.setProperty('--rc',col);e.className='g'+R.g;
  e.innerHTML='<i class="bk"></i><i class="bm"></i><span class="cd">?</span>'+`<b class="ch77">${T`낚시터 ${R.of}마리 중 ${R.n}마리`}</b>`;$('game').append(e);const D=R.g===2?760:480,n=R.g===2?6:4;
  for(let i=0;i<n;i++)setTimeout(()=>{if(!e.classList.contains('lit'))tone(196*Math.pow(1.19,i),.09,'triangle',.05+i*.01)},i*D/n);
  let d=0;const go=()=>{if(d)return;d=1;$('game').removeEventListener('pointerdown',go,true);e.classList.add('lit');flash(col);shake();rec(R.g===2?'legend':'boon',R.g===2?.8:.5);if(R.g===2)confetti(36,['#ffe14d','#fff4df','#ffb03a']);
   _rv.apply(this,[c,()=>{e.classList.add('out');setTimeout(()=>e.remove(),260);cb()},pre]);};
  setTimeout(()=>{if(!d)$('game').addEventListener('pointerdown',go,true)},200);setTimeout(go,D)}}
{const st=document.createElement('style');st.textContent=`#dk77{position:absolute;inset:0;z-index:39;pointer-events:none;transition:opacity .25s}#dk77.out{opacity:0}#dk77 .bk{position:absolute;inset:0;background:radial-gradient(circle at 50% 48.6%,#07040f99 0,#07040fe8 38%);animation:dk77 .22s both}@keyframes dk77{from{opacity:0}}
#dk77 .cd{position:absolute;left:283px;top:123px;width:74px;height:104px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#1d1028;border:3px solid var(--rc);color:var(--rc);font:400 34px/34px 'Galmuri14',sans-serif;animation:dc77 .07s linear infinite alternate,dg77 .7s ease-in both}#dk77.lit .cd{display:none}@keyframes dc77{from{transform:translate(-1px,1px)}to{transform:translate(1px,-1px)}}@keyframes dg77{from{box-shadow:0 0 0 0 var(--rc)}to{box-shadow:0 0 26px 5px var(--rc)}}
#dk77 .bm{position:absolute;left:320px;top:0;bottom:0;width:0;transform:translateX(-50%);opacity:0;background:linear-gradient(90deg,transparent,var(--rc) 35%,#fff 50%,var(--rc) 65%,transparent)}#dk77.lit .bm{animation:db77 .9s ease-out both}#dk77.g2.lit .bm{animation-duration:1.3s}@keyframes dt77{from{opacity:0;margin-top:8px}}@keyframes db77{0%{width:8px;opacity:1}25%{width:190px;opacity:.75}100%{width:130px;opacity:.28}}
.ch77{position:absolute;left:320px;top:99px;z-index:2;transform:translateX(-50%);white-space:nowrap;background:#2a1a10;color:#ffe9a8;border:2px solid #2a0f20;font:400 11px/14px 'Galmuri11',sans-serif;padding:1px 7px;animation:dt77 .3s .2s both}`;document.head.appendChild(st)}
/* V778: the far sea. after dad is beaten the same setup can sail on with dad: one lord day per leg, goals about x3 each time, the lords' gifts pile up */
function deepX(){const n=G.deep;return 2.7*Math.pow(3,n-1)*Math.pow(1.12,(n-1)*(n-2)/2)*((G.dpT!=null&&DT78[G.dpT].t)||1)}
const DT78=[{n:T('잔잔한 바다'),d:T('특별한 일이 없어요')},
 {n:T('거센 파도'),d:T('목표 1.6배. 이기면 선물 2개'),t:1.6,g:2},
 {n:T('짙은 안개'),d:T('캐스팅 -3. 도착하면 코인 +25'),c:-3,co:25},
 {n:T('황금 해류'),d:T('목표 1.3배. 황금 물고기 2마리가 들어와요'),t:1.3,w:2},
 {n:T('굶주린 주인'),d:T('판매 -1번. 이기면 선물 3개'),s:-1,g:3}];
function deepAsk(){modal(`<h2>${T('아빠와 함께, 더 먼 바다로?')}</h2><div class="da78"><img src="chars/cat_win.png" alt=""><img src="chars/dad_win.png" alt=""></div><p class="story">${T('지금 장비와 물고기 그대로 떠나요. 주인을 이길 때마다 선물이 쌓이고, 목표는 3배 넘게 높아져요.')}<br>${T('지더라도 아빠를 이긴 기록과 추억 조개는 그대로예요. 한 곳 이길 때마다 조개 +15.')}</p><div class="row"><button class="ghost" id="dh78">${T('집으로 돌아가기')}</button><button class="go" id="dg78">${T('먼바다로')}</button></div>`);
  $('dh78').onclick=()=>{closeModal();endRun40(true)};$('dg78').onclick=()=>{closeModal();Object.assign(G,{final:false,deep:1,deepW:0,dpT:null,round:3,day:2,dadNext:false,shop:null,won:true,lb:null});phase='chest';rec('door',.6);sfx.whoosh();shop40()}}
{const _w=win40;win40=function(){const _e=endRun40;let r;endRun40=function(){endRun40=_e;deepAsk()};_w.apply(this,arguments)}}
{const _l=lord72;lord72=function(){if(!G.deep)return _l.apply(this,arguments);const i=G.area,t=DT78[G.dpT||0],n=t.g||1,K=KP72[i];META.spotWin=META.spotWin||{};META.spotWin[i]=1;for(let q=0;q<n;q++)G.kp.push(i);G.deepW=G.deep;META.deepB=Math.max(META.deepB||0,G.deepW);G.deep++;G.dpT=null;saveMeta();const c=G.kp.filter(x=>x===i).length;
  modal(`<div class="ep62 kp72" style="--sc7:#ffd23f"><div class="et62"><small>${T`먼바다 ${G.deepW}번째, ${BOSS[i].n}을(를) 이겼어요`}</small><h2>${K.n}${n>1?' +'+n:''}</h2></div><div class="eg62 dn"><i class="ry"></i>${bossImg(i,132)}</div><p class="sd62">${K.d}${c>1?`<br>${T`지금까지 ${c}개가 쌓였어요`}`:''}</p><button class="go" id="kp72">${T('장비 꾸러미 열기')}</button></div>`);$('panel').classList.add('p62','pe62');rec('bigstamp',.8);$('kp72').onclick=()=>{closeModal();phase='chest';packOpen('pG',m=>shop40(m||null))}}}
function deepRoute(){const cur=G.area;if(!G.dpL||G.dpL.d!==G.deep){const A=[0,1,2,3,4,5].filter(i=>i!==cur),a=A.splice(rnd76(A.length),1)[0],b=A[rnd76(A.length)],W=[0,1,2,3,4],x=W.splice(rnd76(5),1)[0];G.dpL={d:G.deep,L:[[a,x],[b,W[rnd76(4)]]]}}
  const L=G.dpL.L,ids=L.map(x=>x[0]),goal=w=>{const o=G.dpT;G.dpT=w;const t=target();G.dpT=o;return t};G.rt=[cur];MUSOV='prep';music('prep');sfx.page();
  modal(`<div class="tp72"><b>${T`먼바다 ${G.deep}번째`}</b></div><button class="ghost hm78" id="hm78">${T('집으로 돌아가기')}</button>${chart72(ids,cur)}<div class="ft72 n2">${L.map(([i,w])=>`<button data-go72="${i}"><span class="bs">${bossImg(i,62)}</span><span class="tx"><b>${AREAS[i].n} <em>${T('목표')} ${n57(goal(w))}</em></b><p class="tw"><u>${DT78[w].n}</u> ${DT78[w].d}</p><p class="ld"><u>${T('주인')}</u> ${BOSS[i].n}: ${LRULE[i]}</p><p class="kp"><u>${T('이기면')}</u> ${KP72[i].n}: ${KP72[i].d}</p></span></button>`).join('')}</div>`);
  const M=$('modal'),P=$('panel');M.classList.add('mp75','vm72');{const b=P.querySelector('.bt72'),d=P.querySelector('.dd72');if(d)d.remove();if(b){const w=document.createElement('div');w.className='bt72 two78';w.style.left=b.style.left;w.style.top=b.style.top;w.innerHTML='<img src="chars/cat_idle.png" alt=""><img src="chars/dad_idle.png" alt="">';b.replaceWith(w)}}const hl=i=>P.querySelectorAll('.op').forEach(e=>e.classList.toggle('hv',+(e.dataset.v72||e.dataset.l)===i)),go=i=>{if(P.dataset.bz)return;G.dpT=L.find(x=>x[0]===i)[1];G.dpA=1;sail72(i)};
  P.querySelectorAll('[data-go72],.pn75.op').forEach(b=>{const i=+(b.dataset.go72||b.dataset.v72);b.onmouseenter=()=>hl(i);b.onclick=()=>go(i)});$('hm78').onclick=()=>{if(P.dataset.bz)return;closeModal();endRun40(true)}}
{const _n=nextDay40;nextDay40=function(){if(G&&G.deep&&!G.final)return deepRoute();return _n.apply(this,arguments)}}
{const _s=startDay40;startDay40=function(){const dp=G&&G.deep&&!G.final;if(dp){G.round=3;G.day=2}const r=_s.apply(this,arguments);if(dp){const t=DT78[G.dpT||0];G.sells+=1+(t.s||0);if(t.c)G.casts=Math.max(4,G.casts+t.c);if(G.dpA){G.dpA=0;G.coins+=t.co||0;if(t.w){const g=GOLDF();for(let i=0;i<t.w;i++)G.deck.push({id:nid68(),n:g[i%g.length][0],fat:0,nw:1})}}setTimeout(()=>{if(G&&G.deep&&!G.ended)say(T('아빠가 옆에서 같이 팔아 줘요. 판매 +1번'))},2600)}return r}}
{const _p=odPeek52;odPeek52=function(){return G&&G.deep?null:_p.apply(this,arguments)}}
{const _s=endStory51;endStory51=function(k){if(!G.deep)return _s.apply(this,arguments);return [T('먼바다에서 돌아왔어요'),[G.deepW?T`아빠와 함께 먼바다의 주인 ${G.deepW}마리를 이겼어요.`:T('먼바다의 파도는 아직 높았어요.'),T('"다음엔 더 멀리 가 보자." 아빠가 노를 저으며 웃었어요.')]]}}
{const _e=endRun40;endRun40=function(win){if(!G||!G.deep)return _e.apply(this,arguments);G.final=true;G.day=3;G.area=5;G.lost=0;G.lb=null;$('game').classList.remove('sad');const r=_e.call(this,true);if(META.dia&&META.dia[0]){META.dia[0].dp=G.deepW||0;saveMeta()}return r}}
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments);if(TAB75==='map'&&META.deepB){const d=$('modal').querySelector('.dd72');if(d)d.insertAdjacentHTML('beforeend',`<s class="db78">${T`먼바다 ${META.deepB}곳`}</s>`)}return r}}
{const st=document.createElement('style');st.textContent=`.da78{display:flex;justify-content:center;gap:14px;margin:4px 0 8px}.da78 img{height:84px;image-rendering:pixelated}.da78 img+img{transform:scaleX(-1)}
#game #panel .hm78{position:absolute;left:12px;top:10px;z-index:4;margin:0!important}#game .ft72 .tx b em{font:400 11px/14px 'Galmuri11',sans-serif;font-style:normal;color:#c0392b;margin-left:4px}#game .ft72 p.tw u{background:#2a5a8a;color:#fff}
#game .two78{width:84px;height:auto;display:flex;align-items:flex-end;justify-content:center}.two78 img{width:42px;image-rendering:pixelated}.two78 img+img{margin-left:-6px;transform:scaleX(-1)}#game .db78{position:absolute;left:50%;top:100%;margin-top:10px;transform:translateX(-50%);white-space:nowrap;text-decoration:none;background:#2a5a8a;color:#fff;font:9px/13px 'Galmuri9',sans-serif;padding:0 5px}`;document.head.appendChild(st)}
/* V779: long fish names fit their card: a little narrower, or on two lines */
{const W=28.5,cx=document.createElement('canvas').getContext('2d'),mem={};
 const wd=t=>{if(mem[t])return mem[t];cx.font="7px 'Galmuri7'";const w=cx.measureText(t).width;if(document.fonts.check("7px 'Galmuri7'"))mem[t]=w;return w};
 const ln=t=>{const w=wd(t);return w>W?`<s style="transform:translateX(-50%) scaleX(${(W/w).toFixed(3)})">${t}</s>`:`<s>${t}</s>`};
 const _h=cardHTML;cardHTML=function(){return _h.apply(this,arguments).replace(/<em>([^<?]+)<\/em>/,(m,t)=>{const w=wd(t),p=t.split(' ');if(w<=W)return m;return w>W*1.3&&p.length>1?`<em class="nm79 l2">${ln(p.slice(0,-1).join(' '))}${ln(p[p.length-1])}</em>`:`<em class="nm79">${ln(t)}</em>`})}}
{const st=document.createElement('style');st.textContent=`.fc em.nm79 s{position:absolute;left:50%;top:0;transform:translateX(-50%);text-decoration:none;white-space:nowrap}.fc em.nm79.l2{height:15px!important}.fc em.nm79.l2 s+s{top:7px}.fc:has(em.l2) .fim{margin-top:-1px}.fc:has(em.l2) .pf{bottom:18px}.fc:has(em.l2) .m79{margin-bottom:7px}`;document.head.appendChild(st)}
/* V780: one guest per spot that lives only there, and whose deal comes back on a later day or at a later spot */
const SG80=['grow','frost','rapid','mirror','swapg'];
Object.assign(DL76,{
 grow:{g:6,ok:()=>0,c80:()=>G.round<3&&G.net.some(c=>!c.wild&&c.r<=5),roll:()=>({}),need:(v,c)=>!c.wild&&c.r<=5,
  goods:()=>`${pk79('cHoney',40)}<div><b>${T('물고기 키우기')}</b><p>${T('다음 낚시터에 가면 같은 모양 K가 되어 특성까지 달고 돌아와요')}</p></div>`,
  say:()=>T('숫자 5 이하 꼬마를 맡겨 보렴. 할미가 크게 키워 주마.'),go:v=>{const c=v.pk[0];if(c.did)G.deck=G.deck.filter(d=>d.id!==c.did);G.gw=(G.gw||[]).concat({s:c.suit,rd:G.round});return T`${TR(c.n)}을(를) 맡겼어요. 다음 낚시터에서 만나요!`}},
 frost:{g:5,ok:()=>0,c80:()=>G.day<2&&!G.ic&&G.net.length>1,roll:()=>({}),need:()=>1,
  goods:()=>`${pk79('pF',40)}<div><b>${T('얼음 굴')}</b><p>${T('주인의 날 아침에 어망으로 돌아와요. 값 +30')}</p></div>`,
  say:()=>T('이 산엔 녹지 않는 얼음 굴이 있소. 아껴 둘 물고기가 있으면 맡기시오.'),go:v=>{const c=Object.assign({},v.pk[0]);c.fat=(c.fat||0)+30;G.ic=c;return T`${TR(c.n)}을(를) 얼음 굴에 넣었어요!`}},
 rapid:{g:0,ok:()=>0,c80:()=>G.day<2&&G.sells>1&&G.casts>4,roll:()=>({}),
  goods:()=>`${pk79('cMill',40)}<div><b>${T('강물 타기')}</b><p>${T('오늘 힘을 아끼면 내일 두 배로 돌아와요')}</p></div>`,say:v=>G.day===1?T('내일은 주인의 날이지? 오늘 아껴서 내일 몰아 써 봐!'):T('강은 돌고 돌아. 오늘 아낀 건 내일 두 배로 흘러와!'),
  opts:()=>[[T('판매 1 → 내일 2'),()=>{G.sells--;G.rp={s:2};return T('내일 판매가 2번 늘어요!')}],[T('캐스팅 3 → 내일 6'),()=>{G.casts-=3;G.rp={c:6};return T('내일 캐스팅이 6번 늘어요!')}],[T('거절'),()=>T('손님을 돌려보냈어요.'),1]]},
 mirror:{g:2,keep:1,ok:()=>0,c80:()=>G.casts>3&&G.net.some(c=>!c.wild),roll:()=>({}),need:(v,c)=>!c.wild,
  goods:()=>`${pk79('moon',40)}<div><b>${T('늪의 거울')}</b><p>${T('고른 물고기와 똑같은 2마리가 낚시터에 생겨요. 캐스팅 -2')}</p></div>`,
  say:()=>T('물에 비친 건 진짜일까요, 가짜일까요? 한 마리만 비춰 봐요.'),go:v=>{const c=v.pk[0];G.casts-=2;for(let i=0;i<2;i++){const d={id:nid68(),n:C52[c.suit][c.r-1],fat:0,nw:1};if(c.m)d.m=c.m;G.deck.push(d);if(G.pile)G.pile.splice(rnd76(G.pile.length+1),0,d.id)}return T`${TR(c.n)} 2마리가 낚시터에 나타났어요!`}},
 swapg:{g:4,ok:()=>0,c80:()=>G.jok.filter(j=>!j.fk&&!(j.e||[]).length&&sw80(j).length).length>1,roll:()=>({j:G.jok.filter(j=>!j.fk&&!(j.e||[]).length&&sw80(j).length).sort(()=>Math.random()-.5).slice(0,3).map(j=>j.k)}),
  goods:v=>v.j.map(k=>`<span data-tip="${qa(JOK[k].n)}|${qa(JOK[k].d)}||">${jicon(k,40)}</span>`).join('')+`<div><b>${T('항구 바꿔치기')}</b><p>${T('같은 칸의 다른 장비로 바꿔요. 진화가 코앞인 걸로!')}</p></div>`,
  say:()=>T('쓰던 장비 하나 내놔 봐. 뭐가 올지는 나도 몰라. 그 대신 길은 잘 들어 있지.'),
  opts:v=>v.j.map(k=>[JOK[k].n,()=>{const i=G.jok.findIndex(j=>j.k===k);if(i<0)return T('손님을 돌려보냈어요.');const L=sw80(G.jok[i]),n=L[rnd76(L.length)];G.jok[i]={k:n,x:TH62[0]-1};stashAdd(n);jSortS();sfx.lvl();return T`${JOK[k].n} 대신 ${JOK[n].n}이(가) 왔어요!`}]).concat([[T('거절'),()=>T('손님을 돌려보냈어요.'),1]])}});
const sw80=j=>JKEYS.filter(k=>k!==j.k&&jSlot(k)===jSlot(j.k)&&fam62({k})&&JOK[k].r>=JOK[j.k].r&&!G.jok.some(x=>x.k===k));
{const _r=roll76;roll76=function(){const k=G&&G.vy&&!G.eq&&!G.rem&&!G.deep&&SG80[G.area],id=(G&&G.round)+'.'+(G&&G.area);if(k&&G.sg80!==id&&DL76[k].c80()){G.sg80=id;return Object.assign({k},DL76[k].roll())}return _r.apply(this,arguments)}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(!G||!G.vy||G.rem)return r;const M=[];
  if(G.rp){G.sells+=G.rp.s||0;G.casts+=G.rp.c||0;M.push(G.rp.s?T('아껴 둔 판매 2번이 돌아왔어요!'):T('아껴 둔 캐스팅 6번이 돌아왔어요!'));G.rp=null}
  if(G.ic&&G.day===2){G.net.push(G.ic);G.ic=null;M.push(T('얼음 굴의 물고기가 어망으로 돌아왔어요!'))}
  const W=(G.gw||[]).filter(x=>x.rd<G.round);if(W.length){W.forEach(x=>{const d=mk68(x.s,13,rt79());d.nw=1;G.deck.push(d);if(G.pile)G.pile.unshift(d.id)});G.gw=G.gw.filter(x=>x.rd>=G.round);M.push(T('할머니가 키운 K가 낚시터로 돌아왔어요!'))}
  if(M.length)setTimeout(()=>{if(G&&!G.ended){banner(M[0]);say(M.join(' '));sfx.coin()}},3400);return r}}
/* classes of one window must not stay on the next */
{const _m=modal;modal=function(){$('panel').classList.remove('s73','w73','p68','pn67');return _m.apply(this,arguments)}}
/* V781: point at a set and its gear stands out everywhere on screen; point at gear and its set stands out */
{let cur=null;const inSet=(j,s)=>!!j&&(SET_OF[j.k]===s||(j.im&&j.im[s]>=3)||j.k==='gMix'||JOK[j.k].x83),
 gear=e=>e.dataset.mj!=null?G.jok[+e.dataset.mj]:e.classList.contains('g8c')?G.jok.find(j=>jSlot(j.k)===SLK[[...e.parentNode.children].indexOf(e)]):null,
 clr=()=>document.querySelectorAll('.in81,.un81').forEach(e=>{e.classList.remove('in81','un81');e.style.removeProperty('--in81')}),
 put=(e,on,c)=>{e.classList.add(on?'in81':'un81');if(on)e.style.setProperty('--in81',c)},
 paint=()=>{clr();if(!cur||!G||!G.jok)return;const shop=modalOn(),R=shop?$('panel'):$('game');
  if(cur.s){const c=SETS[cur.s].c;R.querySelectorAll(shop?'[data-mj]':'#shelf .g8c').forEach(e=>{const j=gear(e);if(j||e.classList.contains('g8c'))put(e,inSet(j,cur.s),c)});
   R.querySelectorAll('.tl64.j[data-gk]').forEach(e=>put(e,SET_OF[e.dataset.gk]===cur.s||!!JOK[e.dataset.gk].x83,c))}
  else if(cur.j)R.querySelectorAll('[data-fs]').forEach(e=>{if(inSet(cur.j,e.dataset.fs))put(e,true,SETS[e.dataset.fs].c)})};
 const at=t=>{if(!G||!G.jok||!t||!t.closest)return null;const a=t.closest('#game [data-fs]');if(a)return {s:a.dataset.fs};const b=t.closest('#panel [data-mj],#shelf .g8c'),j=b&&gear(b);return j?{j}:null};
 document.addEventListener('pointerover',e=>{const n=at(e.target);if((n&&cur&&n.s===cur.s&&n.j===cur.j)||(!n&&!cur))return;cur=n;paint();
  /* in the setup window the hint must not cover the gear it talks about */
  const row=n&&n.s&&e.target.closest('.st78'),t=$('ftip'),g=document.querySelector('#panel .gs78');if(row&&t&&g){const G0=$('game').getBoundingClientRect(),k=G0.width/640,r=row.getBoundingClientRect();if(t.getBoundingClientRect().top<g.getBoundingClientRect().bottom)t.style.top=(r.bottom-G0.top)/k+4+'px'}},true);
 document.addEventListener('pointerleave',()=>{cur=null;clr()});
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&cur){cur=null;clr()}},true);
 {const _r=render40;render=render40=function(){const r=_r.apply(this,arguments);if(cur&&cur.s)paint();return r}}
 {const _m=modal;modal=function(){cur=null;clr();return _m.apply(this,arguments)}}}
{const st=document.createElement('style');st.textContent=`#game .un81{opacity:.3!important;filter:saturate(.4)}
#game .in81:not([data-fs]){position:relative;z-index:6;background:color-mix(in srgb,var(--in81) 38%,#fffaf0)!important;box-shadow:0 0 0 2px var(--in81),0 0 8px 3px var(--in81)!important}
#game .g8c.in81{transform:translateY(-3px)}#game #panel .sr.in81,#game #panel .gs78.in81{transform:translateY(-2px)}
#game [data-fs].in81{box-shadow:0 0 0 2px #fff,0 0 7px 2px var(--in81)!important;position:relative;z-index:6}
#set72{flex-wrap:wrap;align-content:flex-start;max-height:180px}#game:has(#ch63) #set72{top:156px!important;max-height:150px}#game #panel .m64{align-items:flex-start}#game #panel .m64 .set7{height:13px;line-height:11px}`;document.head.appendChild(st)}
/* V782: when the same fish can be several hands (gold fish, bent rules), sell them as the hand that fits the order, then as the one worth most */
{const SU=['small','big','long','hard'],C=new Map(),W0=new Map();let force=null,D=null;
 const id=s=>s.map(x=>[x.id,x.r,x.suit,x.wild?1:0,x.m||'',x.pf||0].join()).join(';'),
 all=sel=>{const out=new Set(),W=sel.filter(x=>x.wild),N=sel.filter(x=>!x.wild);let top='hi';
  const see=L=>{const k=ev70(L);out.add(k);if(HR40.indexOf(k)>HR40.indexOf(top))top=k;
   /* the top name hides a family or a run in the same fish: give every fish its own look for one of the two */
   if(k!=='hi'&&k!=='p1'&&k!=='p2'&&k!=='t3'){if(k==='sf'){out.add('fl');out.add('st');return}
    if(k!=='fl'&&fam(L))out.add('fl');if(k!=='st'&&run(L))out.add('st')}};
  const go=(i,acc)=>{if(i>=W.length||i>=2)return see(N.concat(acc,W.slice(2).map(()=>({r:acc[0].r,suit:acc[0].suit}))));
   for(let r=1;r<=13;r++)for(const s of SU)go(i+1,acc.concat([{r,suit:s}]))};go(0,[]);return {top,out}},
 /* same tests as ev70 */
 fam=L=>{const su={};let rn=0;L.forEach(x=>{if(x.m==='rain'){rn++;return}const s=suit72(x.suit);su[s]=(su[s]||0)+1});return rn+Math.max(0,...Object.values(su))>=(G&&G.jok&&setN('shape')>=3?4:5)},
 run=L=>{const gap=G&&G.jok&&hasJ('gSkip')?2:1,rs=[...new Set(L.map(x=>x.r))].sort((a,b)=>a-b);let n=rs.length?1:0,mx=n;for(let i=1;i<rs.length;i++){n=rs[i]-rs[i-1]<=gap?n+1:1;mx=Math.max(mx,n)}return mx>=(G&&G.jok&&setN('run')>=3?4:5)};
 evalHand=function(sel){if(!sel.length)return 'hi';const s=id(sel);if(force&&force.s===s)return force.k;
  if(!G||!G.jok)return all(sel).top;
  let A;if(sel.some(x=>x.wild)){const q=sel.map(x=>[x.r,x.suit,x.wild?1:0,x.m==='rain'?1:0].join()).join(';')+rule78();A=W0.get(q);if(!A){A=all(sel);if(W0.size>4000)W0.clear();W0.set(q,A)}}
  else{const t=ev70(sel);if(sel.length<4||!'k5 k4 fh fl sf'.includes(t))return t;A=all(sel)}
  const {top,out}=A;let best=top;if(out.size<2)return top;
  const cand=[...out].filter(k=>k===top||k==='fl'||k==='st'||(G.od&&odOk(G.od,sel,k)));
  if(cand.length<2||D)return top;
  const key=s+'|'+G.jok.map(j=>j.k+(j.v||0)+(j.e||'')+JSON.stringify(j.im||0)).join()+'|'+JSON.stringify([G.od&&G.od.L,G.odH,G.hl,G.casts,G.rels,G.coins,G.sells]),h=C.get(key);if(h)return h;
  {D=1;const f0=force;try{let bv=null;cand.forEach(k=>{force={s,k};const o=G.od&&odOk(G.od,sel,k)?1:0,v=score40(sel,true).total;if(!bv||o>bv[0]||(o===bv[0]&&(v>bv[1]||(v===bv[1]&&k===top))))bv=[o,v],best=k})}finally{force=f0;D=null}}
  if(C.size>4000)C.clear();C.set(key,best);return best};
 {const _s=sell40;sell40=function(){const r=_s.apply(this,arguments);C.clear();return r}}}
/* V783: secret gear. it is not in any shop until the player opens it with shells, and each piece changes how a sale is built */
const ENG83=['xHeld','xEcho','xSolo','xSet','xTwin','xOne','xMix','xEgg','xLvl','xSac','xGold','xBase','xPlus','xAll','xLast','xGrow'];
/* a secret piece joins every set that is already started */
const st83=J=>J.filter(j=>JOK[j.k]&&JOK[j.k].x83).length;
const own83=()=>META.eng||(META.eng={}),cost83=()=>{const n=Object.keys(own83()).length;return n?12+6*n:0};
{const g=(n,i,s,name,d,cur)=>{JOK[n]={n:name,d,r:2,ic:'paw',s,f:null,x83:1};if(cur)JOK[n].cur=cur;JSLOT[n]=s;GI78[n]=300+i;GN78[n]=name};
 g('xHeld',0,'head',T('어망지기 모자'),T('어망에 남긴 물고기도 값을 더하고, 1마리마다 배율 x1.35'));
 g('xEcho',1,'head',T('메아리 모자'),T('맨 왼쪽 물고기를 4번 더 세요'));
 g('xSolo',2,'chest',T('홑겹 조끼'),T('비어 있는 장비 칸마다 배율 x2'));
 g('xSet',3,'chest',T('가문의 조끼'),T('가장 많이 모은 세트의 장비마다 배율 x1.3'));
 g('xTwin',4,'hand',T('쌍거울 장갑'),T('신발과 낚싯대 효과를 3번 더 일으켜요'));
 g('xOne',5,'hand',T('도장 장갑'),T('팔고 나면 맨 오른쪽 물고기가 맨 왼쪽과 똑같아져요'));
 g('xMix',6,'pants',T('소중대 바지'),T('소·중·대를 한 번에 섞어 팔면 배율 x6'));
 g('xEgg',7,'pants',T('알주머니 바지'),T('팔면 맨 왼쪽이 1마리 늘고, 배율이 +8씩 영영 커져요'),j=>T`지금 배율 +${8*(j.v||0)}`);
 g('xLvl',8,'shoes',T('족보 등산화'),T('팔 때마다 그 족보의 레벨이 2 올라가요'));
 g('xSac',9,'shoes',T('작별의 장화'),T('팔면 맨 오른쪽이 떠나고, 배율이 x0.4씩 영영 커져요'),j=>T`지금 x${+(1+.4*(j.v||0)).toFixed(2)}`);
 g('xGold',10,'rod',T('연금술 낚싯대'),T('첫 판매의 맨 왼쪽이 황금으로 변해요. 황금을 팔면 배율 x2'));
 g('xBase',11,'rod',T('저울 낚싯대'),T('판매 값 100마다 배율 x1.25 (10번까지)'));
 g('xPlus',12,'reel',T('톱니 릴'),T('배율 +를 준 다른 장비마다 배율 x1.6'));
 g('xAll',13,'reel',T('되감기 릴'),T('판 물고기를 2번 더 세요. 대신 캐스팅 -2'));
 g('xLast',14,'line',T('배수진 낚싯줄'),T('남은 판매를 한 번에 다 써요. 더 쓴 판매마다 배율 x4'));
 g('xGrow',15,'line',T('눈덩이 낚싯줄'),T('바로 전보다 비싸게 팔 때마다 배율이 x0.5씩 영영 커져요'),j=>T`지금 x${+(1+.5*(j.v||0)).toFixed(2)}`)}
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
{const _r=rollJs;rollJs=function(n){const L=_r.apply(this,arguments);if(!G||!G.v71||n<3||(!U4('sec')&&Math.random()>.55))return L;const P=ENG83.filter(k=>own83()[k]&&!hasJ(k)&&!L.includes(k));if(!P.length)return L;const k=P[rnd76(P.length)],i=L.findIndex(q=>jSlot(q)===jSlot(k));L[i<0?rnd76(L.length):i]=k;return L}}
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
/* V784: the growth tree keeps few steps, and each one is felt; everything spent on the old one comes back */
{const old={};TREE.forEach(t=>old[t.id]=t.c||0);
 const N=(id,p,c,ic,n,d,u)=>({id,p,c,ic,n,d,u,k:null,x:0,y:0});
 TREE.length=0;for(const k in TRI)delete TRI[k];
 TREE.push({id:'r',k:null,c:0,ic:10,n:T('첫 낚시'),d:''},
 N('A1','r',8,2,T('아빠의 낚싯대'),T('낚싯대 +2에 감는 힘 +10%로 시작'),{rod:2,rpow:2}),
 N('A2','A1',20,15,T('밝은 눈'),T('물속 카드 +2장'),{water:2}),
 N('A3','A2',35,7,T('물속을 꿰뚫는 눈'),T('물속 카드 왼쪽 2장의 숫자가 보여요'),{lens:2}),
 N('A4','A3',60,13,T('한 번 더!'),T('장날마다 판매 +1번'),{sell:1}),
 N('B1','r',6,1,T('든든한 비상금'),T('시작 코인 +6'),{coin:2}),
 N('B2','B1',15,13,T('단골 장터'),T('장날을 마칠 때 코인 +3'),{pay:3}),
 N('B3','B2',30,7,T('큰 가게'),T('가게 장비 진열 +2칸'),{shop:2}),
 N('B4','B3',50,6,T('비법 상인'),T('열어 둔 비법 장비가 가게마다 꼭 1개 나와요'),{sec:1}),
 N('C1','r',10,8,T('창고 1칸'),T('창고 장비 1개를 끼고 출발'),{carry:1}),
 N('C2','C1',25,8,T('창고 2칸'),T('창고 장비 2개를 끼고 출발'),{carry:1}),
 N('C3','C2',45,8,T('창고 3칸'),T('창고 장비 3개를 끼고 출발'),{carry:1}),
 N('C4','C3',60,10,T('가문의 비결'),T('끼고 있는 세트마다 1개 더 낀 걸로 쳐요'),{set:1}),
 N('D1','r',8,4,T('너그러운 마음'),T('장날마다 놓아주기 +2번'),{rel:2}),
 N('D2','D1',18,5,T('새벽 낚시'),T('장날마다 캐스팅 +2번'),{cast:2}),
 N('D3','D2',35,14,T('공사 단골'),T('낚시터 공사가 1코인 싸고 물고기를 더 많이 바꿔요'),{pack:1,repick:1}),
 N('D4','D3',55,9,T('족보 달인'),T('모든 족보를 Lv3으로 시작'),{hl:2}),
 N('E1','r',8,11,T('미끼 주머니'),T('미끼 칸 +1, 미끼 2개를 들고 출발'),{bstart:1,bslot:1}),
 N('E2','E1',20,3,T('야무진 바늘'),T('미끼를 캐스팅 2번 더, 섞은 미끼는 2번 더 써요'),{bcast:2,bmix:1}),
 N('E3','E2',30,9,T('주문 전문가'),T('주문을 맞추면 캐스팅 +1, 코인 +1'),{ocast:1,ocoin:1,hag:1}),
 N('E4','E3',50,6,T('입소문'),T('맞춘 주문의 배율이 0.9 더 커져요'),{omul:3,reg:1,osave:1}));
 TREE.forEach(t=>TRI[t.id]=t);
 {const _t=treeSync;treeSync=function(){_t.apply(this,arguments);const u=META.up4||{};TREE.forEach(t=>{if(t.u&&tOwn(t.id))for(const k in t.u)u[k]=(u[k]||0)+t.u[k]});META.up4=u;CMAX=3+(u.bslot||0);for(const k in HB79){const C=CONS[k];if(!C||!C.d87)continue;const w=T('다음 6번 동안');C.d=C.d87.replace(w,w.replace('6',6+(u.bcast||0)))}}}
 if(!META.t84){let b=0;for(const id in (META.tree||{}))b+=old[id]||0;META.tree={};META.t84=1;if(b){META.shells=(META.shells||0)+b;META.t84b=b}treeSync();saveMeta()}else treeSync()}
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(META.t84b&&Object.keys(META.tree||{}).length){META.t84b=0;saveMeta()}if(G&&U4('hl')){for(const k in HANDS)G.hl[k]=hlv(k)+U4('hl');render()}return r}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.v71&&U4('sell'))G.sells+=U4('sell');return r}}
treeHTML=function(){const R=[['A',T('낚시')],['B',T('장사')],['C',T('장비')],['D',T('낚시터')],['E',T('미끼')]];
 return `<div class="tr84">${R.map(([q,n])=>`<b class="h84">${n}</b>`+[1,2,3,4].map(i=>{const t=TRI[q+i],own=tOwn(t.id),rd=!own&&tOwn(t.p);return `<button data-tn="${t.id}" class="n84 ${own?'own':rd?META.shells>=t.c?'ok':'rd':'no84'}"><span><b>${t.n}</b><small>${t.d}</small></span>${own?'':`<em>${t.c}</em>`}</button>`}).join('')).join('')}</div>`};
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments);if(TAB75==='tree'){const f=$('modal').querySelector('.ft75>div');if(f){const p=f.querySelector('p');if(META.t84b&&p)p.textContent=T`나무를 새로 심고, 전에 쓴 조개 ${META.t84b}개를 모두 돌려줬어요.`;if(TUNDO.length){const c=$('modal').querySelector('.pc75');(c||f).insertAdjacentHTML('afterend',undoB());if(c)c.style.display='none';$('tUndo').onclick=()=>{const id=TUNDO.pop();if(!id||!META.tree[id])return treeRe();delete META.tree[id];META.shells+=TRI[id].c;treeSync();saveMeta();sfx.plop();treeRe()}}}}return r}}
{const st=document.createElement('style');st.textContent=`.tr84{display:grid;grid-template-columns:44px repeat(4,1fr);grid-auto-rows:44px;gap:4px 8px;align-items:stretch}#game .tr84 .h84{font:400 14px/44px 'Galmuri14',sans-serif;color:#7a3a1c}
#game .tr84 .n84{position:relative;display:flex;align-items:center;gap:4px;text-align:left;background:#fffaf0;border:1px solid #dcc49a;box-shadow:none;border-radius:0;padding:1px 4px 1px 6px;min-height:0;min-width:0;height:44px;color:#4a2c1a;transform:none}#game .tr84 .n84 span{display:flex;flex-direction:column;min-width:0;flex:1}
#game .tr84 .n84 b{font:10px/13px 'Galmuri11B',sans-serif;color:#7a3a1c;white-space:nowrap}#game .tr84 .n84 small{font:9px/11px 'Galmuri9',sans-serif;color:#5a3a22;white-space:normal;word-break:keep-all}#game .tr84 .n84 em{position:absolute;right:0;top:0;font:normal 9px/12px 'Galmuri9',sans-serif;background:#6a4a30;color:#fff;padding:0 3px}
#game .tr84 .own{background:#dcefc8;border-color:#6aa84f}#game .tr84 .ok{background:#fff3c4;border-color:#d9a400}#game .tr84 .ok em{background:#c0561f}#game .tr84 .no84{background:#e6dac4}#game .tr84 .no84>*{opacity:.6}#game .tr84 .n84+.n84::before{content:'';position:absolute;left:-9px;top:21px;width:8px;height:2px;background:#b99a6a}#game .tr84 .n84.own::before,#game .tr84 .n84.ok::before,#game .tr84 .n84.rd::before{background:#6aa84f!important}
#game .ft75 #tUndo{font:10px/14px 'Galmuri11',sans-serif;min-height:0;padding:1px 6px;margin:0}
#game.en57 .tr84 .h84,.en57 .tr84 .h84{font-size:11px!important}#game .tr84 .n84 .pic{flex:none}`;document.head.appendChild(st)}
/* V785: the first trip opens one thing at a time. Stage 0 = first market day: catch, sell, gear. 1 = second day: pond works, reward. 2 = first lord day: baits, number change. 9 = everything (any later spot or trip) */
function nv85(){return !G||(META.runs||0)>0||G.round||G.final||G.deep||!G.v71?9:G.day}
STORY.intro=T('치즈의 아빠는 전설의 물고기를 낚겠다며 <em>빚</em>만 남기고 떠났어요. 치즈는 아빠의 낡은 낚싯대를 들었어요. 물고기를 팔아 빚을 갚으면서 <em>아빠를 따라가요.</em>');
{const _s=scenes75;scenes75=function(t,h){return h===STORY.intro?[['art/st3.webp','start']]:_s.apply(this,arguments)}}
function how85(back){const w=document.querySelector('#shl40 .fc'),c=(G.shc||[]).find(x=>!x.wild)||G.shc[0],K=Object.keys(SUITS).filter(k=>k!==c.suit),pr=[c,Object.assign({},c,{suit:K[0]})].map(x=>cardHTML(x)).join(''),
  P=[[T('낚아요'),w?w.outerHTML.replace(/ (style="[^"]*(left|top):[^"]*"|data-\w+="[^"]*"|id="[^"]*")/g,m=>/^ style/.test(m)?m.replace(/(left|top):[^;"]*;?/g,''):''):'',T('물속 카드를 누르면 낚여요')],
   [T('모아서 팔아요'),pr,T('숫자나 모양을 맞춰 팔면 점수가 커요')],
   [T('장비를 사요'),['gLowR','gLowB'].map(k=>jicon(k,44)).join(''),T('번 코인으로 장비를 사면 점수가 훨씬 커져요')]];
  modal(`<div class="w85"><h2>${T('이렇게 해요')}</h2><div class="r85">${P.map((p,i)=>`<div><b><i>${i+1}</i>${p[0]}</b><span>${p[1]}</span><p>${p[2]}</p></div>`).join('')}</div><p class="g85">${T`오늘 목표 <b>${n57(target())}점</b>을 넘기면 다음 장날로 가요`}</p><button class="go" id="gOk">${T('낚시 시작')}</button></div>`);
  $('panel').querySelectorAll('.r85 button').forEach(b=>{b.tabIndex=-1});$('gOk').onclick=()=>back?back():closeModal()}
{const _g=guide40;guide40=function(back,tab){if(!tab&&nv85()===0&&!G.g85&&!G.sold&&!G.net.length){G.g85=1;return how85(back)}return _g.apply(this,arguments)};guide=guide40}
{const _t=tabs78;tabs78=function(){const n=nv85(),h=_t.apply(this,arguments);if(n>2)return h;const off=[n>0||G.jok.length?'':'s',n>1?'':'d','m','e'].filter(Boolean);return h.replace(/<button data-t78="(\w)".*?<\/button>/g,(m,k)=>off.includes(k)&&TAB78!==k?'':m)}}
{const _t=tip40;tip40=function(){return nv85()<2&&G.net.length?'':_t.apply(this,arguments)}}
{const _c=checkDay40;checkDay40=function(){if(G&&nv85()===0)G.bxp=0;return _c.apply(this,arguments)}}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G)return;const n=nv85(),g=$('game').classList;g.toggle('a85',n===0);g.toggle('b85',n===1);g.toggle('c85',n===0&&!G.net.length&&!G.sold&&phase==='idle');g.toggle('s85',n===0&&!G.sold&&(G.sel||[]).length>1)}}
/* gear in the first two shops only speaks about fish and hands the player already knows */
const NO85=LANG==='en'?/pond|pack|feel|coin|interest|work|releas|★|order|spot|bait|cast|sale|shop|care|day|gold|glass|rainbow|legend|facilit|changed|next slot|every set|species/i:/낚시터|꾸러미|손맛|코인|이자|공사|놓아|★|주문|어장|미끼|판매|캐스팅|상점|손질|가게|장날|오늘|무지개|전설|유리|황금|금 |방생|바꾼|다음 칸|세트마다|종마다/;
const ok85=k=>!!JOK[k]&&!NO85.test(String(JOK[k].d).replace(/<[^>]+>/g,''))&&(JOK[k].r||0)<3;
{const _j=rollJs;rollJs=function(){let L=_j.apply(this,arguments);if(nv85()>1||!Array.isArray(L))return L;const P=JKEYS.filter(k=>ok85(k)&&!G.jok.some(j=>j.k===k));L=L.slice();
  L.forEach((k,i)=>{if(!k||ok85(k))return;const has=new Set(L.filter((_,n)=>n!==i)),sl=new Set([...has].map(jSlot)),q=P.filter(x=>!has.has(x)&&!sl.has(jSlot(x)));if(q.length)L[i]=q[Math.random()*q.length|0]});return L}}
/* the shop grows the same way: gear, then pond works, then the rest */
{const _i=items64;items64=function(){const n=nv85(),L=_i.apply(this,arguments);return n>1?L:L.filter(x=>x.t==='j'||n&&x.t==='w')}}
{const _t=tidy64;tidy64=function(){_t.apply(this,arguments);const n=nv85(),V=$('panel').querySelector('.vw64');if(!V||n>1)return;V.classList.add(n?'t85':'q85');
  if(!n)V.querySelector('.m64').insertAdjacentHTML('beforebegin',`<p class="p85">${T('장비는 끼고 있으면 팔 때마다 저절로 힘을 써요. 8칸을 채우며 서로 맞는 장비를 찾아요.')}</p>`)}}
{const st=document.createElement('style');st.textContent=`#game.a85 :is(#items,#adj40,#xp74,#dkBtn,.dpl,.dpr),#game.b85 :is(#items,#adj40){display:none!important}
#game.c85 #shl40 .fc{animation:gl85 1.1s ease-in-out infinite alternate}#game.s85 #sell40{animation:gl85 .7s ease-in-out infinite alternate}@keyframes gl85{from{box-shadow:0 0 0 0 #ffe14d00}to{box-shadow:0 0 0 3px #ffe14d,0 0 12px 2px #ffe14daa}}
.w85{display:flex;flex-direction:column;align-items:center;gap:8px}#game .w85 h2{margin:0}.r85{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}.r85>div{background:#fffaf0;border:2px solid #c9ae84;padding:6px;display:flex;flex-direction:column;align-items:center;gap:6px}
#game .r85>div>b{font:400 14px/18px 'Galmuri14',sans-serif;color:#7a3a1c;display:flex;gap:5px;align-items:center}#game .r85>div>b>i{font:normal 10px/16px 'Galmuri11B',sans-serif;width:16px;height:16px;text-align:center;background:#c0561f;color:#fff}.r85>div>span{height:88px;display:flex;align-items:center;justify-content:center;gap:6px}#game .r85 .fc{position:relative!important;left:auto!important;top:auto!important;transform:none!important;animation:none!important;pointer-events:none;opacity:1!important}
.s75 .dots i:only-child{display:none}.r85>div>span>*{zoom:1.35}#game .r85 .fc.hb .bn{position:absolute!important;left:3px!important;top:2px!important;margin:0!important}#game .r85 .fc.hb .sil{margin-top:16px!important}#game #panel .r85 p{margin:0!important;font:11px/15px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;text-align:center;word-break:keep-all;text-wrap:balance;min-height:30px}#game #panel .g85{margin:0!important;font:12px/16px 'Galmuri11',sans-serif!important;color:#4a2c1a!important}#game #panel .g85 b{color:#c0561f}
#game .q85 :is(.h64,.gw68,.ph68){display:none!important}#game #panel .q85 .gj68 .tl64{height:196px!important}#game #panel .q85 .tp64{height:52px!important}#game #panel .q85 .tp64>*{zoom:1.6}#game #panel .q85 .tl64>b{font-size:12px;line-height:16px;height:18px}#game #panel .q85 .tl64 p{font-size:11px!important;line-height:14px!important}#game #panel .q85 .b68{height:20px!important}
#game #panel .p85{margin:4px 0!important;font:11px/16px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;text-align:center!important}
#game .t85 :is(.h64,.gw68){grid-template-columns:repeat(3,minmax(0,1fr))!important}#game .t85 .h64>h3:not(:first-child){display:none}#game .t85 .h64>h3{grid-column:1/-1!important}`;document.head.appendChild(st)}
/* V786: gear makes hands too. The set colors of the worn gear form a pattern (pairs, trios, all different...), and the best pattern multiplies every sale. Secret gear is a joker. */
const GH86=[['p2',[2,2],1.2,T('두 쌍 차림'),T('두 세트를 2개씩')],['p3',[2,2,2],1.6,T('세 쌍 차림'),T('세 세트를 2개씩')],['t2',[3,3],1.8,T('세 개씩 차림'),T('두 세트를 3개씩')],['c6',6,2,T('여섯 빛깔'),T('서로 다른 세트 6가지')],
 ['p4',[2,2,2,2],2.5,T('네 쌍 차림'),T('네 세트를 2개씩')],['q2',[4,4],3.5,T('반반 차림'),T('두 세트를 4개씩')],['c8',8,4,T('여덟 빛깔'),T('서로 다른 세트 8가지')],['s6',[6],5,T('한 벌 차림'),T('한 세트를 6개')]].map(a=>({k:a[0],p:a[1],x:a[2],n:a[3],d:a[4]}));
function gh86(J){J=J||(G&&G.jok)||[];const m={};let w=0;for(const j of J){const q=JOK[j.k];if(q&&q.x83)w++;else{const s=SET_OF[j.k];if(s)m[s]=(m[s]||0)+1}}
 const c=Object.values(m).sort((a,b)=>b-a);for(let i=GH86.length-1;i>=0;i--){const h=GH86[i];if(ms86(h,c,w)<=0)return h}return null}
function ms86(h,c,w){return (typeof h.p==='number'?h.p-c.length:h.p.reduce((s,v,i)=>s+Math.max(0,v-(c[i]||0)),0))-w}
{const _e=evo62;evo62=function(sel,k,C,M,S){[C,M]=_e(sel,k,C,M,S);if(sel.length){const h=gh86();if(h){M=+(M*h.x).toFixed(2);S.push({k:'r',gh:h.k,n:h.n+' x'+h.x,C,M})}}return [C,M]}}
/* the pattern page, next to the setup page */
function pt86(h){const P=['#d85a86','#3f7fd0','#4f9a46','#d9a400','#9150c8','#1f9aa8','#c8761c','#5f8a8f'],L=typeof h.p==='number'?Array.from({length:h.p},(_,i)=>i):h.p.flatMap((n,i)=>Array(n).fill(i));return `<span class="pt86">${Array.from({length:8},(_,i)=>`<i style="${L[i]==null?'':'background:'+P[L[i]]+';border-color:#4a2c1a'}"></i>`).join('')}</span>`}
function ghHTML86(){const m={};let w=0;G.jok.forEach(j=>{if(JOK[j.k]&&JOK[j.k].x83)w++;else{const s=SET_OF[j.k];if(s)m[s]=(m[s]||0)+1}});const K=Object.keys(m).sort((a,b)=>m[b]-m[a]),c=K.map(k=>m[k]),h=gh86();
 return `<div class="gh86"><p>${T('물고기처럼 장비도 족보가 돼요. 낀 장비의 세트 색으로 만들고, 가장 높은 하나가 모든 판매에 곱해져요.')}${ENG83.some(k=>own83()[k])?' '+T('비법 장비는 어떤 세트로도 쳐요.'):''}</p>
 <div class="nw86"><b>${T('지금')}</b>${K.map(k=>`<span class="set7" style="--sc7:${SETS[k].c}">${SETS[k].n} ${m[k]}</span>`).join('')}${w?`<span class="set7" style="--sc7:#8a5a00">${T('비법')} ${w}</span>`:''}${K.length||w?'':`<small>${T('아직 낀 장비가 없어요')}</small>`}</div>
 ${GH86.map(q=>{const l=ms86(q,c,w);return `<div class="rw86${q===h?' on':''}">${pt86(q)}<b>${q.n}</b><small>${q.d}${(META.ghD||{})[q.k]?'':`<em>${T('처음 만들면 조개 +3')}</em>`}</small><u>${l<=0?q===h?T('적용 중'):T('완성'):T`${l}개 더`}</u><em>x${q.x}</em></div>`}).join('')}</div>`}
/* HUD: a plate on the gear shelf; shop: a chip beside the worn gear, and a line on the piece that would lift the pattern */
const chip86=h=>`<span class="ch86" data-tip="${qa(T('장비 족보')+': '+h.n)}|${qa(h.d+' · '+T('모든 판매의 배율')+' x'+h.x)}||">${h.n} x${h.x}</span>`;
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71)return;let B=$('gh86');if(!B){$('stage').insertAdjacentHTML('beforeend','<div id="gh86"></div>');B=$('gh86')}const h=gh86(),t=h?chip86(h):'';if(B._t!==t){B._t=t;B.innerHTML=t}}}
let LH86=null;
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments),V=$('panel').querySelector('.vw64');if(!V||!G.shop)return r;const h=gh86(),m=V.querySelector('.m64'),x=h?h.x:0;
 if(h&&m&&!m.querySelector('.ch86')){const g=m.querySelector('.gear8'),z=[...m.children].find(e=>e!==g&&e.querySelector('.set7'));if(z)z.insertAdjacentHTML('afterbegin',chip86(h));else g.insertAdjacentHTML('afterend',chip86(h));if(LH86&&LH86.g===G&&LH86.x<x){m.querySelector('.ch86').classList.add('up86');shop88(h)}}
 LH86={g:G,x};
 V.querySelectorAll('.tl64.j[data-gk]').forEach(b=>{if(b.querySelector('.to86'))return;const k=b.dataset.gk,s=jSlot(k),n=gh86(G.jok.filter(j=>jSlot(j.k)!==s).concat({k}));if(n&&n.x>x){const p=b.querySelector('p');if(p)p.insertAdjacentHTML('afterend',`<span class="to86">${n.n} x${n.x}</span>`);if(p){let z=9.5;p.style.cssText='';while(z>(LANG==='en'?6.5:7.5)&&p.scrollHeight>p.clientHeight+1)p.style.cssText=`font-size:${z-=.5}px!important;line-height:${Math.round(z+1.5)}px!important`}}});return r}}
{const _t=tabs78;tabs78=function(){const h=_t.apply(this,arguments);return nv85()>1?h:h.replace(/<button data-t78="g".*?<\/button>/,'')}}
{const st=document.createElement('style');st.textContent=`#gh86{position:absolute;left:187px;width:266px;top:53px;text-align:center;z-index:6;pointer-events:none}#game:is(.ttl,:has(#cine71)) #gh86{visibility:hidden}
#game .ch86{display:inline-block;pointer-events:auto;font:10px/12px 'Galmuri11',sans-serif;color:#3a2010;background:#ffd05a;border:1px solid #7a3a1c;padding:0 6px;white-space:nowrap;cursor:help}#game #panel .m64 .ch86{flex:none!important;height:13px;line-height:11px;box-sizing:border-box}#game .ch86.up86{animation:up83 .6s 2}
#game .to86{flex:none;width:100%;box-sizing:border-box;font:9px/12px 'Galmuri9',sans-serif;color:#3a2010;background:#ffe08a;text-align:center;white-space:nowrap;overflow:hidden}
.gh86{display:flex;flex-direction:column;gap:3px}#game .gh86>p{margin:0;font:10px/14px 'Galmuri9',sans-serif;color:#4a2c1a;word-break:keep-all}.nw86{display:flex;align-items:center;gap:4px;height:18px}#game .nw86 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#7a3a1c}#game .nw86 small{font:10px/14px 'Galmuri9',sans-serif;color:#8a6a4a}
.rw86{display:grid;grid-template-columns:124px 96px 1fr 60px 44px;align-items:center;gap:8px;height:23px;padding:0 8px;background:#fffaf0;border:1px solid #dcc49a;box-sizing:border-box}.rw86.on{background:#fff3c4;border-color:#d9a400}#game .rw86 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#7a3a1c;white-space:nowrap}#game .rw86 small,#game .rw86 u{font:10px/14px 'Galmuri9',sans-serif;color:#5a3a22;text-decoration:none;white-space:nowrap}#game .rw86 u{text-align:right;color:#8a6a4a}#game .rw86.on u{color:#2f7a42}#game .rw86 em{font:normal 14px/18px 'Galmuri14',sans-serif;color:#c0392b;text-align:right}
.pt86{display:flex;gap:2px}.pt86 i{width:12px;height:12px;border:1px dashed #d0b890;box-sizing:border-box}.pt86 i[style*=background]{border-style:solid}#game .tb78 button{padding-left:6px!important;padding-right:6px!important}`;document.head.appendChild(st)}
/* V787: on a lord's day nothing is written over anything else. News hides the lord panel for a moment, and the lord's own messages sit beside it */
{const _l=lbSay;lbSay=function(t,c){return _l(String(t).replace(/\d{4,}/g,n=>(+n).toLocaleString('en-US')),c)}}
{let tm=0;const _b=banner;banner=function(){const r=_b.apply(this,arguments),g=$('game');g.classList.add('bn87');clearTimeout(tm);tm=setTimeout(()=>g.classList.remove('bn87'),1700);return r}}
{const st=document.createElement('style');st.textContent=`#lb77{transition:opacity .15s}#game:is(.bn87,:has(#en85)) #lb77{opacity:0}#game:has(#en85) #banner{visibility:hidden}#en85{background:#fff6dc;max-width:396px}#game .banner{max-width:400px;box-sizing:border-box;white-space:normal;word-break:keep-all;width:max-content;text-align:center}#game.bn87 #lbs77{visibility:hidden}#game:has(#lb77:not([style*="none"])) #en85{top:138px}
#lbs77{left:548px;top:138px;width:88px;box-sizing:border-box;transform:none;white-space:normal;word-break:keep-all;text-align:center;font:12px/16px 'Galmuri11B',sans-serif;padding:4px 3px}
.bm62{-webkit-mask:linear-gradient(90deg,#0000,#000 35%,#000 65%,#0000);mask:linear-gradient(90deg,#0000,#000 35%,#000 65%,#0000)}#game .eg62 em{left:calc(50% + 60px);top:30px;bottom:auto;transform:none}#game .eo62.off:has(>:nth-child(2):last-child) button.pk{transition:translate .35s ease-out!important}#game .eo62.off:has(>:nth-child(2):last-child) button.pk:first-child{translate:calc(50% + 5px)!important}#game .eo62.off:has(>:nth-child(2):last-child) button.pk:last-child{translate:calc(-50% - 5px)!important}#game .eo62 button.pk>u{visibility:hidden}#game.en87 #en85{padding:3px 10px;top:136px}#game.en87 #en85 p{font-size:10px;line-height:12px}#game.en87 #lbs77{font-size:10px;line-height:12px}`;if(LANG==='en')$('game').classList.add('en87');document.head.appendChild(st)}
/* V788: the moment a gear hand is made (shop) and the moment it multiplies (sale). First time each one is made: 3 shells */
function mem88(h){const m={},w=[];G.jok.forEach((j,i)=>{if(JOK[j.k]&&JOK[j.k].x83)w.push(i);else{const s=SET_OF[j.k];if(s)(m[s]=m[s]||[]).push(i)}});const K=Object.keys(m).sort((a,b)=>m[b].length-m[a].length),out=[];
 const P=typeof h.p==='number'?Array(h.p).fill(1):h.p;P.forEach((n,g)=>{for(let q=0;q<n;q++){const a=m[K[g]],i=a&&q<a.length?a[q]:w.shift();if(i!=null)out.push([i,K[g]?SETS[K[g]].c:'#d9a400'])}});return out}
function dis88(h){const D=META.ghD||(META.ghD={});if(D[h.k])return 0;D[h.k]=1;META.shells=(META.shells||0)+3;saveMeta();return 3}
/* sale: the pieces of the pattern light up one after another, then the plate is stamped on */
function sale88(k){const h=GH86.find(q=>q.k===k),R=document.querySelector('#panel .srel');if(!h||!R)return;const nw=dis88(h);const L=mem88(h),st=Math.min(60,360/L.length);
 L.forEach(([i,c],n)=>setTimeout(()=>{const e=$('sj'+i);if(!e)return;e.style.setProperty('--c88',c);e.classList.add('l88');tone(392*2**([0,2,4,5,7,9,11,12][n]/12),.07,'square',.05)},n*st));
 setTimeout(()=>{if(!R.isConnected)return;R.insertAdjacentHTML('beforeend',`<b class="p88">${h.n} <u>x${h.x}</u>${nw?` <i>${T('처음 만들었어요!')} ${micon(0,14)} +${nw}</i>`:''}</b>`);rec('stamp',.7);if(h.x>=2)shake()},L.length*st+30)}
/* shop: a short show over everything, it blocks nothing */
function shop88(h){const o=$('gs88');if(o)o.remove();const n=dis88(h),L=mem88(h),D=document.createElement('div');D.id='gs88';
 D.innerHTML=`<div class="b88"><small>${T('장비 족보')}</small><div class="r88">${L.map(([i,c],q)=>`<span style="--c88:${c};animation-delay:${.12+q*.07}s">${jicon(G.jok[i].k,30)}</span>`).join('')}</div><b style="animation-delay:${.2+L.length*.07}s">${h.n}! <u>x${h.x}</u></b>${n?`<p>${T('처음 만들었어요!')} ${micon(0,14)} +${n}</p>`:''}</div>`;$('game').append(D);
 L.forEach((_,q)=>setTimeout(()=>tone(392*2**([0,2,4,5,7,9,11,12][q]/12),.08,'square',.05),120+q*70));setTimeout(()=>{if(D.isConnected){rec(h.x>=2.5?'bigstamp':'stamp',.8);shake();if(h.x>=2)rec('cheer',.35)}},220+L.length*70);
 setTimeout(()=>D.classList.add('out'),n?2300:1800);setTimeout(()=>D.remove(),n?2550:2050)}
{const st=document.createElement('style');st.textContent=`#game .srel{position:relative}#game .srel span.fire em{animation:rem88 1.1s}@keyframes rem88{0%{opacity:0;top:24px}20%,70%{opacity:1;top:32px}100%{opacity:0;top:32px}}#game .srel span.l88 em{display:none}#game .srel span.l88{background:color-mix(in srgb,var(--c88) 45%,#fffaf0);box-shadow:0 0 0 2px var(--c88);animation:l88 .25s}@keyframes l88{40%{transform:translateY(-6px) scale(1.18)}}
#game .p88{position:absolute;left:50%;top:calc(100% + 5px);transform:translateX(-50%);font:400 15px/20px 'Galmuri14',sans-serif;color:#3a2010;background:#ffd05a;border:2px solid #7a3a1c;padding:1px 12px;white-space:nowrap;z-index:5;animation:p88 .3s cubic-bezier(.2,1.6,.4,1),q88 .3s 1.1s forwards}#game .p88 i{font-style:normal;vertical-align:middle}#game .p88>i{font:10px/14px 'Galmuri9',sans-serif}#game .p88 u,#gs88 u{text-decoration:none;color:#c0392b}@keyframes p88{from{transform:translateX(-50%) scale(2.4);opacity:0}}@keyframes q88{to{opacity:0}}
#gs88{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;pointer-events:none;background:#140c08a8;animation:mx84b .15s}#gs88.out{opacity:0;transition:opacity .22s}#gs88 .b88{display:flex;flex-direction:column;align-items:center;gap:8px;background:#2a1a10;border:3px solid #ffd05a;padding:12px 24px 14px}#gs88 small{font:11px/14px 'Galmuri11',sans-serif;color:#ffe08a}.r88{display:flex;gap:5px}
.r88 span{width:38px;height:38px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c88) 40%,#fffaf0);border:2px solid var(--c88);box-sizing:border-box;animation:r88 .3s cubic-bezier(.2,1.7,.4,1) backwards}@keyframes r88{from{transform:translateY(-22px) scale(.4);opacity:0}}#gs88 b{font:400 26px/32px 'Galmuri14',sans-serif;color:#fff6dc;white-space:nowrap;animation:b88 .35s cubic-bezier(.2,1.6,.4,1) backwards}#gs88 u{color:#ffb03a}@keyframes b88{from{transform:scale(2.6);opacity:0}}#gs88 p{margin:0;font:11px/16px 'Galmuri11',sans-serif;color:#ffe08a;display:flex;gap:3px;align-items:center}
#game .rw86 small em{font:normal 9px/14px 'Galmuri9',sans-serif;color:#b0702a;margin-left:8px}`;document.head.appendChild(st)}
/* V789: 13 pieces so that every set can fill all 8 slots. Most of them look at the whole hand (order, sum, neighbours, leftovers), not at one number range */
{const L=c=>c.base||c.sel,N=c=>L(c).filter(x=>!x.wild),cnt=c=>{const m={};N(c).forEach(x=>m[x.r]=(m[x.r]||0)+1);return Object.values(m)},sum=c=>N(c).reduce((s,x)=>s+Math.min(10,x.r),0),X=(b,n)=>n>0?['x',+(b**n).toFixed(2)]:0,P=(b,n)=>n>0?['m',b*n]:0;
 const g=(n,i,slot,set,name,d,r,f,cur)=>{JOK[n]={n:name,d,r,ic:'paw',s:slot,f};if(cur)JOK[n].cur=cur;JSLOT[n]=slot;JKEYS.push(n);GI78[n]=400+i;GN78[n]=name;SET_OF[n]=set;SETS[set].k.push(n)};
 g('nPairC',0,'chest','pair',T('단짝 조끼'),T('같은 숫자가 모인 묶음마다 배율 x1.5'),1,c=>X(1.5,cnt(c).filter(v=>v>1).length));
 g('nRunC',1,'chest','run',T('사다리 조끼'),T('숫자가 1 차이 나는 이웃마다 배율 +4'),0,c=>{const s=new Set(N(c).map(x=>x.r));return P(4,[...s].filter(r=>s.has(r+1)).length)});
 g('nRoyC',2,'chest','royal',T('왕실 예복'),T('J, Q, K 중 판 종류마다 배율 x1.4'),1,c=>X(1.4,new Set(N(c).filter(isF72).map(x=>x.r)).size));
 g('nLowC',3,'chest','low',T('꼬마 앞치마'),T('판 숫자의 합이 15 이하면 배율 x2'),1,c=>N(c).length&&sum(c)<=15?['x',2]:0);
 g('nPairS',4,'shoes','pair',T('짝맞춤 운동화'),T('맨 왼쪽과 맨 오른쪽의 숫자가 같으면 배율 x2'),1,c=>{const a=L(c);return a.length>1&&!a[0].wild&&a[0].r===a[a.length-1].r?['x',2]:0});
 g('nRoyS',5,'shoes','royal',T('행진 장화'),T('J·Q·K와 숫자 1~4를 같이 팔면 배율 x2.5'),2,c=>N(c).some(isF72)&&N(c).some(x=>x.r<5)?['x',2.5]:0);
 g('nShH',6,'hand','shape',T('물감 장갑'),T('맨 왼쪽과 같은 모양인 물고기마다 배율 +3'),0,c=>{const a=L(c);return a[0]&&!a[0].wild?P(3,N(c).filter(x=>x!==a[0]&&x.suit===a[0].suit).length):0});
 g('nTrH',7,'hand','trade',T('주판 장갑'),T('판 숫자의 합이 5의 배수면 배율 x2 (J·Q·K는 10)'),1,c=>N(c).length&&sum(c)%5===0?['x',2]:0);
 g('nTrT',8,'head','trade',T('상인 모자'),T('가진 코인 10개마다 배율 x1.2 (5번까지)'),1,()=>X(1.2,Math.min(5,Math.floor(G.coins/10))));
 g('nPairD',9,'rod','pair',T('쌍둥이 찌 낚싯대'),T('짝이 없는 숫자마다 배율 +4'),0,c=>P(4,cnt(c).filter(v=>v===1).length));
 g('nFrD',10,'rod','free',T('빈 어망 낚싯대'),T('어망에 물고기를 남기지 않고 팔면 배율 x2'),1,c=>held73(L(c)).length?0:['x',2]);
 g('nShR',11,'reel','shape',T('무지갯빛 릴'),T('판 모양이 딱 2가지면 배율 x2'),1,c=>new Set(N(c).map(x=>x.suit)).size===2?['x',2]:0);
 g('nFrL',12,'line','free',T('풀어 주는 낚싯줄'),T('오늘 놓아준 물고기마다 배율 +4'),0,()=>P(4,G.relDay||0),()=>T`지금 배율 +${4*(G.relDay||0)}`)}
{const _g=gear78;gear78=function(k,sz){const i=GI78[k];if(!(i>=400))return _g(k,sz);const n=i-400;return `<i class="pic ric2 g78i" style="width:${sz}px;height:${sz}px;background-image:url(art/new.webp);background-size:${4*sz}px ${4*sz}px;background-position:-${n%4*sz}px -${(n>>2)*sz}px"></i>`}}
{const s=document.createElement('style');s.textContent='#game .tl64.j.w89 .tp64 .g78i:last-child{position:relative;left:-7px}';document.head.appendChild(s);
 /* three digit gains reach further left: move the picture away from the badge */
 const _t=tidy64;tidy64=function(){const r=_t.apply(this,arguments);document.querySelectorAll('.tl64.j').forEach(t=>{const e=[...t.querySelectorAll(':scope>.tg64')].find(e=>/\d{3}%/.test(e.textContent));if(e)t.classList.add('w89')});return r}}
/* V790: while fish are picked, the shelf shows which gear reacts to them: value plate on those, the rest fade */
const LT90={};let UP90=0;
function lit90(sel){const R=score40(sel,true),m={};(R.steps||[]).forEach(s=>{let j,o,v;if(s.k==='j'){j=G.jok[s.ji];o=s.o;v=s.v}
  else if(s.k==='r'&&s.n){j=G.jok.find(j=>JOK[j.k]&&(s.n.startsWith(JOK[j.k].n+' ')||forms62(j).some(f=>{const e=(EV62[fam62(j)]||[])[f];return e&&s.n.startsWith(e[0]+' ')})));const q=j&&/([x+])([\d.]+)$/.exec(s.n);if(!q)return;o=q[1]==='x'?'x':s.n.includes(T('값'))?'c':'m';v=+q[2]}
  if(!j)return;const a=m[j.k]||(m[j.k]={c:0,m:0,x:1});if(o==='x')a.x*=v;else a[o]+=v});return m}
{const _r=render40,n=v=>v>=1000?fmt90(v):String(+v.toFixed(v<10?1:0)),fmt90=v=>v>=1e4?Math.round(v/1000)+'k':String(Math.round(v));
 render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71||!G.jok)return;const on=G.sel&&G.sel.length&&(phase==='idle'||phase==='dad')&&G.net,L=on?G.sel.map(i=>G.net[i]).filter(Boolean):[];let m=null;if(L.length)try{m=lit90(L)}catch(e){}
  let up=0;const seen={};document.querySelectorAll('#shelf .g8c').forEach((e,i)=>{const j=G.jok.find(x=>jSlot(x.k)===SLK[i]);if(!j)return;if(!m){return}const a=m[j.k];
   if(!a){if(JOK[j.k].f&&!forms62(j).length&&!(j.aw&&j.aw.length))e.classList.add('off90');return}
   const k=a.x!==1?'x':a.m?'m':a.c?'c':'';if(!k)return;const t=(k==='x'?'x':'+')+(k==='x'?String(+a.x.toFixed(a.x<10?2:0)):n(a[k]));seen[j.k]=t;e.insertAdjacentHTML('beforeend',`<b class="v90 ${k}${t.length>4?' l':''}${LT90[j.k]===t?'':' p'}">${t}</b>`);if(LT90[j.k]!==t)up++});
  for(const k in LT90)if(!seen[k])delete LT90[k];Object.assign(LT90,seen);UP90=up}
 const _h=handTap;handTap=function(){UP90=0;const r=_h.apply(this,arguments);if(UP90&&ac())seq([784,988,1175,1319,1568].slice(0,Math.min(5,UP90)),.05,'triangle',.05,.1);return r}}
{const s=document.createElement('style');s.textContent=`#game .g8c.off90>.pic{opacity:.38;filter:grayscale(.7)}#game .g8c .v90{position:absolute;left:50%;top:-8px;transform:translateX(-50%);height:10px;padding:0 2px;font:8px/10px 'Galmuri7',sans-serif;color:#fff;background:#b8412f;box-shadow:0 0 0 1px #3a1f0c;white-space:nowrap;z-index:3;pointer-events:none}#game .g8c .v90.l{padding:0 1px;letter-spacing:-.5px}#game .g8c .v90.c{background:#2f6fb8}#game .g8c .v90.x{background:#ffd34a;color:#3a1f0c}#game .g8c .v90.p{animation:p90 .22s steps(4)}@keyframes p90{0%{transform:translateX(-50%) translateY(6px)}60%{transform:translateX(-50%) translateY(-2px)}}`;document.head.appendChild(s)}
/* V791: overlaps found by ov.js: banner under the order card, last row of the setup window, piled names in the pond window */
{const s=document.createElement('style');s.textContent=`#game:has(#od50) .banner{top:158px}#game:has(#lb77:not([style*="none"])) .banner{top:256px}#game.bn87:not(:has(#en85)) #lb77{opacity:1}#game .srel.ct63 .p88{display:none}#game .srel span em.c91{background:#2f6fb8}
#game .gs78{height:62px}#game #panel .h378{margin:3px 0 1px}#game .st78{height:19px}#game .sw78{gap:2px 6px}
#game .pr80.t91 .fc>em{visibility:hidden}#game .pr80.t91 .n91{display:inline-block;transform:scaleX(var(--x91,.72));transform-origin:0 50%}`;document.head.appendChild(s)}
/* cards that cover each other in the pond window lose their names (the tip still tells it) */
new MutationObserver(()=>document.querySelectorAll('#panel .pr80:not(.k91)').forEach(r=>{r.classList.add('k91');const c=r.querySelectorAll('.fc');if(c.length>1&&c[1].offsetLeft-c[0].offsetLeft<c[0].offsetWidth-1){r.classList.add('t91');c.forEach(e=>{const w=document.createTreeWalker(e,4);let t;while(t=w.nextNode())if(t.textContent.trim()==='10'){const q=t.parentElement;q.classList.add('n91');q.style.setProperty('--x91',Math.max(.4,Math.min(.9,(c[1].offsetLeft-c[0].offsetLeft-4)/(q.offsetWidth||15))).toFixed(2));break}})}})).observe($('panel'),{childList:true,subtree:true});
/* sale window: short marks under the gear, blue for value and red for multiplier, so neighbours never touch */
new MutationObserver(()=>document.querySelectorAll('#panel .srel:not(.ct63) span.fire>em').forEach(e=>{const m=/^\D*([+x][\d.,]+)\D*$/.exec(e.textContent);if(m&&m[1]!==e.textContent){e.classList.toggle('c91',new RegExp('^'+T('값')+'|'+(LANG==='en'?'Chips':'값'),'i').test(e.textContent));e.textContent=m[1]}else if(e.textContent[0]==='x')e.classList.remove('c91')})).observe($('panel'),{childList:true,subtree:true});
/* shop: with many sets, those with a single piece give way so that the plates stay on two rows */
{const fit=()=>{document.querySelectorAll('.vw64 .tl64>b').forEach(b=>{let z=0;while(b.scrollWidth>b.clientWidth&&z<8)b.style.letterSpacing=-(++z*.12)+'px'});document.querySelectorAll('.vw64 .tl64:not(.j)>p').forEach(e=>{let z=parseFloat(getComputedStyle(e).fontSize);while(z>5.5&&e.scrollHeight>e.clientHeight+1)e.style.cssText=`font-size:${z-=.5}px!important;line-height:${(z+1.2).toFixed(1)}px!important`});const B=document.querySelector('.vw64 #setS');if(B){const lim=()=>{const b=B.parentElement.getBoundingClientRect(),k=[...B.children].map(e=>e.getBoundingClientRect());return k.some(q=>q.bottom>b.bottom+1||q.top<b.top-1)||new Set(k.map(q=>Math.round(q.top))).size>2};
  while(lim()){const L=[...B.querySelectorAll('.set7')].filter(e=>/ 1$/.test(e.textContent.trim()));if(!L.length)break;L.pop().remove()}}};
 for(const f of ['tidy64','shop40']){const _t=f==='tidy64'?tidy64:shop40,w=function(){const r=_t.apply(this,arguments);fit();return r};if(f==='tidy64')tidy64=w;else shop40=w}}
/* header line: shrink instead of cutting the lord's rule */
{const _r=render40;render=render40=function(){_r.apply(this,arguments);const e=document.querySelector('.dp1');if(!e||!e.clientWidth)return;let z=0;while(e.scrollWidth>e.clientWidth&&z<9)e.style.letterSpacing=-(++z*.12)+'px'}}
/* a long banner on a lord's day stays clear of the sell button */
{const _b=banner;banner=function(){const b=$('banner');b.style.font='';const r=_b.apply(this,arguments);if($('lb77')&&$('lb77').offsetWidth&&b.offsetWidth>290)b.style.font="400 11px/16px 'Galmuri11',sans-serif";return r}}
/* V792: a sixth step for every set. Six pieces (or five with a helper) bend the score around the whole hand, strongest for the sets that were far behind */
const D692={
 star:[T('★★★ 물고기마다 배율 x1.4'),s=>1.4**s.filter(x=>(x.pf||0)>=3).length],
 low:[T('숫자 1~5만 팔면 배율 x1.5'),s=>s.every(isL72)?1.5:1],
 royal:[T('J·Q·K만 팔면 배율 x1.2'),s=>s.every(isF72)?1.2:1],
 pair:[T('같은 숫자가 하나 늘 때마다 배율 x1.5'),s=>1.5**Math.max(0,maxSame(s)-1)],
 shape:[T('같은 모양 물고기마다 배율 x1.3'),s=>{const q={};s.forEach(x=>{if(!x.wild){const u=suit72(x.suit);q[u]=(q[u]||0)+1}});const n=Math.max(0,...Object.values(q));return n>1?1.3**n:1}],
 run:[T('서로 다른 숫자마다 배율 x1.3'),s=>1.3**new Set(s.filter(x=>!x.wild).map(x=>x.r)).size],
 trade:[T('가진 코인 8개마다 배율 x1.3 (6번까지)'),()=>1.3**Math.min(6,Math.floor(G.coins/8))],
 free:[T('오늘 놓아준 물고기마다 배율 x1.45 (6번까지)'),()=>1.45**Math.min(6,G.relDay||0)],
 order:[T('주문을 맞추면 배율 x5'),(s,k)=>G.od&&odOk(G.od,s,k)?5:1]};
for(const s in D692)SETS[s].d6=D692[s][0];
{const _d=duo79;duo79=function(sel,k,C,M,S){[C,M]=_d(sel,k,C,M,S);if(sel.length)for(const s in D692)if(setN(s)>=6){const v=+D692[s][1](sel,k).toFixed(2);if(v>1){M=+(M*v).toFixed(2);S.push({k:'r',s6:s,n:SETS[s].n+' 6/6 x'+v,C,M})}}return [C,M]}}
/* the outfit show also tells what the sixth piece switched on; the small set note does not hide behind it */
{const _s=shop88;shop88=function(){const r=_s.apply(this,arguments),B=$('gs88');if(!B)return r;const s=Object.keys(D692).find(s=>setN(s)>=6),b=B.querySelector('b');if(s&&b){const p=document.createElement('p');p.className='d692';p.innerHTML=SETS[s].n+' 6/6 · '+SETS[s].d6;b.insertAdjacentElement('afterend',p);
  setTimeout(()=>document.querySelectorAll('#panel .setup7').forEach(e=>e.remove()),0)}return r}}
/* long lord messages stay above the water cards */
{const _l=lbSay;lbSay=function(){const r=_l.apply(this,arguments),e=$('lbs77');if(!e)return r;e.style.fontSize=e.style.lineHeight='';for(const [f,l] of [[10,12],[9,10],[8,9]]){if(e.offsetHeight<=50)break;e.style.setProperty('font-size',f+'px','important');e.style.setProperty('line-height',l+'px','important')}return r}}
/* V793: ask the shop for a set. For 3 coins (+2 each time) the next shop surely brings a piece of it, on free slots first */
{const _r=rollJs;rollJs=function(){let L=_r.apply(this,arguments);if(!G||!G.v71||G.shop||!Array.isArray(L))return L;G.wk93=null;const s=G.wish93;if(!s||!SETS[s])return L;G.wish93=null;
  const mine=new Set(G.jok.filter(j=>SET_OF[j.k]===s).map(j=>jSlot(j.k))),P=SETS[s].k.filter(k=>JKEYS.includes(k)&&!hasJ(k)&&!L.includes(k)).sort(()=>Math.random()-.5).sort((a,b)=>mine.has(jSlot(a))-mine.has(jSlot(b)));
  L=L.slice();const got=L.filter(k=>SET_OF[k]===s&&!mine.has(jSlot(k))),used=new Set(got.map(jSlot));for(const k of P){if(got.length>=1)break;if(used.has(jSlot(k)))continue;let i=L.findIndex(q=>q&&!got.includes(q)&&!JOK[q].x83&&jSlot(q)===jSlot(k));if(i<0)i=L.findIndex(q=>q&&!got.includes(q)&&!JOK[q].x83);if(i<0)break;L[i]=k;got.push(k);used.add(jSlot(k))}
  G.wk93=got.slice(0,1);return L}}
const wc93=()=>3+2*(G.wn93||0);
function wish93(){const own=Object.keys(SETS).map(s=>[s,setN(s)]).sort((a,b)=>b[1]-a[1]),cur=G.wish93;
 modal(`<div class="bn74h"><b>${T('세트 부탁하기')}</b><span>${T('고른 세트의 장비가 다음 가게에 꼭 나와요')}</span></div><div class="ws93">${own.map(([s,n])=>{const S=SETS[s],q=[2,3,4,6].find(x=>x>n);return `<button data-ws="${s}" class="${s===cur?'on':''}" style="--sc7:${S.c}" data-tip="${setTip(s)}"><b>${S.n}</b><span>${[1,2,3,4,5,6].map(i=>`<u${i<=n?' class="f"':''}></u>`).join('')}</span><p>${q?q+': '+S['d'+q]:'✔ '+S.d6}</p></button>`}).join('')}</div><div class="row"><span class="note">${cur?T('오늘은 다른 세트로 공짜로 바꿀 수 있어요'):T`부탁 값 ${wc93()}코인, 지금 ${G.coins}코인`+' · '+T('부탁할 때마다 2코인씩 올라요')}</span><button class="go" id="wsX">${T('닫기')}</button></div>`);
 $('wsX').onclick=()=>shop40();
 document.querySelectorAll('[data-ws]').forEach(b=>{b.disabled=!cur&&G.coins<wc93();b.onclick=()=>{const s=b.dataset.ws;if(s===G.wish93)return shop40();if(!G.wish93){G.coins-=wc93();G.wn93=(G.wn93||0)+1}G.wish93=s;sfx.buy();shop40()}})}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments),V=$('panel').querySelector('.vw64'),a=V&&$('rr64');if(!a||!G.shop||nv85()<=1||!G.deep&&(G.final||(G.round||0)>=3&&G.day>=2))return r;
  if(!$('ws93'))a.insertAdjacentHTML('beforebegin',`<button class="ghost${G.wish93?' w93':''}" id="ws93" data-tip="${qa(T('세트 부탁하기'))}|${qa(T('고른 세트의 장비가 다음 가게에 꼭 나와요'))}||"${G.wish93?` style="--sc7:${SETS[G.wish93].c}"`:G.coins<wc93()?' disabled':''}>${G.wish93?T`부탁: ${SETS[G.wish93].n}`:T('부탁하기')+' '+coin64(wc93())}</button>`);
  $('ws93').onclick=()=>{sfx.page();wish93()};
  if(G.wk93)V.querySelectorAll('.tl64.j[data-gk]').forEach(t=>{const a=t.querySelector('.a64');if(a&&G.wk93.includes(t.dataset.gk)&&!a._k){a._k=1;a.textContent=T('부탁')+' · '+a.textContent}});return r}}
{const s=document.createElement('style');s.textContent=`#game .ws93{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:6px 0}#game .ws93 button{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 6px;height:56px;padding:5px 7px!important;text-align:left;background:#fffaf0!important;border:1px solid #c9a870!important;border-left:5px solid var(--sc7)!important;border-image:none!important;box-shadow:none!important;color:#4a2c1a!important;text-shadow:none!important;white-space:normal;cursor:pointer}
#game .ws93 button:hover{background:#fff0c4!important}#game .ws93 button.on{background:#ffe9a8!important;border-color:var(--sc7)!important}#game .ws93 button:disabled{opacity:.55;cursor:default}
#game .ws93 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#4a2c1a;text-shadow:none}#game .ws93 span{display:flex;gap:1px}#game .ws93 u{width:6px;height:8px;background:#d8c49c}#game .ws93 u.f{background:var(--sc7)}#game .ws93 p{grid-column:1/3;margin:0!important;font:9px/12px 'Galmuri9',sans-serif!important;color:#6a4a30!important;word-break:keep-all;align-self:start;min-height:24px}
#game #panel #ws93.w93{background:var(--sc7)!important;color:#fff!important}`;document.head.appendChild(s)}
