/* V745: things that ride on the water cards - catch now, wait or leave it */
const EV85={
 shell:{n:T('조개'),i:48,w:3,d:T('★ 2개 이상으로 낚으면 진주가 나와 코인 +5, 아니면 코인 +1')},
 bottle:{n:T('유리병 편지'),i:49,w:3,t:3,d:T('떠내려가기 전에 낚으면 족보 레벨, 미끼, 코인 중 하나를 얻어요')},
 otter:{n:T('도둑 수달'),i:50,w:3,t:3,bad:1,d:T('늦기 전에 이 카드를 낚지 않으면 어망에서 숫자가 가장 큰 물고기를 훔쳐 가요. 쫓아내면 코인 +3')},
 turtle:{n:T('거북이'),i:51,w:2,d:T('이 카드를 낚으면 캐스팅이 줄지 않아요')},
 fry:{n:T('새끼 떼'),i:52,w:3,d:T('이 카드를 낚으면 양옆 카드도 값 +15')},
 weed:{n:T('엉킨 수초'),i:53,w:2,d:T('낚으려면 캐스팅이 1번 더 들어요. 대신 값 +40')},
 eel:{n:T('전기뱀장어'),i:54,w:2,d:T('이 카드를 낚으면 양옆 카드가 달아나고 손맛 ✦ +2')},
 comet:{n:T('별똥별'),i:55,w:2,t:1,d:T('다음에 던지면 사라져요. 지금 낚으면 ★ 2개를 더 받아요')}};
for(const k in EV85)PK79[k]=EV85[k].i;PK79.pearl=56;
pk79=function(k,sz){const i=PK79[k],q=sz/96;return `<i class="pic ric2 pk79" style="width:${sz}px;height:${sz}px;background-size:${960*q}px ${576*q}px;background-position:-${i%10*sz}px -${(i/10|0)*sz}px"></i>`};
const evOn85=()=>G&&G.v71&&!G.final&&!((META.runs||0)<1&&G.round===0&&G.day===0);
function evPick85(){const L=Object.keys(EV85).filter(k=>!(k==='otter'&&(G.net.length<2||lordRule()!==-1))&&!G.shc.some(c=>c.ev===k)&&!(k==='weed'&&G.casts<3));let r=Math.random()*L.reduce((a,k)=>a+EV85[k].w,0);for(const k of L)if((r-=EV85[k].w)<=0)return k;return L[0]}
{const _f=fillW;fillW=function(){const r=_f.apply(this,arguments);if(!evOn85()||!G.shc||!G.evt)return r;G.evt=0;
  G.shc.forEach(c=>{if(c.ev&&EV85[c.ev].t&&!c.evf&&--c.evn<=0){const k=c.ev;c.ev=null;if(k==='otter')steal85()}else if(c.evf)c.evf=0});
  if(G.shc.filter(c=>c.ev).length<2&&Math.random()<.34){const L=G.shc.filter(c=>!c.wild&&!c.ev&&!c.wp&&!c.tr&&!c.fl);if(L.length){const c=L[rnd76(L.length)],k=evPick85();if(k){c.ev=k;c.evn=EV85[k].t||0;c.evj=1;if(k==='otter')rec('otter',.55);else rec('plip',.4)}}}return r}}
