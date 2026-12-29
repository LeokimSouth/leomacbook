/* V744: baits can be mixed on one hook (nine hidden recipes), a bait for each spot, and packs that make you choose */
const MX84={
 feast:{n:T('임금님 밥상'),a:'cMill',b:'cHoney',d:T('숫자 1~5 물고기를 낚으면 오늘만 K가 돼요')},
 guide:{n:T('길잡이 떡밥'),a:'cScent',b:'cGlow',d:T('섞자마자 캐스팅 +3')},
 treas:{n:T('보물 미끼'),a:'cLure',b:'cGold',d:T('낚을 때마다 코인 +2 더')},
 stew:{n:T('잡탕 미끼'),a:'cHard',b:'cLong',d:T('모양 미끼 두 가지를 섞어요. 두 모양 물고기는 값 +20 더')},
 spark:{n:T('반짝 물풀'),a:'cWeed',b:'cLure',d:T('낚는 물고기마다 오늘만 특성이 생겨요')},
 court:{n:T('왕의 향기'),a:'cScent',b:'cHoney',d:T('J·Q·K를 낚으면 1마리 더 따라와요')},
 tonic:{n:T('보약 떡밥'),a:'cMill',b:'cWeed',d:T('낚는 물고기는 값이 영영 10 올라요')},
 moon:{n:T('달빛 루어'),a:'cGlow',b:'cLure',d:T('★이 1개 더 붙어요')},
 dough:{n:T('무지개 반죽'),a:'cAll',b:'*',d:T('만능 떡밥에 아무거나 섞어요. 3번이 아니라 6번 써요')}};
const SUB84=['cSmall','cBig','cLong','cHard'];
Object.assign(PK79,{feast:32,guide:33,treas:34,stew:35,spark:36,court:37,tonic:38,moon:39,dough:40,cLocal:41,pX:42,bswap:43,bsuit:44,bfat:45,bdebt:46,bfour:47,bglass:26,bhand:23,bbait:22});
pk79=function(k,sz){const i=PK79[k],q=sz/96;return `<i class="pic ric2 pk79" style="width:${sz}px;height:${sz}px;background-size:${960*q}px ${480*q}px;background-position:-${i%10*sz}px -${(i/10|0)*sz}px"></i>`};
function mix84(a,b){if(a==='cAll'||b==='cAll')return 'dough';if(SUB84.includes(a)&&SUB84.includes(b))return 'stew';for(const k in MX84){const M=MX84[k];if((M.a===a&&M.b===b)||(M.a===b&&M.b===a))return k}return null}
function hb84(k){const h=G&&G.hb;return !!(h&&(h.k===k||h.k2===k))}
bset79=function(s){const h=G&&G.hb;if(!h)return 0;return [h.k,h.k2].reduce((n,k)=>n+(HB79[k]&&(HB79[k].s===s||HB79[k].s==='*')?1:0),0)};
/* the bait of the place */
const LOC84=[T('물속 카드를 모두 새로 부르고 캐스팅 +1'),T('지금 물속 카드의 숫자가 모두 보여요'),T('지금 물속 카드가 모두 값 +15. 다음 3번은 떠내려가지 않아요'),T('지금 물속 카드 모두에 도깨비불이 붙어요'),T('오늘의 시세를 어망에 가장 많은 모양으로 바꿔요'),T('당장 큰 파도를 부르고 보물이 3개 실려 와요')];
CONS.cLocal={n:T('토박이 미끼'),b:'rice'};Object.defineProperty(CONS.cLocal,'d',{enumerable:true,get:()=>LOC84[sp83()||0]});BW79.cLocal=3;
function local84(){const a=sp83();G.shc&&spawnShadows40();
  if(a===0){G.casts++;retShc();if(ST)ST.shOk=false}
  else if(a===4){const n={};G.net.forEach(x=>{if(!x.wild)n[x.suit]=(n[x.suit]||0)+1});const s=Object.keys(n).sort((x,y)=>n[y]-n[x])[0]||SK[rnd76(4)];G.mk=s}
  else if(a===5){G.wv=3;G.tr84=2;if(ST)ST.shOk=false}
  else{(G.shc||[]).forEach(c=>{if(a===1)c.cl=1;if(c.wild)return;if(a===2)c.fl=1;if(a===3&&!c.m&&!c.wp)c.wp=rt79()});if(a===2)G.st84=3}}
{const _f=fillW;fillW=function(){const r=_f.apply(this,arguments);if(G&&G.tr84&&G.shc){const L=G.shc.filter(c=>!c.tr);while(G.tr84-->0&&L.length)L.splice(rnd76(L.length),1)[0].tr=1;G.tr84=0}return r}}
{const _u=useCons;useCons=function(i){if(phase!=='idle'||modalOn()||!G)return;const k=G.cons[i],o=G.hb;if(!k)return;
  if(k==='cLocal'){G.cons.splice(i,1);G.baitDay=(G.baitDay||0)+1;sfx.item();sparkles(CATPOS[G.area][0],CATPOS[G.area][1]-40,'#ffe08a',18);local84();say(T`${CONS[k].n} 사용! ${CONS[k].d}.`);render();return}
  const kp=HB79[k]&&G.shc?G.shc.filter(c=>c.fl||c.wp||c.tr||c.cl||c.ev):[];if(kp.length)G.shc=G.shc.filter(c=>!kp.includes(c));
  _u.apply(this,arguments);if(kp.length)G.shc=kp.concat(G.shc||[]);if(!HB79[k]||!G.hb||G.hb===o)return;const h=G.hb;if(!o||!(o.n>0)||o.x)return;
  if(o.k===k||o.k2===k){h.n=Math.min(6,o.n+3);if(o.k2){h.k=o.k;h.k2=o.k2;h.mx=o.mx}render();return}
  h.k2=o.k;const m=h.mx=mix84(k,o.k);if(m==='dough')h.n=6;if(m==='guide')G.casts+=3;mixFx84(m,k,o.k);render()};useItem=useCons}
