/* V731: sound redesign, title / day / win / fail cinematics, time-of-day light */
/* ---------- sound: soft reverb + layered voices ---------- */
{const _ac=ac;ac=function(){const first=!AC,r=_ac();if(r&&first)try{const n=Math.floor(AC.sampleRate*1.1),b=AC.createBuffer(2,n,AC.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}
  const cv=AC.createConvolver(),g=AC.createGain(),hp=AC.createBiquadFilter();cv.buffer=b;g.gain.value=.22;hp.type='highpass';hp.frequency.value=320;SB.connect(hp).connect(cv).connect(g).connect(AC.destination)}catch(e){}
  return r}}
/* wood = marimba, bell = glassy ring, drip = water blip, thump = body hit, horn = soft brass */
const wood=(f,t,v=.16,d=.32)=>{osc(f,t,d,'sine',v);osc(f*3.93,t,d*.28,'sine',v*.35);nz(t,.012,v*.4,'bandpass',2400)},
  bell=(f,t,v=.07,d=.9)=>{osc(f,t,d,'sine',v);osc(f*2.76,t,d*.45,'sine',v*.4);osc(f*5.4,t,d*.2,'sine',v*.2)},
  drip=(f,t,v=.16,d=.09)=>osc(f,t,d,'sine',v,f*.9),
  thump=(t,v=.4,f=120)=>{osc(f,t,.24,'sine',v,-f*.62);nz(t,.06,v*.4,'lowpass',700)},
  horn=(f,t,d,v=.05)=>{osc(f,t,d,'sawtooth',v*.55);osc(f*1.004,t,d,'pulse',v*.6);osc(f/2,t,d,'triangle',v*1.2)},
  S0=f=>function(...a){if(!ac())return;f(T0(),...a)};