function steal85(){let b=-1;G.net.forEach((x,i)=>{if(!x.wild&&(b<0||x.r>G.net[b].r))b=i});if(b<0)return;const x=G.net.splice(b,1)[0];G.sel=[];if(G.sm85)return;vox('eotter',3);const e=document.createElement('div');e.className='st85';e.innerHTML=`${pk79('otter',60)}<div><b>${T('도둑 수달!')}</b><p>${T`${TR(x.n)} ${x.r?RL[x.r]:''}을(를) 훔쳐 갔어요`}</p></div>`;$('game').append(e);setTimeout(()=>e.remove(),2300);shake();setTimeout(render,30)}
/* what the caught card's rider does; nb = the cards that were next to it */
function evDo85(c,st,nb){const k=c.ev;c.ev=null;const say=(t,col)=>G.sm85||setTimeout(()=>popText(F.bx||200,(F.by||150)-52,t,col||'#ffe14d'),1000),live=nb.filter(x=>x&&G.shc&&G.shc.includes(x));
  if(k==='shell'){const p=st>=2;G.coins+=p?5:1;say(p?T('진주! 코인 +5'):T('빈 조개… 코인 +1'),p?'#ffe14d':'#cfd8dc');p&&!G.sm85&&(rec('coins',.8),fx85('pearl',T('진주를 찾았어요!'),T('코인')+' +5'))}
  if(k==='bottle'){const r=Math.random();if(r<.4){const h=['p1','p2','t3','st','fl','fh'][rnd76(6)];G.hl[h]=hlv(h)+1;G.sm85||fx85('bottle',T('편지에 족보 비법이 있었어요!'),`${HANDS[h][0]} Lv${hlv(h)}`)}else if(r<.75&&G.cons.length<CMAX){const b=rollBait79(G.cons);G.cons.push(b);G.sm85||fx85(b,T('병 속에 미끼가 있었어요!'),CONS[b].n)}else{G.coins+=4;G.sm85||(rec('coins',.8),fx85('bottle',T('병 속에 동전이 있었어요!'),T('코인')+' +4'))}}
  if(k==='otter'){G.coins+=3;say(T('수달을 쫓아냈어요! 코인 +3'))}
  if(k==='turtle'){G.casts++;say(T('캐스팅이 그대로예요!'),'#9fe08a')}
  if(k==='fry'){live.forEach(x=>{x.fat=(x.fat||0)+15;x.up85=(x.up85||0)+15});if(live.length)say(T('양옆 카드 값 +15'),'#ffc58a')}
  if(k==='weed'){c.fat=(c.fat||0)+40;say(T('풀었다! 값 +40'),'#9fe08a')}
  if(k==='eel'){live.forEach(x=>{G.shc.splice(G.shc.indexOf(x),1);if(x.did&&G.pile)G.pile.push(x.did)});G.tas=Math.min(tasMax(),(G.tas||0)+2);G.sm85||rec('zap',.6);say(T('찌릿! 손맛 ✦ +2'),'#fff27a')}}
function fx85(k,a,b){const e=document.createElement('div');e.className='st85 ok';e.innerHTML=`${pk79(k,60)}<div><b>${a}</b><p>${b}</p></div>`;setTimeout(()=>{$('game').append(e);setTimeout(()=>e.remove(),2000)},1000)}
{const _c=castLine40;castLine40=function(aim){const L=G&&G.shc?G.shc.slice():[],i=typeof aim==='number'?aim:-1,c=L[i];if(c&&c.ev==='weed'&&G.casts<2&&phase==='idle'&&!modalOn())return say(T('엉킨 수초를 풀려면 캐스팅이 2번 남아 있어야 해요.'));
  const b=G&&G.casts,r=_c.apply(this,arguments);if(G&&G.casts<b){G.evt=1;if(c&&c===F.next){F.nb85=[L[i-1],L[i+1]];if(c.ev==='weed'){G.casts--;render()}}}return r};castLine=castLine40}
{const _l=land40;land40=function(){const c=F.next;if(c&&c.ev&&G.v71){if(c.ev==='comet'){F.perf=Math.min(3,(F.perf||0)+2);setTimeout(()=>popText(F.bx||200,(F.by||150)-52,T('별똥별! ★ +2'),'#ffe14d'),1000);c.ev=null}else evDo85(c,(F.hookG===2?1:0)+(F.perf||0),F.nb85||[])}return _l.apply(this,arguments)};land=land40}
{const _l=labels40;labels40=function(){_l.apply(this,arguments);const L=$('shl40');if(!L||!G||!G.shc)return;L.querySelectorAll('[data-s]').forEach(b=>{const c=G.shc[+b.dataset.s];if(!c)return;
   if(c.up85)b.insertAdjacentHTML('beforeend',`<span class="up85">+${c.up85}</span>`);
   if(!c.ev)return;const E=EV85[c.ev],p=(b.dataset.tip||'|||').split('|');p[3]=(p[3]?p[3]+'<br>':'')+qa('<b>'+E.n+'</b> '+E.d+(E.t?' · '+(c.evn>1?T`${c.evn}번 남았어요`:T('이번이 마지막이에요')):''));b.dataset.tip=p.join('|');b.classList.add('ev85');if(E.bad)b.classList.add('bd85');
   b.insertAdjacentHTML('beforeend',`<span class="ei85${c.evj?' in':''}">${pk79(c.ev,30)}${E.t?`<u>${c.evn}</u>`:''}</span>`);
   if(c.evj){c.evj=0;if(!(META.ev85||{})[c.ev]){(META.ev85=META.ev85||{})[c.ev]=1;saveMeta();const k=c.ev;setTimeout(()=>evNew85(k),350)}}})}}