function mixFx84(m,a,b){rec('splash',.5);if(!m){banner(T('미끼 두 개를 섞었어요!'),1);return}
  const f=!(META.mix||{})[m];(META.mix=META.mix||{})[m]=1;saveMeta();sfx.star(3);if(f){G.coins+=3;setTimeout(()=>rec('coins',.8),500)}
  const e=document.createElement('div');e.className='mxf84';e.innerHTML=`<span>${pk79(a,34)}<b>+</b>${pk79(b,34)}</span>${pk79(m,72)}<div><small>${f?T('새로 찾은 특제 미끼! 코인 +3'):T('특제 미끼')}</small><b>${MX84[m].n}</b><p>${MX84[m].d}</p></div>`;$('game').append(e);setTimeout(()=>e.classList.add('out'),f?2600:1500);setTimeout(()=>e.remove(),f?3000:1900)}
{const _g=genShadows40;genShadows40=function(){if(G&&G.hb&&G.hb.k2&&G.hb.n>0&&G.pile&&G.shc&&G.shc.length)front79(G.hb.k2,1);return _g.apply(this,arguments)}}
{const _b=bait79;bait79=function(c){_b(c);const h=G.hb;if(!h||h.x||!h.k2)return;G.hb={k:h.k2,n:h.n};_b(c);G.hb=h;const m=h.mx,q=!c.wild,say=(t,k)=>setTimeout(()=>popText(F.bx||200,(F.by||150)-48,t,k),1100);
  if(m==='feast'&&q&&c.r<=5){c.r=13;c.t=rkT(13);say(T('K가 됐어요!'),'#ffd23f')}
  if(m==='treas'){G.coins+=2;say(T('코인')+' +2','#ffd23f')}
  if(m==='stew'&&q&&(c.suit===HB79[h.k].suit||c.suit===HB79[h.k2].suit))c.fat=(c.fat||0)+20;
  if(m==='spark'&&!c.m){c.m=rt79();say(TR79[c.m].n+'!','#d8b4ff')}
  if(m==='court'&&c.r>=11){G.twin=1;say(T('1마리 더!'),'#ff9fd0')}
  if(m==='tonic'&&q){c.fat=(c.fat||0)+10;const d=c.did&&G.deck.find(x=>x.id===c.did);if(d)d.fat=(d.fat||0)+10;say(T('영영 값 +10'),'#9fe08a')}
  if(m==='moon')F.perf=Math.min(3,(F.perf||0)+1)}}
{const _c=castLine40;castLine40=function(){const b=G&&G.casts,r=_c.apply(this,arguments);if(G&&G.st84>0&&G.casts<b){G.flow=0;G.st84--}return r};castLine=castLine40}
{const _s=startDay40;startDay40=function(){const nx=G&&G.nx84;if(G)G.st84=G.tr84=0;const r=_s.apply(this,arguments);if(G){G.nx84=null;G.tm84=nx&&nx.t||1;if(nx){if(nx.c)G.casts=Math.max(3,G.casts-nx.c);if(nx.r0)G.rels=0;G.pr84=nx.s}else G.pr84=''}return r}}
/* two baits on the hook in the tray */
{const _u=consUI;consUI=function(){_u.apply(this,arguments);const el=$('items'),h=G&&G.hb;if(!el||!h)return;const e=el.querySelector('.hk79');if(!e||e.classList.contains('s'))return;
  if(h.n>3)e.querySelector('b').innerHTML=[1,2,3,4,5,6].map(i=>`<u${i<=h.n?' class="f"':''}></u>`).join('');
  if(h.k2){e.classList.add('mx84');const ic=h.mx?pk79(h.mx,22):pk79(h.k,16)+pk79(h.k2,16);[...e.querySelectorAll('.pic')].forEach(x=>x.remove());e.insertAdjacentHTML('afterbegin',ic);e.dataset.tip=qa(h.mx?MX84[h.mx].n:CONS[h.k].n+' + '+CONS[h.k2].n)+'|'+qa((h.mx?MX84[h.mx].d+'<br>':'')+HB79[h.k].a+'<br>'+HB79[h.k2].a)+'|'+qa(h.n?T`${h.n}번 남았어요`:T('다음에 던질 때까지 남아 있어요'))+'|'}
  if(h.n>0)el.querySelectorAll('.is[data-i]').forEach(b=>{const k=G.cons[+b.dataset.i];if(HB79[k]){b.classList.add('can84');b.dataset.tip=(b.dataset.tip.split('|').slice(0,2).join('|'))+'|'+qa(h.k===k||h.k2===k?T('지금 쓰면 3번 더 써요'):T('지금 쓰면 걸린 미끼와 섞여요'))+'|'}})};itemsUI=consUI}