Object.assign(sfx,{
  cast:S0(t=>{nz(t,.36,.24,'bandpass',500,SB,1.4,3600);for(let i=0;i<9;i++)nz(t+.1+i*i*.0055+i*.018,.012,.06,'bandpass',3200+i*120,SB,3)}),
  plop:S0(t=>{osc(260,t,.13,'sine',.26,-170);drip(520,t+.06);drip(760,t+.13,.1);nz(t,.24,.13,'lowpass',1700,SB,1,350)}),
  splash:S0(t=>{nz(t,.5,.26,'lowpass',3800,SB,.8,420);nz(t+.05,.35,.1,'highpass',3000);osc(170,t,.2,'sine',.24,-110);[620,840,560,980].forEach((f,i)=>drip(f,t+.14+i*.075,.09))}),
  nib:S0(t=>{drip(680,t,.13,.05);nz(t,.05,.04,'bandpass',1500)}),
  bite:S0(t=>{nz(t,.34,.3,'lowpass',3000,SB,1,420);thump(t,.3,150);bell(1175,t+.02,.1,.3);bell(1568,t+.11,.11,.45)}),
  tier:S0((t,k)=>[523,659,784,1047,1319,1568].slice(0,k+2).forEach((f,i)=>{wood(f,t+i*.075,.13);if(i>2)bell(f*2,t+i*.075,.03,.6)})),
  got:S0(t=>[784,988,1175,1568].forEach((f,i)=>{wood(f,t+i*.065,.12);bell(f*2,t+i*.065,.03,.5)})),
  click:S0(t=>{wood(420,t,.1,.06);nz(t,.015,.06,'bandpass',2600)}),
  ui:S0(t=>wood(640,t,.1,.08)),
  coin:S0(t=>{bell(1976,t,.05,.18);bell(2637,t+.055,.055,.38);nz(t,.02,.03,'highpass',7000)}),
  cash:S0(t=>{for(let i=0;i<7;i++){bell(1568+i*140,t+i*.045,.04,.3);nz(t+i*.045,.02,.025,'highpass',7000)}bell(2637,t+.36,.07,.9);bell(3136,t+.36,.045,.9)}),
  stamp:S0(t=>{thump(t,.5,150);nz(t,.09,.2,'bandpass',900)}),
  whoosh:S0(t=>nz(t,.55,.18,'bandpass',260,SB,1.5,2600)),
  page:S0(t=>{nz(t,.11,.1,'bandpass',1800,SB,1.4,4200);nz(t+.07,.05,.05,'highpass',4500)}),
  buy:S0(t=>{thump(t,.18,190);[784,1047,1568].forEach((f,i)=>bell(f,t+.03+i*.06,.06,.4))}),
  item:S0(t=>{[880,1175,1760].forEach((f,i)=>bell(f,t+i*.05,.05,.6));nz(t,.3,.03,'highpass',6500)}),
  lvl:S0(t=>[523,659,784,1047,1319,1568,2093].forEach((f,i)=>{wood(f,t+i*.055,.12);bell(f*2,t+i*.055,.022,.5)})),
  fan:S0(t=>{[[523,0,.13],[523,.14,.1],[523,.25,.1],[784,.37,.55]].forEach(([f,o,d])=>{horn(f,t+o,d);horn(f*1.26,t+o,d,.035)});[1047,1319,1568,2093].forEach((f,i)=>bell(f,t+.4+i*.07,.05,.8));thump(t,.25);thump(t+.37,.35)}),
  fail:S0(t=>[392,370,330,247].forEach((f,i)=>{wood(f,t+i*.17,.17,.4);osc(f/2,t+i*.17,.3,'triangle',.08,-8)})),
  bad:S0(t=>{osc(196,t,.18,'triangle',.16,-40);osc(147,t+.12,.28,'triangle',.16,-40)}),
  chip:S0((t,n=0)=>{const f=523*Math.pow(2,[0,2,4,7,9][n%5]/12+Math.min(2,(n/5|0)));wood(f,t,.15,.2)}),
  mul:S0((t,n=0)=>{const f=659*Math.pow(2,Math.min(12,n)/12);bell(f,t,.09,.4);wood(f/2,t,.13)}),
  xm:S0((t,n=0)=>{const f=784*Math.pow(2,Math.min(12,n)/12);thump(t,.32,170);[1,1.26,1.5,2].forEach((k,i)=>bell(f*k,t+i*.022,.06,.7))}),
  roll:S0((t,v)=>wood(330+v*26,t,.09,.05)),
  star:S0((t,n=1)=>{const f=1047*Math.pow(2,[0,0,4,7][Math.min(3,n)]/12);bell(f,t,.1,.6);bell(f*1.5,t+.07,.08,.8)}),
  deal:S0((t,i=0)=>{nz(t,.045,.11,'bandpass',2100+i*110,SB,1.6,4200);drip(440+i*36,t+.02,.07,.05)}),
  ratchet:S0((t,k=0)=>{nz(t,.012,.085,'bandpass',2500+k*1600,SB,4);osc(170+k*90,t,.018,'square',.018)}),
  creak:S0(t=>osc(95+Math.random()*50,t,.14,'sawtooth',.035,55)),
  logo:S0(t=>{nz(t,.7,.26,'lowpass',4200,SB,.8,380);thump(t,.4,130);[523,659,784,880,1047,1319].forEach((f,i)=>{wood(f,t+.1+i*.085,.15);bell(f*2,t+.1+i*.085,.03,.7)});[523,659,784,1047].forEach(f=>horn(f,t+.72,.9,.032))}),
  day:S0(t=>{[0,.13,.26].forEach((o,i)=>{thump(t+o,.22+i*.08,130);wood(392*[1,1.26,1.5][i],t+o,.14)});horn(784,t+.4,.45,.04);bell(1568,t+.4,.06,.9)}),
  lordDay:S0(t=>{[0,.3,.6,.75,.9].forEach(o=>thump(t+o,.5,95));horn(110,t,.55,.09);horn(117,t+.6,.8,.09);nz(t+.6,.9,.12,'lowpass',500,SB,1,120)}),
  win:S0(t=>{for(let i=0;i<8;i++)nz(t+i*.045,.03,.05+i*.012,'bandpass',1500,SB,1);thump(t+.38,.5);
    [[523,.38,.16],[659,.55,.16],[784,.72,.16],[1047,.9,1]].forEach(([f,o,d])=>{horn(f,t+o,d,.05);horn(f*.75,t+o,d,.03);wood(f,t+o,.14)});thump(t+.9,.5);
    [1047,1319,1568,2093,2637,3136].forEach((f,i)=>bell(f,t+.95+i*.06,.055,1))}),
  bigwin:S0(t=>{thump(t,.6,90);nz(t,.6,.2,'lowpass',900,SB,1,120);
    [[392,.45,.14],[523,.6,.14],[659,.75,.14],[784,.9,.32],[659,1.24,.14],[784,1.4,1.3]].forEach(([f,o,d])=>{horn(f,t+o,d,.055);horn(f*1.26,t+o,d,.035);thump(t+o,.22)});
    for(let i=0;i<10;i++)bell(1047*Math.pow(2,[0,4,7,12,16,19,24,16,19,24][i]/12),t+1.4+i*.07,.05,1.1)}),
  lose:S0(t=>{thump(t,.45,100);[[392,0],[370,.32],[349,.64],[262,1]].forEach(([f,o],i)=>{horn(f,t+o,i===3?1:.28,.05);osc(f/2,t+o,i===3?1.1:.3,'triangle',.1,i===3?-22:-6)});nz(t+.2,1.6,.05,'bandpass',2600,SB,.5)})
});
/* reel ratchet and line creak while fighting */
{let nx=0,cr=0;(function rt(now){requestAnimationFrame(rt);if(!AC||typeof phase==='undefined'||phase!=='reel'||!F||!F.hold)return;const k=Math.min(1,(F.ten||0)/100);
  if(now>nx){nx=now+105-55*k;sfx.ratchet(k)}if(k>.72&&now>cr){cr=now+170;sfx.creak()}})(0)}

