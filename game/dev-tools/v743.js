/* V743: every fishing spot plays differently */
const SP83=[null,
 {n:T('맑은 물'),d:T('물속 카드 2장은 숫자까지 훤히 보여요'),c:'#3aa0c8',i:0},
 {n:T('거센 물살'),d:T('낚을 때마다 맨 왼쪽 카드가 떠내려가요. 떠내려가기 전에 낚으면 값 +15'),c:'#3a78c8',i:11},
 {n:T('도깨비불'),d:T('불이 붙은 카드를 낚으면 오늘만 그 특성을 가져요'),c:'#8a5ac8',i:8},
 {n:T('오늘의 시세'),d:T('날마다 인기 있는 모양이 바뀌어요. 그 모양은 값 +10, 팔 때 1마리마다 코인 +1'),c:'#c88a2a',i:7},
 {n:T('큰 파도'),d:T('세 번 낚을 때마다 파도가 쳐서 물속 카드가 모두 바뀌고, 보물이 하나 실려 와요'),c:'#2a8a8a',i:3}];
SP83.forEach((s,i)=>{if(s)SPOTS[i].d+=' · '+s.n+': '+s.d});
const sp83=()=>G&&G.v71&&!G.final?G.area:0;
const spChip83=()=>{const a=sp83(),s=SP83[a];if(!s)return '';const x=a===4&&G.mk?' '+sicon(G.mk,9):a===5?' '+(3-(G.wv||0)):'';return `<i class="set7 on td sp83" style="--sc7:${s.c}" data-tip="${qa(s.n)}|${qa(s.d)}||">${s.n}${x}</i>`};
{const _f=fillW;fillW=function(){const a=sp83();if(!a)return _f.apply(this,arguments);
  if(a===2&&G.flow&&G.shc&&G.shc.length){const c=G.shc.shift();if(c.did&&G.pile)G.pile.push(c.did)}G.flow=0;
  let wave=0;if(a===5&&(G.wv||0)>=3){G.wv=0;retShc();wave=1}
  const r=_f.apply(this,arguments),S=G.shc||[],mark=(k,n,v)=>{const L=S.filter(c=>!c.wild&&!c[k]&&!(k==='wp'&&c.m));let m=n-S.filter(c=>c[k]).length;while(m-->0&&L.length)L.splice(rnd76(L.length),1)[0][k]=v()};
  if(a===1)mark('cl',2,()=>1);if(a===3)mark('wp',1,rt79);
  if(wave&&S.length){S[rnd76(S.length)].tr=1;wave83()}return r}}
function wave83(){rec('tide',.8);rec('splash',.5);const g=$('stage'),e=document.createElement('div');e.className='wv83';g.append(e);setTimeout(()=>e.remove(),1100);banner(T('큰 파도가 쳤어요!'),1)}
{const _c=castLine40;castLine40=function(aim){const a=sp83(),b=G&&G.casts,c=G&&G.shc&&G.shc[aim||0],r=_c.apply(this,arguments);if(a&&G.casts<b){if(a===2){if(aim)G.flow=1;else if(c)c.fl=1}if(a===5)G.wv=(G.wv||0)+1}return r};castLine=castLine40}
{const _l=land40;land40=function(){const c=F.next;if(c&&!F.boss&&sp83()){const say=(t,k)=>setTimeout(()=>popText(F.bx||200,(F.by||150)-34,t,k),900);
    if(c.fl){c.fl=0;c.fat=(c.fat||0)+15;say(T('떠내려가기 전에! 값 +15'),'#9fdcff')}if(c.wp){if(!c.m)c.m=c.wp;c.wp=0;rec('spice',.6);say(TR79[c.m].n+'!','#d8b4ff')}if(c.tr){c.tr=0;G.coins+=4;setTimeout(()=>rec('coins',.8),900);say(T('보물! 코인 +4'),'#ffd23f')}c.cl=0}return _l.apply(this,arguments)};land=land40}
{const _s=startDay40;startDay40=function(){if(G){G.wv=G.flow=0;G.mk=null}const r=_s.apply(this,arguments);if(G&&sp83()===4){const L=SK.filter(s=>s!==G.mkL);G.mkL=G.mk=L[rnd76(L.length)]}return r}}
{const _t=tideScore80;tideScore80=function(sel,C,M,S){if(G&&G.mk&&sp83()===4){const n=sel.filter(x=>x.wild||x.suit===G.mk).reduce((a,x)=>a+1+rep72(x,sel),0);if(n){C+=10*n;S.push({k:'r',n:T('오늘의 시세')+' '+T('값')+' +'+10*n,C,M})}}return _t(sel,C,M,S)}}
{const _s=sell40;sell40=function(){const a=G&&G.score,n=G&&G.mk&&sp83()===4?G.sel.map(i=>G.net[i]).filter(x=>x&&(x.wild||x.suit===G.mk)).length:0,r=_s.apply(this,arguments);if(n&&G.score>a){G.coins+=n;setTimeout(()=>rec('coins',.6),500)}return r}}
{const _l=labels40;labels40=function(){_l.apply(this,arguments);const L=$('shl40'),a=sp83();if(!L||!a||!G.shc)return;L.querySelectorAll('[data-s]').forEach(b=>{const i=+b.dataset.s,c=G.shc[i];if(!c)return;const tip=t=>{const p=(b.dataset.tip||'|||').split('|');p[3]=qa(t);b.dataset.tip=p.join('|')};
   if(a===2&&i===0){b.classList.add('fl83');tip(T('곧 떠내려가요. 지금 낚으면 값 +15'))}
   if(c.wp){b.classList.add('wp83');b.insertAdjacentHTML('beforeend',`<span class="m79">${pk79(c.wp,14)}</span>`);tip(TR79[c.wp].n+': '+TR79[c.wp].d)}
   if(c.tr){b.classList.add('tr83');b.insertAdjacentHTML('beforeend','<span class="m79"><i class="coin"></i></span>');tip(T('낚으면 코인 +4'))}
   if(a===4&&(c.wild||c.suit===G.mk))b.classList.add('mk83')})}}