function mixHTML84(){const D=META.mix||{};return `<p class="ft78" style="margin:0 2px 5px!important">${T('미끼가 걸려 있을 때 다른 미끼를 쓰면 섞여요. 둘의 힘을 함께 쓰고, 어떤 짝은 특제 미끼가 돼요.')} (${Object.keys(MX84).filter(k=>D[k]).length}/9)</p><div class="mg84">${Object.keys(MX84).map(k=>{const M=MX84[k],f=D[k];return `<div class="mc84${f?'':' q'}">${pk79(k,44)}<div><b>${f?M.n:'???'}</b><p>${f?M.d:''}</p></div></div>`}).join('')}</div>`}
/* packs: shuffle again for coins; more than two fish cost extra */
let PO84=null;
{const _p=packOpen;packOpen=function(k,done){const n=PO84&&PO84.re?PO84.n:0,p={k,n,done};PO84=p;const fin=m=>{if(PO84===p)PO84=null;done(m)};p.fin=done;
  if(k==='pX')return bad84(fin);return _p.call(this,k,fin)}}
{const _m=modal;modal=function(){const r=_m.apply(this,arguments),S=$('pkSkip');if(!S||!PO84||!G)return r;const p=PO84,c=p.n+(p.k==='pG'?2:1);if($('panel').querySelector('.sh4.sold'))return r;
  S.insertAdjacentHTML('beforebegin',`<button class="ghost re84" id="pkRe" ${G.coins<c?'disabled':''}>${T('다시 섞기')} <i class="coin"></i>${c}</button>`);$('pkRe').onclick=()=>{if(G.coins<c)return;G.coins-=c;rec('flip',.7);PO84={re:1,n:p.n+1};packOpen(p.k,p.fin)};
  const N=$('panel').querySelector('.pkn');if(N)N.insertAdjacentHTML('beforeend',`<span class="pc84"><i class="coin"></i>${G.coins}</span>`);return r}}
