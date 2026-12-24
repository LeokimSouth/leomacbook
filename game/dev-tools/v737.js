/* V737: the lord's day is a battle - the lord shows its next move, and the right catch blocks it */
const LM77={
 eat:{n:T('제일 높은 물고기 먹기'),ic:'big',ok:()=>G.net.length>0,f:()=>{let i=0;G.net.forEach((c,j)=>{if(cr76(c)>cr76(G.net[i]))i=j});const c=G.net.splice(i,1)[0];G.sel=[];return T`${TR(c.n)}을(를) 먹어 치웠어요!`}},
 mud:{n:T('물속 카드 휘젓기'),ic:'cloud',ok:()=>1,f:()=>{retShc();fillW();while(G.shc.length>Math.max(4,WN()-3)){const c=G.shc.pop();if(c.did&&G.pile)G.pile.push(c.did)}return T('물속이 뒤집혀서 카드가 줄었어요!')}},
 slap:{n:T('꼬리치기 (캐스팅 -1)'),ic:'conch',ok:()=>G.casts>2,f:()=>{G.casts--;return T('꼬리에 맞아 캐스팅을 한 번 잃었어요!')}},
 heal:{n:T('기운 차리기 (체력 +10%)'),ic:'dew',ok:()=>G.score>0,f:()=>{const h=Math.min(G.score,Math.round(target()*.1));G.score-=h;return T`체력을 ${h} 되찾았어요!`}},
 armor:{n:T('몸 웅크리기 (다음 판매 절반)'),ic:'crust',ok:()=>!G.lb.ar&&G.sells>0,f:()=>{G.lb.ar=1;return T('단단히 웅크렸어요. 다음 판매는 절반만 통해요!')}},
 curse:{n:T('어망의 ★ 지우기'),ic:'moon',ok:()=>G.net.some(c=>c.pf),f:()=>{G.net.forEach(c=>{c.pf=0});return T('어망 물고기의 ★이 모두 사라졌어요!')}},
 snag:{n:T('제일 큰 물속 카드 채가기'),ic:'net',ok:()=>G.shc&&G.shc.length>3,f:()=>{let i=0;G.shc.forEach((c,j)=>{if(cr76(c)>cr76(G.shc[i]))i=j});const c=G.shc.splice(i,1)[0];const h=Math.min(G.score,Math.round(target()*.05));G.score-=h;return T`아빠가 ${TR(c.n)}을(를) 먼저 낚았어요!`}}};
const LS77=[['eat','mud'],['slap','heal'],['armor','eat'],['curse','mud'],['eat','armor'],['slap','heal','armor','eat']],LD77=['snag','eat','heal','armor'];
const lbN=()=>G.final?T('아빠'):BOSS[G.area].n,lbImg=w=>G.final?`<img src="chars/dad_idle.png" alt="" style="height:${w*.62|0}px;image-rendering:pixelated">`:bossImg(G.area,w);
function lbNext(){const b=G.lb,S=(G.final?LD77:LS77[G.area]).filter(k=>LM77[k].ok());let k=S.length>1?S.filter(x=>x!==b.k)[rnd76(S.filter(x=>x!==b.k).length)]:S[0]||'mud';const t=['star','suit','band'][rnd76(!G.final&&G.area===0?2:3)];b.k=k;b.n=2+(b.turn?0:1);b.turn=(b.turn||0)+1;b.c={t,s:SK[rnd76(4)],b:rnd76(3)}}
const lbCond=c=>c.t==='star'?T('★★ 이상으로 낚기'):c.t==='suit'?sicon(c.s,9)+' '+T('낚기'):T`${BANDN[c.b]} 크기 낚기`;
const lbHit=(c,x)=>c.t==='star'?x.p>=2:x.w?true:c.t==='suit'?x.s===c.s:x.r&&BAND(x.r)===c.b;
/* what the last cast did to it; done() goes on with the day */
function lbTurn(x,done){const b=G.lb,M=LM77[b.k];phase='chest';const el=$('lb77'),fin=(t)=>{setTimeout(()=>{phase='idle';if(G.score<target())lbNext();render();saveRun();done()},t)};
  if(lbHit(b.c,x)){const d=Math.round(target()*.06);G.score+=d;render();el.classList.add('hurt');shake();sfx.star(3);sfx.xm();lbSay(T('막았다!')+' -'+d,'ok');return fin(850)}
  b.n--;if(b.n>0){phase='idle';render();return done()}
  if(!M.ok()){lbNext();phase='idle';render();return done()}
  el.classList.add('atk');rec('boss',.5);setTimeout(()=>{const m=M.f();shake();rec('splash',.7);flash('#ff9a8a');render();lbSay(m,'bad')},330);fin(1500)}
function lbSay(t,c){const e=$('lbs77');e.className='';void e.offsetWidth;e.innerHTML=t;e.className='on '+c}
{const _s=startDay40;startDay40=function(){_s.apply(this,arguments);if(!G||!G.v71)return;G.lb=null;G.lbq=null;if(lordRule()!==-1){G.lb={};if(!G.final)G.sells++;lbNext()}}}
{const _l=land40;land40=function(){const c=F.next;if(G&&G.lb&&c&&!F.boss)G.lbq={r:c.r||0,w:c.wild?1:0,s:c.suit,p:Math.min(3,(F.hookG===2?1:0)+(F.perf||0))};return _l.apply(this,arguments)};land=land40}
{const _m=miss;miss=function(){if(G&&G.lb)G.lbq={r:0,p:0};return _m.apply(this,arguments)}}
{const _c=checkDay40;checkDay40=function(){if(G&&G.v71&&G.lb&&!G.ended&&phase==='idle'&&!modalOn()&&!$('cine71')){
  if(G.score>=target()){phase='chest';render();const el=$('lb77');el.classList.add('die');rec('boss',.7);shake();lbSay(T`${lbN()}을(를) 이겼어요!`,'ok');G.lbq=null;return void setTimeout(()=>{phase='idle';G.lb=null;render();dayWin40()},1100)}
  if(G.lbq&&(G.casts>0||G.net.length)&&G.sells>0){const x=G.lbq;G.lbq=null;return lbTurn(x,()=>checkDay40())}}return _c.apply(this,arguments)}}