/* the first time one shows up, a small note says what it does */
function evNew85(k){const E=EV85[k],o=$('en85');if(o)o.remove();const e=document.createElement('div');e.id='en85';e.innerHTML=`${pk79(k,44)}<div><b>${E.n}</b><p>${E.d}</p></div>`;e.onclick=()=>e.remove();$('game').append(e);setTimeout(()=>e.remove(),7000)}
{const _m=mixFx84;mixFx84=function(m){const r=_m.apply(this,arguments);rec('mix',.6);if(m)vox('emix',2);return r}}
{const _b=bad84;bad84=function(){const r=_b.apply(this,arguments);vox('eshady',2);return r}}
{const st=document.createElement('style');st.textContent=`
#shl40 .ei85{position:absolute;left:50%;top:-29px;width:30px;height:30px;margin-left:-15px;z-index:5;line-height:0;pointer-events:none;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff);animation:ei85 1.6s ease-in-out infinite}#shl40 .ei85.in{animation:ej85 .5s cubic-bezier(.3,1.7,.5,1),ei85 1.6s .5s ease-in-out infinite}@keyframes ei85{50%{transform:translateY(-3px)}}@keyframes ej85{from{transform:translateY(26px) scale(.3);opacity:0}}
#shl40 .ei85 u{position:absolute;right:-5px;top:0;min-width:11px;height:12px;background:#2a1a10;color:#ffe14d;border:1px solid #ffe14d;font:9px/11px 'Galmuri9',sans-serif;text-align:center;text-decoration:none;box-sizing:border-box}#shl40 .bd85 .ei85 u{background:#b0392a;color:#fff;border-color:#fff}
#game .fc.ev85{box-shadow:0 0 0 2px #fff6c8,0 0 8px 2px #fff6c888!important;overflow:visible}#game .fc.bd85{box-shadow:0 0 0 2px #e0503a,0 0 8px 2px #e0503a99!important}
#shl40 .up85{position:absolute;right:1px;bottom:1px;font:9px/11px 'Galmuri9',sans-serif;color:#fff;background:#d0702a;padding:0 2px;z-index:4}
.st85{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:30;pointer-events:none;display:flex;gap:10px;align-items:center;background:#2a1a10ee;border:3px solid #e0503a;padding:8px 16px;white-space:nowrap;animation:mx84 .35s cubic-bezier(.3,1.6,.5,1)}.st85.ok{border-color:#ffd23f}.st85 b{display:block;font:400 15px/21px 'Galmuri11',sans-serif;color:#fff6dc}.st85 p{margin:0;font:12px/16px 'Galmuri11',sans-serif;color:#ffd9a0}
#en85{position:absolute;left:50%;top:98px;transform:translateX(-50%);z-index:20;display:flex;gap:10px;align-items:center;width:max-content;max-width:430px;box-sizing:border-box;background:#fff6dcf5;border:3px solid #4a2c1a;padding:6px 12px;cursor:pointer;animation:mx84b .3s}@keyframes mx84b{from{opacity:0}}#en85>i{flex:none}#en85 b{display:block;font:400 13px/18px 'Galmuri11',sans-serif;color:#7a4426}#en85 p{margin:0;font:11px/15px 'Galmuri11',sans-serif;color:#3b1f2b;word-break:keep-all}#game:has(#modal.on) #en85{display:none}
`;document.head.appendChild(st)}