/* ---------- cinematic layer ---------- */
function cine71(html,cls,ms,done){const old=$('cine71');if(old)old.remove();const e=document.createElement('div');e.id='cine71';e.className=cls;e.innerHTML=html;$('game').append(e);
  let fin=false;const end=()=>{if(fin)return;fin=true;clearTimeout(tm);e.classList.add('out');setTimeout(()=>e.remove(),260);done&&done()},tm=setTimeout(end,ms);e.end=end;return e}
const ltr=(t,d0=0,st=.055)=>[...t].map((c,i)=>c===' '?'<i class="sp"></i>':`<i style="animation-delay:${(d0+i*st).toFixed(3)}s">${c}</i>`).join(''),
  cfs=n=>Array.from({length:n},(_,i)=>`<u class="cf7" style="left:${Math.random()*100}%;background:${['#ffd23f','#ff7a59','#5cc8ff','#7fdc8f','#fff6c8'][i%5]};animation-delay:${(.35+Math.random()*.7).toFixed(2)}s;animation-duration:${(1.3+Math.random()).toFixed(2)}s;--x:${Math.round(Math.random()*80-40)}px"></u>`).join('');
function count71(el,to,ms,d0){if(!el)return;el.textContent='0';setTimeout(()=>{const t0=performance.now();(function f(){if(!el.isConnected)return;const k=Math.min(1,(performance.now()-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})()},d0)}

/* start of a market day */
{const _d=dayCard40;dayCard40=function(){if(!G||!G.v71)return _d.apply(this,arguments);
  const lr=lordRule(),lord=lr!==-1,first=!G.final&&!G.round&&!G.day&&!G.intro7;if(first)G.intro7=1;const g=$('game');
  if(first){g.classList.remove('hudin');void g.offsetWidth;g.classList.add('hudin');setTimeout(()=>g.classList.remove('hudin'),1700);const o=document.createElement('div');o.className='iris7';g.append(o);setTimeout(()=>o.remove(),1100);sfx.whoosh()}
  const d0=first?.55:0,pips=G.final?'':`<div class="dpip">${[0,1,2].map(i=>`<span class="${i<G.day?'dn':i===G.day?'nw':''}${i===2?' ld':''}">${i<G.day?'✓':DAYN[i]}</span>`).join('<s></s>')}</div>`;
  G.dealT=performance.now()+(d0+.35)*1000;
  setTimeout(()=>{if(!G||G.ended)return;const e=cine71(`<div class="bnd"><small>${AREAS[G.area].n}${G.final?'':' · '+T`라운드 ${(G.round||0)+1}`}</small><b>${ltr(G.final?T('최종 승부'):DAYN[G.day],.16)}</b><div class="gl">${T('목표')} <em>0</em></div>${pips}${lord?`<p>${lr==='dad'?DADRULE:LRULE[lr]}</p>`:''}</div>`,'day'+(lord?' lord':''),lord?2600:2000);
    count71(e.querySelector('em'),target(),650,380);sfx[lord?'lordDay':'day']()},d0*1000);
  for(let i=0;i<WN();i++)setTimeout(()=>{if(phase==='idle')sfx.deal(i)},(d0+.35)*1000+i*75);
  if(lord&&lr!=='dad')setTimeout(()=>{if(phase==='idle'&&!modalOn())bossCut(BOSS[G.area])},d0*1000+2750)}}
/* water cards are dealt one by one */
{const _l=labels40;labels40=function(){_l.apply(this,arguments);if(!G||!G.v71||!G.dealT)return;const w=G.dealT-performance.now();if(w<-1400)return;document.querySelectorAll('#shl40 .shc').forEach((b,i)=>b.style.animationDelay=Math.round(w+i*75)+'ms')}}

/* market day won */
{const _w=dayWin40;dayWin40=function(){if(!G||!G.v71||G.winCine)return _w.apply(this,arguments);const a=arguments,lr=lordRule(),lord=lr!==-1&&lr!=='dad';G.winCine=1;phase='chest';render();
  const tt=G.final?T('아빠를 이겼다!'):lord?T('주인을 이겼다!'):T('장사 성공!'),big=lord||G.final;
  face('happy',3500);setTimeout(()=>jump(3,18),380);sfx[big?'bigwin':'win']();setTimeout(shake,big?430:380);setTimeout(()=>flash('#fff6c8'),big?430:380);
  const e=cine71(`<div class="ray7"></div>${big?`<div class="ko7">${lord?bossImg(G.area,170):'<img src="chars/dad_win.png" alt="">'}</div>`:''}<img class="ct7" src="chars/cat_win.png" alt=""><b class="t7">${ltr(tt,.36,.06)}</b><div class="sc7"><em>0</em> / ${target()}</div>${cfs(big?70:44)}`,'win'+(big?' big':''),big?3000:2250,()=>{G.winCine=0;G.winCine2=1;_w.apply(this,a)});
  count71(e.querySelector('em'),G.score,700,560);setTimeout(()=>{if(e.isConnected)e.onclick=e.end},500)}}
/* market day lost */
{const _f=fail40;fail40=function(){if(!G||!G.v71)return _f.apply(this,arguments);G.lost=1;_f.apply(this,arguments);$('game').classList.add('sad');sfx.lose();muffle(true);
  const rain=Array.from({length:34},()=>`<u class="rn7" style="left:${Math.random()*110-5}%;animation-delay:${(-Math.random()*.7).toFixed(2)}s"></u>`).join('');
  cine71(`${rain}<b class="t7">${ltr(T('장사를 망쳤어요…'),.25,.09)}</b><div class="sc7">${G.score} / ${target()}</div>`,'lose',2700)}}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);const g=$('game');g.classList.toggle('sad',!!(G&&G.lost));const d=!G?0:G.final?3:G.day||0;if(g.dataset.tod!==''+d)g.dataset.tod=d}}