/* the first morning at a spot explains its rule once */
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G)G.sp83=SP83[sp83()]&&(META.runs||0)>=0?1:0;return r}}
setInterval(()=>{if(G&&G.sp83&&!G.ended&&phase==='idle'&&!modalOn()&&!$('cine71')&&!$('game').classList.contains('ttl')&&!(G.t80&&Date.now()<G.t80-200)){const s=SP83[sp83()];G.sp83=0;if(!s)return;phase='chest';sfx.page();
  modal(`<div class="si83"><i class="ti80" style="width:200px;height:157px;background:url(ui/bg${AREAS[G.area].g}.png) 78% 50%/auto 175px"></i><div><small>${AREAS[G.area].n}</small><b>${s.n}</b><p>${s.d}</p><button class="go" id="sOk83">${T('좋아!')}</button></div></div>`);$('panel').classList.add('p81');$('sOk83').onclick=()=>{closeModal();phase='idle';render()}}},250);
{const st=document.createElement('style');st.textContent=`
.si83{display:flex;gap:14px;align-items:stretch}.si83 .ti80{border:3px solid #4a2c1a;flex:none}.si83>div{display:flex;flex-direction:column;align-items:flex-start;flex:1}.si83 small{font:10px/14px 'Galmuri9',sans-serif;color:#8a6a50}.si83 b{font:400 18px/24px 'Galmuri11',sans-serif;color:#7a4426}#panel .si83 p{font:12px/18px 'Galmuri11',sans-serif;color:#3b1f2b;word-break:keep-all;margin:6px 0}.si83 button{margin-top:auto;align-self:flex-end}
#game .fc.fl83{animation:fl83 1.1s ease-in-out infinite!important}@keyframes fl83{50%{translate:-5px 1px}}#game .fc.fl83::before{content:'◀';position:absolute;left:1px;bottom:1px;font:8px/8px 'Galmuri9';color:#3a78c8;z-index:3}
#game .fc.wp83{box-shadow:0 0 0 2px #b07aff,0 0 8px 2px #b07affaa!important}#game .fc.tr83{box-shadow:0 0 0 2px #ffd23f,0 0 8px 2px #ffd23faa!important}#game .fc.mk83{box-shadow:0 0 0 2px #ffb84a!important}
.wv83{position:absolute;inset:35% 0 0 0;z-index:12;pointer-events:none;background:linear-gradient(90deg,transparent,#bfefff 30%,#fff 48%,#7fd0e8 60%,transparent);animation:wv83 1.05s ease-in forwards}@keyframes wv83{from{transform:translateX(100%)}to{transform:translateX(-100%)}}
`;document.head.appendChild(st)}