/* the shady pack: every offer has a price */
PACKS.pX={n:T('수상한 꾸러미'),d:T('강한 거래 3개 중 1개를 골라요. 모두 대가가 있어요'),p:1};PW79.pX=3;
const topH84=()=>{const L=HORD.slice().sort((a,b)=>hlv(b)-hlv(a)),m=hlv(L[0]);const T0=L.filter(k=>hlv(k)===m&&k!=='k5');return T0[rnd76(T0.length)]||L[0]};
const fewS84=()=>{const n={};SK.forEach(s=>n[s]=0);G.deck.forEach(d=>{const q=C52I[d.n];if(q)n[q.suit]++});return SK.filter(s=>n[s]>0).sort((a,b)=>n[a]-n[b])[0]};
const nx84=(o,s)=>{const a=G.nx84||{t:1,c:0,s:''};G.nx84={t:(a.t||1)*(o.t||1),c:(a.c||0)+(o.c||0),r0:a.r0||o.r0,s:(a.s?a.s+' · ':'')+s};if(o.t)G.tm84=(G.tm84||1)*o.t};
const BD84={
 bswap:{n:T('물갈이 통'),g:()=>T('특성 붙은 물고기 4마리가 들어와요'),b:T('아무 물고기 8마리가 떠나요'),ok:()=>G.deck.length>=24,f:()=>{for(let i=0;i<8;i++)G.deck.splice(rnd76(G.deck.length),1);for(let i=0;i<4;i++){const d=themed79('pLow')(),s=SK[rnd76(4)],r=1+rnd76(13);d.n=C52[s][r-1];d.m=rt79();G.deck.push(d)}}},
 bsuit:{n:T('찢어진 그물'),x:fewS84,g:s=>T`낚시터에서 ${sicon(s,11)} 물고기가 모두 떠나요`,b:T('내일 목표 +20%'),ok:()=>{const s=fewS84();return G.deck.filter(d=>{const q=C52I[d.n];return !q||q.suit!==s}).length>=14},f:s=>{G.deck=G.deck.filter(d=>{const q=C52I[d.n];return !q||q.suit!==s});nx84({t:1.2},T('목표 +20%'))}},
 bfat:{n:T('폭식'),g:()=>T('모든 물고기 값이 영영 +5'),b:T('내일 캐스팅 -3'),f:()=>{G.deck.forEach(d=>d.fat=(d.fat||0)+5);nx84({c:3},T('캐스팅 -3'))}},
 bdebt:{n:T('붉은 도장 계약'),g:()=>T('코인 +10'),b:T('내일 목표 +35%'),f:()=>{G.coins+=10;nx84({t:1.35},T('목표 +35%'))}},
 bfour:{n:T('똑같은 넷'),g:()=>T('숫자 1~3 물고기가 모두 4가 돼요'),b:T('내일 놓아주기 0번'),ok:()=>G.deck.filter(d=>{const q=C52I[d.n];return q&&q.r<4}).length>=4,f:()=>{G.deck.forEach(d=>{const q=C52I[d.n];if(q&&q.r<4)d.n=C52[q.suit][3]});nx84({r0:1},T('놓아주기 0번'))}},
 bglass:{n:T('유리 비늘'),g:()=>T('아무 물고기 8마리가 유리가 돼요 (배율 x1.6)'),b:T('유리는 팔 때 깨질 수 있어요'),f:()=>{G.deck.filter(d=>C52I[d.n]&&!d.m).sort(()=>Math.random()-.5).slice(0,8).forEach(d=>d.m='glass')}},
 bhand:{n:T('외길'),x:topH84,g:h=>T`${HANDS[h][0]} 레벨 +3`,b:T('가진 코인을 모두 잃어요'),f:h=>{G.hl[h]=hlv(h)+3;G.coins=0}},
 bbait:{n:T('미끼 한 상자'),g:()=>T('빈 미끼 칸을 모두 채워요'),b:T('내일 목표 +15%'),ok:()=>G.cons.length<CMAX,f:()=>{while(G.cons.length<CMAX)G.cons.push(rollBait79(G.cons));nx84({t:1.15},T('목표 +15%'))}}};