/* run summary: rows arrive one by one, shells ring at the end */
{const _e=endRun40;endRun40=function(win){const r=_e.apply(this,arguments),R=$('panel').querySelector('.rows');if(R){R.classList.add('seq');[...R.children].forEach((x,i)=>{const d=220+i*240,tot=x.classList.contains('tot');x.style.animationDelay=d+'ms';setTimeout(()=>{if(x.isConnected)tot?sfx.lvl():sfx.chip(i)},d)});
  $('panel').insertAdjacentHTML('beforeend',`<img class="ec7" src="chars/cat_${win?'win':'idle'}.png" alt="">`+(win?cfs(40):''))}return r}}

/* ---------- title: the logo is fished out of the river ---------- */
let TITLED=0,TJ=0;
{const _t=title;title=function(){_t.apply(this,arguments);const t=$('title'),L=t.querySelector('.tlogo'),B=t.querySelector('.tbtns');if(!L)return;const again=TITLED;TITLED=1;t.classList.toggle('again',!!again);
  const W=LANG==='en'?[['Lucky','k1'],['Cat','k2'],['Fishing','k3']]:[['냥이','k1'],['운빨','k2'],['낚시','k3']],b=L.querySelector('b'),d0=again?0:.75;let n=0;
  b.innerHTML='<s class="ln7"></s>'+W.map(([w,c])=>`<span class="${c}">${[...w].map(ch=>`<i style="--d:${(d0+(n++)*.085).toFixed(2)}s">${ch}</i>`).join('')}</span>`).join('');
  t.querySelectorAll('.tcat,.tdad').forEach(x=>x.remove());
  const sm=document.createElement('div');sm.className='tsm';['tAch','tSet','tLang'].forEach(k=>$(k)&&sm.append($(k)));B.append(sm);
  [...B.children].forEach((x,i)=>x.style.animationDelay=(again?0:1.55+i*.1)+'s');
  if(!again)setTimeout(()=>{if(!t.classList.contains('on')||!ST)return;splash(200,120,3);if(AC&&AC.state==='running')sfx.logo()},700);
  clearInterval(TJ);TJ=setInterval(()=>{if(!t.classList.contains('on')){clearInterval(TJ);return}if(!ST||document.hidden)return;const P=AREAS[G?G.area:0].fish.filter(f=>!f[5].includes('junk'));fishJump(215+Math.random()*130,150+Math.random()*30,P[Math.random()*P.length|0][0],1100)},2600);
  if(ST&&ST.cameras){const c=ST.cameras.main;ST.tweens.killTweensOf(c);c.setZoom(ZM*1.14)}}}