/* a sale is a blow */
{const _s=score40;score40=function(sel,sim){const R=_s.apply(this,arguments);if(G&&G.lb&&G.lb.ar&&R){R.total=Math.round(R.total/2);if(R.steps)R.steps.push({k:'f',t:T('웅크림: 절반'),C:R.steps.length?R.steps[R.steps.length-1].C:0,M:+((R.steps.length?R.steps[R.steps.length-1].M:0)/2).toFixed(2)})}return R}}
{const _s=sell40;sell40=function(){const a=G&&G.score,had=G&&G.lb&&G.lb.ar,r=_s.apply(this,arguments);if(G&&G.lb&&G.score>a){if(had)G.lb.ar=0;G.lb.hit=G.score-a}return r}}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71)return;let B=$('lb77');
  if(!G.lb||!G.lb.k){if(B)B.style.display='none';return}
  if(!B){$('stage').insertAdjacentHTML('beforeend','<div id="lb77"><div class="im"></div><div class="it"></div></div><div id="lbs77"></div>');B=$('lb77');B.addEventListener('animationend',e=>{if(e.target===B)B.classList.remove('hurt','atk')})}
  B.style.display='';const b=G.lb,k=(G.final?'d':G.area);if(B.dataset.k!==String(k)){B.dataset.k=k;B.classList.remove('die');B.querySelector('.im').innerHTML=lbImg(104)}
  if(phase==='idle'&&!modalOn())B.classList.remove('die');
  B.querySelector('.it').innerHTML=`<b>${lbN()}</b>${b.ar?`<em>${T('웅크림')}</em>`:''}<p>${ricon(LM77[b.k].ic,16)}<span>${LM77[b.k].n}</span><i>${b.n>0?T`${b.n}번 뒤`:''}</i></p><p class="bk"><span>${T('막는 법')}</span> ${lbCond(b.c)}</p>`;
  if(b.hit&&phase==='idle'&&!modalOn()){const h=b.hit;b.hit=0;setTimeout(()=>{B.classList.add('hurt');shake();rec('flop',.7);lbSay('-'+h,'ok')},150)}}}
{const st=document.createElement('style');st.textContent=`
#lb77{position:absolute;left:236px;top:136px;width:308px;height:62px;z-index:3;display:flex;align-items:center;gap:6px;pointer-events:none}#lb77 .im{flex:none;width:112px;display:flex;justify-content:center;filter:drop-shadow(0 0 5px #ff6a4a88);animation:lb77 2.6s ease-in-out infinite}@keyframes lb77{50%{transform:translateY(-4px)}}
#lb77 .it{flex:1;min-width:0;background:#2a100cea;border:2px solid #c0392b;padding:3px 7px 4px;box-sizing:border-box;color:#fff4df}#lb77 .it>b{font:400 11px/14px 'Galmuri11B',sans-serif;color:#ff9a7a}#lb77 em{float:right;font:9px/12px 'Galmuri9',sans-serif;color:#ffe08a}#game #lb77 p{display:flex;align-items:center;gap:4px;margin:2px 0 0;font:9px/13px 'Galmuri9',sans-serif;color:#fff4df;white-space:nowrap}#lb77 p:not(.bk)>i:last-child{margin-left:auto;font-style:normal;color:#ffe14d}#lb77 .bk span{color:#8fe3ff}#lb77 .bk :not(span){position:static!important;display:inline-block}
#game:is(.ttl,.fight,:has(#cine71)) :is(#lb77,#lbs77){visibility:hidden}
#lb77.hurt .im{animation:lbh77 .45s}@keyframes lbh77{0%{filter:brightness(4)}25%{transform:translateX(12px)}50%{transform:translateX(-9px)}75%{transform:translateX(5px)}}#lb77.hurt{animation:lbx77 .46s}#lb77.atk{animation:lbx77 1.2s}@keyframes lbx77{to{opacity:1}}#lb77.atk .im{animation:lba77 1.1s}@keyframes lba77{0%{transform:none}25%{transform:translateY(-16px) scale(1.12)}40%{transform:translateY(46px) scale(1.75)}60%{transform:translateY(40px) scale(1.7)}100%{transform:none}}#lb77.die .im{animation:lbd77 1.1s forwards}@keyframes lbd77{20%{filter:brightness(4)}100%{transform:translateY(60px) rotate(24deg);opacity:0}}#lb77.die .it{visibility:hidden}
#lbs77{position:absolute;left:386px;top:226px;transform:translateX(-50%);z-index:40;pointer-events:none;white-space:nowrap;opacity:0;font:400 16px/22px 'Galmuri11B',sans-serif;color:#fff;background:#10212be8;border:2px solid #8fe3ff;padding:4px 14px}#lbs77.bad{border-color:#ff6a4a;background:#3a0f0ae8}#lbs77.on{animation:lbs77 1.35s}@keyframes lbs77{0%{opacity:0;margin-top:14px}12%,78%{opacity:1;margin-top:0}100%{opacity:0;margin-top:-8px}}
.dbar.lord{border-color:#ff7a5a!important}.dbar.lord>i{background:linear-gradient(#ff7a5a,#c0392b)!important}
`;document.head.appendChild(st)}