function bad84(done){const L=Object.keys(BD84).filter(k=>!BD84[k].ok||BD84[k].ok()).sort(()=>Math.random()-.5).slice(0,3).map(k=>[k,BD84[k].x?BD84[k].x():null]);rec('thunder',.35);
  modal(`<h2>${PACKS.pX.n}</h2><p class="note pkn">${T('1개를 골라 거래해요')}</p><div class="sh4g pkt bd84">${L.map(([k,x],i)=>{const B=BD84[k];return `<div class="sh4 t">${pk79(k,44)}<div><b>${B.n}</b><p class="g">${B.g(x)}</p><p class="b">${B.b}</p></div><button data-bd="${i}">${T('거래하기')}</button></div>`}).join('')}</div><div class="row"><span></span><button class="ghost" id="pkSkip">${T('고르지 않기')}</button></div>`);
  $('pkSkip').onclick=()=>done();document.querySelectorAll('[data-bd]').forEach(b=>b.onclick=()=>{const [k,x]=L[+b.dataset.bd],B=BD84[k];B.f(x);sfx.lvl();done(T`${B.n} 거래를 했어요!`)})}
{const _s=shop40;shop40=function(){if(G&&!G.nx84)G.tm84=1;return _s.apply(this,arguments)}}
const nxChip84=()=>G&&G.pr84?G.pr84.split(' · ').map(t=>`<i class="set7 on td" style="--sc7:#8a3a5a" data-tip="${qa(T('거래의 대가'))}|${qa(t)}||">${t}</i>`).join(''):'';
{const st=document.createElement('style');st.textContent=`
.mxf84{position:absolute;left:50%;top:34%;transform:translate(-50%,-50%);z-index:30;pointer-events:none;display:flex;align-items:center;gap:12px;background:#2a1a10ee;border:3px solid #ffd23f;padding:10px 18px;color:#fff6dc;box-shadow:0 0 24px #ffd23f88;animation:mx84 .35s cubic-bezier(.3,1.6,.5,1);white-space:nowrap}.mxf84 span{display:flex;align-items:center;gap:3px}.mxf84 span b{font:400 14px 'Galmuri11'}.mxf84 small{display:block;font:10px/14px 'Galmuri9',sans-serif;color:#ffd23f}.mxf84 div>b{display:block;font:400 18px/24px 'Galmuri11',sans-serif}.mxf84 p{margin:0;font:11px/15px 'Galmuri11',sans-serif;color:#e8d8b8}.mxf84.out{opacity:0;transition:opacity .35s}@keyframes mx84{from{transform:translate(-50%,-50%) scale(.6);opacity:0}}
.hk79.mx84{width:auto;min-width:28px;padding:0 3px;box-shadow:0 0 0 1px #ffd23f,0 0 6px #ffd23f}
#items .hk79.s{position:absolute;bottom:calc(100% + 3px);left:4px;margin:0}#items .hk79.s~.hk79.s{left:34px}
#shl40 .fc:has(.m79) .qm{display:none!important}
#items .is.can84{box-shadow:inset 0 0 0 1px #ffd23f}
.mg84{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.mc84{display:flex;gap:7px;align-items:center;min-height:64px;background:#fffaf0;border:1px solid #dcc49a;padding:3px 6px;box-sizing:border-box}.mc84.q .pk79{filter:brightness(0) opacity(.35)}.mc84>div{min-width:0;flex:1}.mc84 b{display:block;font:400 11px/15px 'Galmuri11',sans-serif;color:#7a4426}#panel .mc84 p{margin:0;font:9px/12px 'Galmuri9',sans-serif;color:#6a4a30;word-break:keep-all}
#panel .re84{margin-right:auto}#panel #pkOk .coin{margin:0 3px 0 4px;vertical-align:-2px}#panel .re84 .coin,#panel .pc84 .coin{vertical-align:-2px;margin:0 4px 0 2px}#panel .pc84{float:right;color:#8a5a10}#panel .sh4.pk.pX{background:#ece4f0}
#panel .bd84 .sh4{background:#efe6f2}#panel .bd84 p.g{color:#2f6a2f;font-size:11px;line-height:15px}#panel .bd84 p.b{color:#b0392a;font-size:11px;line-height:15px}
`;document.head.appendChild(st)}
