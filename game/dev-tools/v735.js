/* V735: voices, recorded sound, painted title / story / shop / sea chart */
const VOXN='cast1 cast2 cast3 bite1 bite2 big1 big2 fin1 good1 good2 good3 perf extra chest lost1 lost2 boon sell1 sell2 sellbig win fail last lord start title shop1 shop2 shop3 shop4 buy1 buy2 buy3 poor bye intro map0 map1 map2 map3 map4 map5 duel end'.split(' '),SFXN='splash cast door coins chest cheer boss flop stamp'.split(' ');
const ABUF={};let VB=null,VNOW=null,VLAST={},VLOAD=0;
if(!Number.isFinite(SND.v))SND.v=.9;
function vbus(){if(!VB&&AC){VB=AC.createGain();VB.connect(AC.destination)}if(VB)VB.gain.value=SND.mute?0:SND.v*1.15;return VB}
{const _v=sndVol;sndVol=function(){_v();vbus()}}
const APACK={};
const AFILE={};function afile(n){return AFILE[n]=AFILE[n]||fetch('audio/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{AFILE[n]=null;return null})}
/* one clip cut out of a pack; decoded once */
function abuf(pk,k){const id=pk+k;if(!ABUF[id])ABUF[id]=afile(pk).then(b=>{const o=APACK[pk][k];if(!b||!o)return null;return new Promise((y,n)=>AC.decodeAudioData(b.slice(o[0],o[0]+o[1]),y,n))}).catch(()=>null).then(b=>{if(!b)delete ABUF[id];return b});return ABUF[id]}
function vload(){if(VLOAD||!AC)return;VLOAD=1;afile('sfx');afile(LANG).then(()=>['cast1','cast2','cast3','bite1','bite2'].forEach(n=>abuf(LANG,n)));SFXN.forEach(n=>abuf('sfx',n))}
/* recorded effect */
function rec(n,v=.6,rate=1){if(!ac()||SND.mute)return;vload();abuf('sfx',n).then(b=>{if(!b)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(SB);s.start()})}
/* one voice at a time; pr = priority, ch = chance */
function vox(n,pr=1,ch=1){
  if(!AC||AC.state!=='running'||SND.mute||SND.v<=0||Math.random()>ch)return;vload();const t=performance.now();
  const L=VOXN.filter(x=>x===n||x.replace(/\d$/,'')===n);if(!L.length)return;
  if(VNOW&&VNOW.end>t){if(pr<=VNOW.pr)return;try{VNOW.s&&VNOW.s.stop()}catch(e){}}
  else if(pr<2&&VNOW&&t-VNOW.end<900)return;
  let k=L[Math.random()*L.length|0];if(L.length>1&&k===VLAST[n])k=L[(L.indexOf(k)+1)%L.length];VLAST[n]=k;
  const me=VNOW={pr,end:t+1500,s:null};
  abuf(LANG,k).then(b=>{if(!b||VNOW!==me)return;const s=AC.createBufferSource();s.buffer=b;s.connect(vbus());s.start();me.s=s;me.end=performance.now()+b.duration*1000;
    if(MB&&!SND.mute){const g=MB.gain,c=AC.currentTime,m=SND.m*.5;g.cancelScheduledValues(c);g.setTargetAtTime(m*.45,c,.05);g.setTargetAtTime(m,c+b.duration,.3)}})}
function voxOff(){if(VNOW&&VNOW.s)try{VNOW.s.stop()}catch(e){}VNOW=null}
/* where they speak */
{const w=(o,k,f)=>{const g=o[k];if(!g)return;o[k]=function(){const r=g.apply(this,arguments);try{f.apply(this,arguments)}catch(e){}return r}};
  w(sfx,'cast',()=>{rec('cast',.7);vox('cast',1,.4)});w(sfx,'bite',()=>vox('bite',2,.75));w(sfx,'cash',()=>rec('coins',.8));w(sfx,'stamp',()=>rec('stamp',.35));w(sfx,'fan',()=>rec('cheer',.35));w(sfx,'buy',()=>{rec('coins',.55);if(G&&G.shop&&phase==='chest')bossSay(['buy1','buy2','buy3'][Math.random()*3|0],2)})}
{const _s=start72;start72=function(){_s.apply(this,arguments);if(F.tier>=3)vox('big',2,.8)}}
{const _l=land40;land40=function(){if(G&&G.v71&&F.next){const p=(F.hookG===2?1:0)+(F.perf||0);setTimeout(()=>{rec('flop',.45);p>=3?vox('perf',2):vox('good',1,.55)},420);if(G.casts===1&&G.net.length<NETCAP())setTimeout(()=>vox('last',1,.8),2600)}return _l.apply(this,arguments)};land=land40}
{const _b=boon74;boon74=function(){_b.apply(this,arguments);setTimeout(()=>vox('boon',1,.7),250)}}
{const _s=sell40;sell40=function(){const a=G&&G.score,r=_s.apply(this,arguments);if(G&&G.score>a){const b=(G.score-a)/target();setTimeout(()=>vox(b>=.5?'sellbig':'sell',b>=.5?2:1,b>=.5?1:.6),b>=.5?1500:500)}return r}}
{const _d=dayWin40;dayWin40=function(){rec('cheer',.6);setTimeout(()=>vox('win',3),500);return _d.apply(this,arguments)}}
{const _f=fail40;fail40=function(){setTimeout(()=>vox('fail',3),900);return _f.apply(this,arguments)}}
{const _m=miss;miss=function(){setTimeout(()=>vox('lost',2,.9),250);return _m.apply(this,arguments)}}
{const _d=dayCard40;dayCard40=function(){const r=_d.apply(this,arguments);if(lordRule()!==-1){rec('boss',.6);setTimeout(()=>vox('lord',2),700)}else if(G.round===0&&G.day===0)setTimeout(()=>vox('start',2),500);return r}}
/* settings: voice volume */
{const _s=settings;settings=function(){_s.apply(this,arguments);const s=$('vS').closest('label');s.insertAdjacentHTML('afterend',`<label>${T('목소리')}<input type="range" id="vV" min="0" max="100" value="${Math.round(SND.v*100)}"><b id="vVn">${Math.round(SND.v*100)}</b></label>`);$('vV').oninput=()=>{SND.v=$('vV').value/100;$('vVn').textContent=$('vV').value;audioWake();sndVol();saveSnd()};$('vV').onchange=()=>vox('good',5)}}

/* ---------- title ---------- */
{const _t=title;title=function(){_t.apply(this,arguments);const t=$('title'),L=t.querySelector('.tlogo');if(!L)return;
  L.innerHTML=`<img class="lg75" src="art/logo_${LANG==='en'?'en':'ko'}.webp" alt="${LANG==='en'?'My Dad Went Fishing':'아빠는 낚시 중'}">`;
  t.insertAdjacentHTML('afterbegin','<div class="tb75"><i class="p"></i><i class="g"></i></div>');
  const v=()=>{if(t.classList.contains('on'))vox('title',3)};if(AC&&AC.state==='running')setTimeout(v,1300);else t.addEventListener('pointerdown',()=>setTimeout(v,250),{once:true})}}

/* ---------- story pages: one painted scene per paragraph ---------- */
function scenes75(t,h,pics){const n=h.split(/<br><br>/).length,m=LORDST.findIndex(L=>L[1]===h),bgA=()=>`ui/bg${AREAS[G?G.area:0].g}.png`;
  if(h===STORY.intro)return [['art/st0.webp'],['art/st1.webp','intro'],['art/map.webp'],['art/st2.webp'],['art/st3.webp','start']];
  if(h===STORY.end)return Array.from({length:n},(_,i)=>i===0?['art/duel.webp']:['art/end.webp',i===1?'end':null]);
  if(m>=0)return Array.from({length:n},(_,i)=>i===0?[bgA(),null,pics]:['art/map.webp',i===1?'map'+m:null]);
  if(pics.includes('dadw'))return Array.from({length:n},(_,i)=>['art/duel.webp',i===0&&G&&G.final?'duel':null]);
  return Array.from({length:n},()=>[bgA(),null,pics])}
story=story40=function(t,h,btn,cb,pics){pics=pics||['cat'];const P=h.split(/<br><br>/),SC=scenes75(t,h,pics),D=20;let i=-1,done=true,TM=0,bl=0;
  const pic=k=>k==='boss'?`<span class="spc boss">${bossImg(Math.min(G.area,BOSS.length-1),150)}</span>`:`<img class="spc ${k}" alt="" src="chars/${{dad:'dad_idle',dadw:'dad_win',catw:'cat_win',cat:'cat_idle'}[k]||'cat_idle'}.png">`;
  modal(`<div class="s75"><div class="sb75"></div><div class="sp75"></div><div class="st75"><h2>${t}</h2><p></p><div class="sr75"><span class="dots">${P.map(()=>'<i></i>').join('')}</span><button class="ghost" id="stSk">${T('건너뛰기')}</button><button class="go" id="stOk"></button></div></div></div>`);
  $('modal').classList.add('scn');const root=$('panel').querySelector('.s75'),box=root.querySelector('.st75 p'),bg=root.querySelector('.sb75');
  const fin=()=>{done=true;clearTimeout(TM);clearInterval(bl);box.classList.add('all')};
  const end=()=>{fin();voxOff();$('modal').classList.remove('scn');closeModal();cb&&cb()};
  const page=()=>{i++;if(i>=P.length)return end();done=false;const S=SC[i]||SC[SC.length-1];if(bg.dataset.s!==S[0]){bg.dataset.s=S[0];bg.innerHTML=`<i style="background-image:url(${S[0]});background-position:50% ${({'art/st1.webp':88,'art/map.webp':45,'art/st0.webp':30,'art/duel.webp':25})[S[0]]??20}%" class="${i%2?'b':'a'}"></i>`}
    root.querySelector('.sp75').innerHTML=(S[2]||[]).map((k,j)=>`<div class="${j%2?'r':'l'}">${pic(k)}</div>`).join('');
    box.className='';box.innerHTML=P[i];const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT),L=[];let x,n=0;while(x=w.nextNode())L.push(x);
    L.forEach(tn=>{const f=document.createDocumentFragment();for(const wd of tn.textContent.split(/(\s+)/)){if(!wd)continue;if(/^\s+$/.test(wd)){f.append(wd);n++;continue}const s=document.createElement('span');s.className='wd';for(const ch of wd){const c=document.createElement('span');c.className='ch';c.textContent=ch;c.style.animationDelay=(180+n++*D)+'ms';s.append(c)}f.append(s)}tn.replaceWith(f)});
    root.querySelectorAll('.dots i').forEach((e,j)=>e.className=j<=i?'f':'');$('stOk').textContent=i<P.length-1?T('다음')+' ▸':btn;$('stSk').style.visibility=i<P.length-1?'':'hidden';if(i)sfx.page();
    if(S[1])setTimeout(()=>vox(S[1],4),350);clearInterval(bl);bl=setInterval(()=>{if(done||!modalOn())return clearInterval(bl);if(!S[1])tone(620+Math.random()*120,.02,'square',.018)},90);TM=setTimeout(fin,200+n*D)};
  $('stSk').onclick=e=>{e.stopPropagation();end()};root.onclick=()=>{if(!done)return fin();page()};page()};
{const _m=modal;modal=function(){$('modal').classList.remove('scn','shp','mp75');return _m.apply(this,arguments)}}

/* ---------- the shop is a place, with its owner ---------- */
const BSAY={shop1:T('어서 와, 꼬마.'),shop2:T('돈은 있고?'),shop3:T('집세는 안 잊었겠지?'),shop4:T('오호, 제법 벌었군.'),buy1:T('좋은 걸 고르는군.'),buy2:T('흥, 싸게 줬다.'),buy3:T('거래 성립!'),poor:T('돈이 모자라잖아.'),bye:T('또 와라, 꼬마.')};
let BOSSL='shop1',BOSSV=null;
function bossSay(k,pr=2){BOSSL=k;const b=$('bs75');if(b){b.querySelector('p').textContent=BSAY[k];b.classList.remove('in');void b.offsetWidth;b.classList.add('in');bossFace()}vox(k,pr)}
function bossFace(){const f=document.querySelector('.bo75');if(f)f.dataset.f={buy1:2,buy3:2,shop4:2,poor:1,shop3:1,shop2:3}[BOSSL]||0}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!$('nxt2'))return r;$('modal').classList.add('shp');const P=$('panel'),H=P.firstElementChild;H.classList.add('hd75');
  $('modal').querySelectorAll('.bo75,#bs75').forEach(x=>x.remove());$('modal').insertAdjacentHTML('beforeend',`<div class="bo75"></div><div id="bs75"><p>${BSAY[BOSSL]}</p></div>`);bossFace();
  const c=$('shCoin').parentElement;c.className='co75';const nx=$('nxt2');P.after(c,nx);nx.className='go nx75';const old=nx.onclick;nx.onclick=function(){vox('bye',2);BOSSV=null;return old.apply(this,arguments)};
  if(BOSSV!==G.shop){BOSSV=G.shop;rec('door',.7);bossSay(G.coins<3?'shop2':G.coins>=15?'shop4':Math.random()<.4?'shop3':'shop1',2)}
  P.querySelectorAll('.sh4 button').forEach(b=>{if(b.textContent.startsWith('↔'))b.innerHTML='↔ '+b.textContent.replace(/\D/g,'')+' <i class="cn75"></i>'});
  P.querySelectorAll('small.jsl').forEach(e=>{const R=document.createRange();R.selectNodeContents(e);if(R.getBoundingClientRect().width>e.getBoundingClientRect().width-2)e.remove()});
  P.querySelectorAll('.sh4 button:disabled').forEach(b=>b.closest('.sh4').addEventListener('pointerdown',()=>{if(/\d/.test(b.textContent))bossSay('poor',2)}));return r}}
{const _c=closeModal;closeModal=function(){const m=$('modal');m.classList.remove('scn','shp','mp75');m.querySelectorAll('.bo75,#bs75,.co75,.nx75,.mb75').forEach(x=>x.remove());return _c.apply(this,arguments)};const _m=modal;modal=function(){$('modal').querySelectorAll('.bo75,#bs75,.co75,.nx75,.mb75').forEach(x=>x.remove());return _m.apply(this,arguments)}}