new MutationObserver(()=>{if($('title').classList.contains('on')||!ST)return;const c=ST.cameras.main;ST.tweens.killTweensOf(c);if(c.zoom!==ZM)ST.tweens.add({targets:c,zoom:ZM,duration:900,ease:'Cubic.easeInOut',onComplete:()=>c.setZoom(ZM)})}).observe($('title'),{attributes:true,attributeFilter:['class']});

/* light of the day: morning, afternoon, sunset (lord), night (dad) */
$('scene').insertAdjacentHTML('afterend','<div id="lit7"><i class="m"></i><i class="r"></i>'+Array.from({length:12},(_,i)=>`<u style="left:${6+i*8}%;top:${38+(i*37)%46}%;animation-delay:${-(i*.7)}s"></u>`).join('')+'</div>');
{const st=document.createElement('style');st.textContent=`
#lit7{position:absolute;inset:0;pointer-events:none;overflow:hidden}#lit7 i{position:absolute;inset:0;transition:opacity 1.2s}
#lit7 .m{mix-blend-mode:multiply;background:linear-gradient(#fff,#fff)}
#lit7 .r{inset:-30% -20%;mix-blend-mode:screen;opacity:.5;background:repeating-conic-gradient(from 96deg at 6% 4%,#ffe9a800 0deg,#ffe9a838 3deg,#ffe9a800 7deg,#ffe9a81c 11deg,#ffe9a800 15deg);-webkit-mask:radial-gradient(circle at 6% 4%,#000,transparent 62%);mask:radial-gradient(circle at 6% 4%,#000,transparent 62%);animation:lr7 9s ease-in-out infinite alternate;transform-origin:6% 4%}@keyframes lr7{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}
[data-tod="1"] #lit7 .m{background:linear-gradient(#ffe2b0,#fff0d2 45%,#ffd9a0)}[data-tod="1"] #lit7 .r{opacity:.8}
[data-tod="2"] #lit7 .m{background:linear-gradient(#ff9d7a,#ffb98a 34%,#c98fb0 62%,#8a78b8)}[data-tod="2"] #lit7 .r{opacity:.65;filter:hue-rotate(-18deg)}
[data-tod="3"] #lit7 .m{background:linear-gradient(#4a5aa8,#6a78c0 45%,#4a5a98)}[data-tod="3"] #lit7 .r{opacity:.12}
#lit7 u{position:absolute;width:3px;height:3px;background:#fff3a0;box-shadow:0 0 6px 2px #ffe14daa;opacity:0;display:none}[data-tod="2"] #lit7 u,[data-tod="3"] #lit7 u{display:block;animation:ff7 5s ease-in-out infinite}@keyframes ff7{0%,100%{opacity:0;transform:none}30%{opacity:.9;transform:translate(9px,-12px)}60%{opacity:.2;transform:translate(-6px,-20px)}80%{opacity:.9;transform:translate(4px,-30px)}}
#game #scene{transition:filter .8s}#game.sad #scene{filter:grayscale(.85) brightness(.62)}
#say71{z-index:8!important}#game:has(#modal.on) #say71,#game:has(#cine71) #say71{display:none}
/* water cards: paper look, gentle bobbing */
#game #shl40 .fc.hb{background:linear-gradient(160deg,#fffdf4,#ffeccb 78%,#f3d8a8);box-shadow:inset 0 0 0 1px #ffffffb0,0 2px 0 #2a0f20,0 5px 6px #06202e66}
#game #shl40 .fc.hb.ln{background:linear-gradient(160deg,#fafeff,#d6eeff 80%,#b4dcf5)}#game #shl40 .fc.hb.wd{background:linear-gradient(135deg,#fff7c4,#ffe27a 55%,#ffc93f);animation-name:shin}
#shl40 .shc{rotate:0deg;transition:filter .12s,scale .12s}@media(hover:hover){#shl40 .shc:hover{scale:1.1;filter:drop-shadow(0 0 5px #fff6b0)}}
@keyframes bob7{to{translate:0 -3px}}#hcards .fc:not(.e){box-shadow:inset 0 0 0 1px #ffffff90,0 2px 0 #2a0f20,0 4px 5px #0005}
/* HUD drops in on the first day */
@keyframes hT{from{translate:0 -190px}60%{translate:0 6px}}@keyframes hB{from{translate:0 130px}60%{translate:0 -5px}}@keyframes hR{from{translate:160px 0}60%{translate:-5px 0}}
#game.hudin .hsign{animation:hT .75s .45s backwards}#game.hudin #shelf{animation:hT .75s .55s backwards}#game.hudin #dayp{animation:hT .75s .65s backwards}#game.hudin .hbtns,#game.hudin #sndBtn{animation:hR .6s .7s backwards}#game.hudin .items,#game.hudin #act,#game.hudin #hbtn40,#game.hudin #adj40{animation:hB .6s .75s backwards}
.iris7{position:absolute;left:135px;top:240px;width:0;height:0;border-radius:50%;box-shadow:0 0 0 900px #06121c;z-index:54;pointer-events:none;animation:ir7 1s cubic-bezier(.5,0,.4,1) forwards}@keyframes ir7{15%{width:90px;height:90px;margin:-45px}35%{width:90px;height:90px;margin:-45px}to{width:1500px;height:1500px;margin:-750px}}
/* cinematics */
#cine71{position:absolute;inset:0;z-index:50;overflow:hidden;text-align:center;color:#fff4df;transition:opacity .25s}#cine71.out{opacity:0;pointer-events:none}#cine71.day{pointer-events:none}
#cine71 i{font-style:normal;display:inline-block}#cine71 i.sp{width:.35em}
#cine71 .bnd{position:absolute;left:0;right:0;top:64px;height:126px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(90deg,#1c3f5200,#1c3f52f2 18%,#1c3f52f2 82%,#1c3f5200);animation:bn7 .32s cubic-bezier(.2,.9,.3,1)}#cine71 .bnd:before,#cine71 .bnd:after{content:'';position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,#ffe08a00,#ffe08a 25%,#ffe08a 75%,#ffe08a00)}#cine71 .bnd:before{top:4px}#cine71 .bnd:after{bottom:4px}@keyframes bn7{from{transform:scaleY(0)}}
#cine71.lord .bnd{background:linear-gradient(90deg,#5a122000,#5a1220f5 18%,#5a1220f5 82%,#5a122000)}
#cine71 small{font:11px/14px 'Galmuri11',sans-serif;color:#cfe8f0}#cine71.lord small{color:#ffc9b0}#cine71 .bnd b{font:400 32px/38px 'Galmuri14',sans-serif;color:#ffe08a;text-shadow:2px 2px 0 #2a0f20}#cine71 .bnd b i{animation:lt7 .38s cubic-bezier(.3,1.7,.5,1) backwards}@keyframes lt7{from{transform:translateY(-26px) scale(1.5);opacity:0}}
#cine71 .gl{font:11px/18px 'Galmuri11',sans-serif}#cine71 .gl em{font:400 16px/18px 'Galmuri14',sans-serif;font-style:normal;color:#fff}#cine71 .bnd p{margin:2px 0 0;font:9px/12px 'Galmuri9',sans-serif;color:#ffd0c0}
#cine71 .dpip{display:flex;align-items:center;margin-top:4px;font:9px/13px 'Galmuri9',sans-serif}#cine71 .dpip span{padding:1px 7px;background:#0b2230;color:#8fb3c0;border:1px solid #3f6a7c}#cine71 .dpip .nw{background:#ffd23f;color:#3a1f0c;border-color:#fff3b0}#cine71 .dpip .dn{color:#7fdc8f}#cine71 .dpip .ld:not(.nw){color:#ff9a7a}#cine71 .dpip s{width:12px;height:1px;background:#6a94a4}
#cine71.win{background:radial-gradient(circle at 50% 46%,#ffcf5a55,#0a1c2ae0 74%);animation:fi7 .3s;cursor:pointer}@keyframes fi7{from{opacity:0}}
#cine71 .ray7{position:absolute;left:50%;top:46%;width:1000px;height:1000px;margin:-500px;background:repeating-conic-gradient(#ffe08a40 0 9deg,#ffe08a00 9deg 20deg);-webkit-mask:radial-gradient(circle,#000 8%,transparent 58%);mask:radial-gradient(circle,#000 8%,transparent 58%);animation:sp7 16s linear infinite,zi7 .5s .36s backwards}@keyframes sp7{to{rotate:360deg}}@keyframes zi7{from{scale:0}}
#cine71 .ct7{position:absolute;left:50%;top:150px;height:118px;margin-left:-60px;image-rendering:pixelated;filter:drop-shadow(3px 4px 0 #0007);animation:up7 .5s .12s cubic-bezier(.3,1.6,.5,1) backwards,hp7 .42s .75s ease-in-out infinite alternate}@keyframes up7{from{translate:0 260px}}@keyframes hp7{to{transform:translateY(-9px)}}
#cine71 .t7{position:absolute;left:0;right:0;top:84px;font:400 48px/56px 'Galmuri14',sans-serif;color:#ffe14d;text-shadow:2px 0 #7a2c0c,-2px 0 #7a2c0c,0 2px #7a2c0c,0 -2px #7a2c0c,3px 5px 0 #3a1408}#cine71.win .t7 i{animation:st7 .34s cubic-bezier(.3,1.5,.5,1) backwards}@keyframes st7{from{transform:scale(3.2);opacity:0}}
#cine71 .sc7{position:absolute;left:0;right:0;top:284px;font:400 16px/22px 'Galmuri14',sans-serif;text-shadow:1px 2px 0 #2a0f20;animation:fi7 .3s .5s backwards}#cine71 .sc7 em{font:400 26px/26px 'Galmuri14',sans-serif;font-style:normal;color:#fff}
#cine71.big .ct7{left:44%;margin-left:-130px}#cine71 .ko7{position:absolute;left:58%;top:168px;width:170px;animation:ko7 1.5s .3s cubic-bezier(.5,0,.8,.6) both}#cine71 .ko7 img{height:100px;image-rendering:pixelated}#cine71 .ko7 .pic{display:block;image-rendering:pixelated}@keyframes ko7{0%{transform:none}10%{transform:translateX(-7px) rotate(-5deg)}20%{transform:translateX(7px) rotate(5deg)}32%{transform:translateY(-34px) rotate(10deg)}100%{transform:translate(90px,300px) rotate(130deg)}}
.cf7{position:absolute;top:-12px;width:5px;height:8px;animation:cf7 2s linear backwards;text-decoration:none;pointer-events:none}@keyframes cf7{from{transform:translateY(-10px)}to{transform:translate(var(--x),385px) rotate(740deg)}}
#cine71.lose{background:linear-gradient(#0a1422a0,#0a1422d8);animation:fi7 .6s}#cine71.lose .t7{top:130px;font-size:38px;color:#c9d6e4;text-shadow:2px 3px 0 #10182a}#cine71.lose .t7 i{animation:dr7 .7s cubic-bezier(.3,0,.3,1.5) backwards}@keyframes dr7{from{transform:translateY(-130px) rotate(-24deg);opacity:0}}#cine71.lose .sc7{top:192px;color:#9fb0c4}
.rn7{position:absolute;top:-40px;width:1px;height:26px;background:linear-gradient(#bcd8f000,#bcd8f0a0);animation:rn7 .7s linear infinite}@keyframes rn7{to{transform:translate(-34px,430px)}}
#panel{overflow-x:hidden}.ec7{position:absolute;right:26px;top:8px;height:58px;image-rendering:pixelated;animation:up7 .5s .2s backwards}
/* title */
#game .title{background:linear-gradient(#071a2a8c,#071a2a14 34%,#071a2a30 62%,#071a2ad0);backdrop-filter:none;justify-content:flex-start;padding-top:44px;gap:0}
#game .tl{display:block}#game .tlogo{margin:0 0 20px}#game .tlogo b{position:relative;display:inline-flex;gap:12px;font:400 56px/64px 'Galmuri14',sans-serif;animation:none;text-shadow:none}#game .tlogo b span{display:inline-flex;font:inherit;color:#fff8e6}#game .tlogo b .k2{color:#ffd83d}#game .tlogo b .k3{color:#8fe3ff}
#game .tlogo b i{font-style:normal;display:block;text-shadow:3px 0 #4a1f0c,-3px 0 #4a1f0c,0 3px #4a1f0c,0 -3px #4a1f0c,2px 2px #4a1f0c,-2px -2px #4a1f0c,2px -2px #4a1f0c,-2px 2px #4a1f0c,3px 7px 0 #2a0f20;animation:lg7 .7s var(--d) cubic-bezier(.25,1.5,.5,1) backwards,wv7 2.6s calc(var(--d) + .8s) ease-in-out infinite}@keyframes lg7{from{transform:translateY(190px) rotate(18deg);opacity:0}40%{opacity:1}}@keyframes wv7{0%,100%{translate:0 0}50%{translate:0 -5px}}
#game .tlogo span{font:13px/16px 'Galmuri11',sans-serif}#game .ln7{position:absolute;left:50%;bottom:52px;width:2px;height:130px;background:#ffffffc0;text-decoration:none;transform-origin:top;animation:ln7 1.35s backwards;opacity:0}@keyframes ln7{0%{opacity:1;transform:translateY(-160px)}45%{opacity:1;transform:translateY(130px)}58%{opacity:1;transform:translateY(130px)}96%{opacity:1;transform:none}to{opacity:0}}
#game .title.again .ln7{display:none}
#game .title .tbtns{width:236px;gap:7px;margin-top:22px;animation:none}#game .title .tbtns>*{animation:bu7 .45s cubic-bezier(.3,1.4,.5,1) backwards}@keyframes bu7{from{translate:0 60px;opacity:0}}
#game .title .tbtns button{color:#fff4df;text-shadow:1px 1px 0 #3a1f0c;background:none;box-shadow:none;border:9px solid transparent;border-image:url(ui/dlg.png) 30 fill/9px stretch;padding:3px 8px;transition:filter .12s,scale .12s}#game .title .tbtns button:hover{filter:brightness(1.22);scale:1.04}#game .title .tbtns .go{color:#ffe14d;font:400 17px/22px 'Galmuri14',sans-serif}
.tsm{display:flex;gap:5px}.tsm button{flex:1;font:10px/14px 'Galmuri11',sans-serif!important;padding:2px 0!important;white-space:nowrap}
#game .tfoot{position:absolute;bottom:10px;left:0;right:0;text-align:center}
@media(prefers-reduced-motion:reduce){#cine71 .ray7,#lit7 .r{animation:none}}`;document.head.appendChild(st)}