/* ---------- getting ready: dad's sea chart ---------- */
const PIN75=[[18,74],[28,28],[47,72],[59,27],[82,72],[90,27]];let TAB75='map';
prep=prep40=function(){if(!META.up4)META.up4={};const own=META.spots||{},cur=spotK(),S=SPOTS[cur],won=META.spotWin||{};
  const tabs=[['map',T('해도')],['tree',T('성장 나무')],['stash',T('창고')],['rank',T('난이도')]];
  let body='';
  if(TAB75==='map')body=`<div class="ch75">${SPOTS.map((s,i)=>{const op=i===0||own[i];return `<button class="pn75${i===cur?' on':''}${op?'':' lk'}${won[i]?' wn':''}" data-sp75="${i}" style="left:${PIN75[i][0]}%;top:${PIN75[i][1]}%"><i></i><b>${AREAS[i].n}</b></button>`}).join('')}</div>`;
  else if(TAB75==='tree')body=`<div class="pb75">${treeHTML()}</div>`;else if(TAB75==='stash')body=`<div class="pb75">${stashHTML()||''}${Object.keys(META.stash||{}).length?'':`<p class="note">${T('가게에서 산 장비가 여기에 모여요.')}</p>`}</div>`;
  else body=`<div class="pb75"><div class="rk75">${RANKN.map((n,i)=>`<button class="rk${META.rank===i?' on':''}" data-k="${i}" ${i>META.maxRank?'disabled':''}><b>${i>META.maxRank?T('잠김'):n}</b><small>${T('목표')} x${(1+.25*i).toFixed(2)}</small></button>`).join('')}</div><p class="note">${T('아빠를 이기면 다음 난이도가 열려요')}</p></div>`;
  modal(`<div class="tp75">${tabs.map(([k,n])=>`<button data-tb75="${k}" class="${TAB75===k?'on':''}">${n}</button>`).join('')}<span class="sl75">${micon(0,20)} <b>${META.shells}</b></span></div>${body}
  <div class="ft75"><div>${TAB75==='map'?`<b>${AREAS[cur].n}</b><p>${spotD75(cur)}</p>`:`<b>${T('추억 조개')} ${META.shells}</b><p>${T('도전이 끝날 때마다 조개를 모아 와요.')}</p>`}</div><span class="pc75">${T`아빠의 해도 ${nPieces()}/${SPOTS.length}`}</span><button class="go" id="goRun">${T('낚시하러 가기')}</button></div>`);
  $('modal').classList.add('mp75');
  document.querySelectorAll('[data-tb75]').forEach(b=>b.onclick=()=>{TAB75=b.dataset.tb75;sfx.page();prep40()});
  document.querySelectorAll('[data-sp75]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sp75;if(!(i===0||own[i])){sfx.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return}META.spot=i;saveMeta();sfx.stamp();prep40()});
  if(TAB75==='tree')treeBind();if(TAB75==='stash')stashBind();
  document.querySelectorAll('.rk').forEach(b=>b.onclick=()=>{META.rank=+b.dataset.k;saveMeta();prep40()});
  MUSOV='prep';music('prep');muffle(false);$('goRun').onclick=()=>{MUSOV=null;closeModal();newRun40()}};
function spotD75(i){const d=document.createElement('div');d.innerHTML=spotsHTML();const c=d.querySelectorAll('.sh4')[i];const p=c&&c.querySelector('p');return p?p.innerHTML:''}

{const st=document.createElement('style');st.textContent=`
@font-face{font-family:'Galmuri11B';src:url(fonts/Galmuri11-Bold.woff2) format('woff2')}
#game :is(.go,h2,.t7,.bn74h b,.bnc b,.hstamp,.stot,.cxm .bx span){font-family:'Galmuri11B','Galmuri11',sans-serif!important}
/* title */
#game #title{background:#0f2f45!important;overflow:hidden}.tb75{position:absolute;inset:0;z-index:0;overflow:hidden}.tb75 .p{position:absolute;inset:-3%;background:url(art/title.webp) center/cover;animation:tp75 26s ease-in-out infinite alternate}@keyframes tp75{from{transform:scale(1.07) translateX(1.6%)}to{transform:scale(1) translateX(-1%)}}#game.ttl #title:not(.again) .tb75 .p{animation:tz75 2.4s cubic-bezier(.2,.7,.2,1),tp75 26s 2.4s ease-in-out infinite alternate}@keyframes tz75{from{transform:scale(1.35) translateX(5%);filter:brightness(1.7) blur(3px)}to{transform:scale(1.07) translateX(1.6%)}}
.tb75 .g{position:absolute;left:30%;right:22%;top:51%;bottom:0;background:repeating-linear-gradient(#fff0 0 5px,#fff6c81c 5px 6px,#fff0 6px 11px);-webkit-mask:radial-gradient(60% 90% at 55% 0,#000,transparent);mask:radial-gradient(60% 90% at 55% 0,#000,transparent);animation:tg75 2.2s steps(5) infinite}@keyframes tg75{to{transform:translateY(11px)}}
#title .tl{position:absolute!important;left:0;right:0;top:20px;z-index:2;margin:0!important;display:block!important;text-align:center}.lg75{width:440px;filter:drop-shadow(0 6px 0 #2a120844);transform-origin:50% 0}#title:not(.again) .lg75{animation:lg75 .9s .9s cubic-bezier(.2,1.5,.4,1) backwards}@keyframes lg75{from{transform:translateY(-190px) rotate(-3deg)}}
#game .title .tbtns{position:absolute!important;right:26px;bottom:30px;width:240px!important;margin:0!important;z-index:2}#game .title .tsm button{flex:auto;border-width:6px;border-image-width:6px;font-size:11px!important;padding:3px 2px!important;white-space:nowrap}#title .tfoot{position:absolute!important;left:0;right:0;bottom:7px;margin:0!important;z-index:2;text-align:center;color:#fff4d8;text-shadow:1px 1px 0 #1a2a38}
/* scenes */
#game #modal:is(.scn,.shp,.mp75){padding:0!important;overflow:hidden!important;align-items:stretch}
#game #modal.scn .panel{width:640px!important;height:360px;max-height:none;margin:0;padding:0;border:0!important;background:#0a1016;box-shadow:none;overflow:hidden;border-image:none;animation:none}
.s75{position:absolute;inset:0;cursor:pointer;overflow:hidden}.sb75,.sb75 i{position:absolute;inset:0}.sb75{bottom:108px!important;overflow:hidden}.sb75 i{inset:-3%;background-size:cover;background-position:center;image-rendering:auto;animation:sf75 .7s,sk75 14s ease-out forwards}.sb75 i.b{animation:sf75 .7s,sl75 14s ease-out forwards}@keyframes sf75{from{opacity:0}}@keyframes sk75{from{transform:scale(1.08)}to{transform:none}}@keyframes sl75{from{transform:translateX(2.4%)}to{transform:translateX(-2.4%)}}
.sp75 div{position:absolute;bottom:112px;animation:sp75 .5s .15s cubic-bezier(.2,1.3,.4,1) backwards}.sp75 .l{left:110px}.sp75 .r{right:110px}@keyframes sp75{from{transform:translateY(40px);opacity:0}}.sp75 img.spc{height:150px!important;width:auto!important;image-rendering:pixelated;filter:drop-shadow(0 4px 0 #0006)}
.st75{position:absolute;left:0;right:0;bottom:0;height:112px;padding:22px 34px 10px;background:linear-gradient(#0a1420f2,#0a1420f2);border-top:3px solid #c98a4b;box-shadow:0 -3px 0 #2a1408;box-sizing:border-box;color:#fff4df}
#game .st75 h2{position:absolute;left:26px;top:-19px;margin:0!important;font-size:14px!important;line-height:18px;padding:4px 14px!important}#game .st75 p{margin:0;font:12px/19px 'Galmuri11',sans-serif;color:#fff4df;word-break:keep-all;max-height:58px}.st75 p em{color:#ffd970;font-style:normal}.st75 .wd{display:inline-block}.st75 .ch{animation:ch75 .01s backwards}@keyframes ch75{from{opacity:0}}.st75 p.all .ch{animation:none}
.sr75{position:absolute;right:20px;bottom:9px;display:flex;gap:8px;align-items:center}.dots{display:flex;gap:4px;margin-right:6px}.dots i{width:6px;height:6px;background:#ffffff30}.dots i.f{background:#ffd23f}#game .sr75 button{font-size:11px!important;line-height:14px!important;padding:3px 10px!important;min-height:0!important}#game .sr75 .ghost{background:none!important;border:0!important;box-shadow:none!important;color:#c9b48f!important}
/* shop */.cn75{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ef8f1f!important;box-shadow:inset -1px -1px 0 #b06a10,0 0 0 1px #3a1f0c;vertical-align:-1px;margin-left:2px}
#game #modal.shp{background:url(art/shop.webp) 92% 30%/170%!important}#game #modal.shp::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1a0c0455,#1a0c0499);pointer-events:none}
#game #modal.shp .panel.shopC{position:absolute;right:8px;top:8px;width:500px!important;max-height:346px;margin:0;z-index:2;padding-left:4px!important;padding-right:4px!important}#panel.shopC .sh4 p{-webkit-line-clamp:4!important}#panel.shopC .sh4g{gap:3px!important}#panel.shopC .sgrid{column-gap:6px!important}
.bo75{position:absolute;left:-24px;bottom:-4px;width:176px;height:154px;background:url(art/boss.webp) 0 0/400% 100%;z-index:1;animation:bo75 3.2s ease-in-out infinite;transform-origin:50% 100%;filter:drop-shadow(0 0 12px #0008)}.bo75[data-f="1"]{background-position:33.333% 0}.bo75[data-f="2"]{background-position:66.667% 0}.bo75[data-f="3"]{background-position:100% 0}@keyframes bo75{50%{transform:scaleY(1.018)}}
#bs75{position:absolute;left:6px;top:126px;width:120px;box-sizing:border-box;background:#fffaf0;border:2px solid #3a1f0c;padding:6px 8px;z-index:3;box-shadow:0 3px 0 #0005}#bs75::after{content:'';position:absolute;left:52px;bottom:-9px;border:7px solid transparent;border-top-color:#3a1f0c;border-bottom:0}#bs75 p{margin:0;font:11px/15px 'Galmuri11',sans-serif;color:#3a1f0c;word-break:keep-all;text-align:center}#bs75.in{animation:bs75 .28s cubic-bezier(.3,1.6,.5,1)}@keyframes bs75{from{transform:scale(.7);opacity:0}}
#game #modal.shp .co75{position:absolute;left:6px;top:10px;width:120px;box-sizing:border-box;z-index:3;background:#2a160ae6;border:2px solid #c98a4b;color:#ffe9c0;font:11px/20px 'Galmuri11',sans-serif;text-align:center;padding:3px 0}#game .co75 #shCoin{color:#ffd23f!important;font:400 20px/22px 'Galmuri11B',sans-serif!important}
#game #modal.shp .nx75{position:absolute;left:6px;top:46px;width:120px;box-sizing:border-box;z-index:3;font-size:13px!important;line-height:18px!important;padding:6px 4px!important}
#panel.shopC .hd75{display:none!important}
#game #panel.shopC h3.sg{font-family:'Galmuri11B','Galmuri11',sans-serif!important;letter-spacing:0}#game #panel.shopC h3.sg small{font-family:'Galmuri9',sans-serif}#sWeek,#sCoins,#sGoal,#act,.wbtn,#game .bigday,.dc71 b,.dc71 h1{font-family:'Galmuri11B','Galmuri11',sans-serif!important}
/* chart */
#game #modal.mp75{background:#2a1a10 url(art/map.webp) center/cover!important}#game #modal.mp75 .panel{width:640px!important;height:360px;max-height:none;margin:0;padding:0;border:0!important;border-image:none;background:none!important;box-shadow:none;overflow:hidden;animation:none}#game #modal.mp75 .panel::before,#game #modal.mp75 .panel::after{display:none}
.tp75{position:absolute;left:0;right:0;top:0;height:30px;display:flex;gap:4px;align-items:flex-end;padding:0 12px;z-index:3}#game .tp75 button{font:11px/16px 'Galmuri11B',sans-serif;color:#f0d9b0;background:#4a2c1a;border:2px solid #2a1408;border-top:0;padding:6px 14px 5px;box-shadow:0 3px 0 #0005;min-height:0;border-radius:0}#game .tp75 button.on{background:#c0561f;color:#fff6df;padding-top:9px}.sl75{margin-left:auto;display:flex;align-items:center;gap:4px;background:#2a160ae6;border:2px solid #c98a4b;padding:1px 8px;margin-bottom:-2px}.sl75 b{font:400 14px/18px 'Galmuri11B',sans-serif;color:#ffd970}
.ch75{position:absolute;inset:0}#game .pn75{position:absolute;transform:translate(-50%,-50%);background:none;border:0;box-shadow:none;padding:0;min-height:0;width:112px;height:84px;cursor:pointer}.pn75 i{position:absolute;left:50%;top:14px;width:18px;height:18px;margin-left:-9px;background:#c0392b;border:2px solid #3a0f0a;transform:rotate(45deg);border-radius:9px 9px 0 9px;box-shadow:inset 0 0 0 4px #c0392b,inset 0 0 0 9px #ffe9c0}.pn75.lk i{background:#6a5a4a;box-shadow:inset 0 0 0 4px #6a5a4a,inset 0 0 0 9px #a89a88}.pn75.wn i{background:#2f8a4a;box-shadow:inset 0 0 0 4px #2f8a4a,inset 0 0 0 9px #ffe14d}.pn75.on i{animation:pn75 .8s ease-in-out infinite alternate}@keyframes pn75{to{translate:0 -7px}}#game .pn75 b{position:absolute;left:50%;top:46px;transform:translateX(-50%);white-space:nowrap;font:11px/14px 'Galmuri11B',sans-serif;color:#fff4df;background:#3a1f0ce0;padding:1px 7px}#game .pn75.on b{background:#c0561f}#game .pn75.lk b{color:#c9b8a0;background:#3a2f28d0}.pn75.no{animation:no75 .3s}@keyframes no75{25%{margin-left:-5px}75%{margin-left:5px}}
.pb75{position:absolute;left:28px;right:28px;top:38px;bottom:62px;background:#fff8e6f2;border:3px solid #4a2c1a;padding:8px 12px;overflow:auto;box-sizing:border-box}.rk75{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:30px 0 12px}#game .rk75 .rk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 4px}#game .rk75 .rk.on{background:#c0561f!important;color:#fff6df!important;box-shadow:0 3px 0 #7a2f0c}.rk75 .rk.on small{color:#ffe2b0}.rk75 b{font:400 14px/18px 'Galmuri11B',sans-serif}.rk75 small{font:9px/12px 'Galmuri9',sans-serif}
.ft75{position:absolute;left:0;right:0;bottom:0;height:54px;background:#2a160af0;border-top:3px solid #c98a4b;display:flex;align-items:center;gap:12px;padding:0 14px;box-sizing:border-box;color:#ffe9c0;z-index:3}.ft75>div{flex:1;min-width:0}.ft75 b{font:400 13px/16px 'Galmuri11B',sans-serif;color:#ffd970}#game .ft75 p{margin:2px 0 0;font:9px/12px 'Galmuri9',sans-serif;color:#ffe9c0;word-break:keep-all}.pc75{font:9px/12px 'Galmuri9',sans-serif;color:#e8c894;white-space:nowrap}#game .ft75 .go{white-space:nowrap}
`;document.head.appendChild(st)}
