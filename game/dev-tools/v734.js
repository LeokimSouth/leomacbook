/* V734: denser play - treasure and passer-by fish during the fight, a pick of three boons every few catches, shorter waits */
const SPR74={pearl:0xfff4c8,coin:0xffc93c,feel:0x8fe3ff};
const boonN=k=>((G&&G.bn)||{})[k]||0,XPN74=3;
function spawn74(q){
  const x0=A72.x1+22,y=A72.y0+16+Math.random()*(A72.y1-A72.y0-30),r=Math.random()+.06*boonN('loot'),room=G.net.length+1<NETCAP()-(q.got?1:0);
  if(!q.bonus&&room&&G.shc&&G.shc.length&&Math.random()<.24+.08*boonN('loot')){const i=Math.random()*G.shc.length|0,c=G.shc[i];if(c&&!c.wild){const s=sprIdx(c.n);if(s!=null){const im=ST.add.image(0,0,SHT(s).k,SHT(s).i).setDepth(7.8).setScale(.36).setTint(0x7fb8cc).setAlpha(.9);
    q.bonus=1;q.items.push({k:'fish',c,im,x:x0,y,vx:-(46+Math.random()*14),h:0,ph:Math.random()*6});$('bon74').innerHTML=sicon(c.suit,10)+BANDN[BAND(c.r)]+' <b>'+T('덤')+'</b>';return}}}
  if(r>.985){q.items.push({k:'chest',x:x0,y,vx:-58,ph:0});return}
  if(r>.86){q.items.push({k:'coin',x:x0,y,vx:-64,ph:0});return}
  if(r>.76&&(G.tas||0)<tasMax()){q.items.push({k:'feel',x:x0,y,vx:-64,ph:0});return}
  if(F.next&&(F.next.lt||0)>=20)return;const n=3+(Math.random()*3|0),a=(Math.random()-.5)*26;for(let i=0;i<n;i++)q.items.push({k:'pearl',x:x0+i*13,y:Math.max(A72.y0,Math.min(A72.y1,y+Math.sin(i/n*Math.PI)*a)),vx:-66,ph:i});
}
function loot74(q,now,dt){
  if(!q.items){q.items=[];q.nextIt=now+350;q.pn=0;if(!$('bon74'))$('stage').insertAdjacentHTML('beforeend','<div id="bon74"></div>')}
  if(!q.fin&&now>q.nextIt){spawn74(q);q.nextIt=now+950+Math.random()*600}
  const c=F.next;let bon=null;
  q.items=q.items.filter(o=>{o.x+=o.vx*dt;const y=o.y+Math.sin(now/260+o.ph)*3,d=Math.hypot(q.rx-o.x,q.ry-y),hit=d<q.R+2;o.yy=y;
    if(o.x<A72.x0-14){if(o.im)o.im.destroy();return false}
    if(o.k==='fish'){if(hit)o.h+=dt/.65;else o.h=Math.max(0,o.h-dt*.5);if(o.h>=1){const i=G.shc.indexOf(o.c);if(i>=0)G.shc.splice(i,1);G.net.push(o.c);q.got=1;G.bxp=(G.bxp||0)+1;q.burst.push({x:o.x,y,t:0,c:0x8fe3ff});pop72(o.x,y-26,T('덤!')+' '+SUITS[o.c.suit].n+' '+RL[o.c.r],'#8fe3ff');shake();sfx.got();sfx.mul(2);o.im.destroy();return false}bon=o;return true}
    if(!hit)return true;const p=s2w(o.x,y);
    if(o.k==='pearl'){q.pn++;if(c&&!c.wild&&(c.lt||0)<20){c.fat=(c.fat||0)+2;c.lt=(c.lt||0)+2}q.burst.push({x:o.x,y,t:0,c:0xfff4c8,s:1});sfx.chip(Math.min(9,q.pn));if(c&&!c.wild&&c.lt&&now-(q.pp||0)>700){q.pp=now;pop72(o.x+6,y+34,T('값')+' +'+c.lt,'#fff4c8')}}
    else{sparkles(p.x,p.y,'#ffe14d',8);sfx.coin();if(o.k==='coin'){G.coins++;pop72(o.x,y-20,T('코인')+' +1','#ffe14d')}else if(o.k==='feel'){G.tas=Math.min(tasMax(),(G.tas||0)+1);pop72(o.x,y-20,'✦ +1','#8fe3ff')}else{G.coins+=3;G.bxp=(G.bxp||0)+1;shake();sfx.star(3);pop72(o.x,y-20,T('보물! 코인 +3'),'#ffe14d')}}
    return false});
  const L=$('bon74');if(bon){L.className='on';L.style.left=bon.x+'px';L.style.top=(bon.yy-30)+'px'}else L.className='';
}
function drawLoot74(q,now){const g=q.gb,z=1/ZM;(q.items||[]).forEach(o=>{const p=s2w(o.x,o.yy);
  if(o.k==='fish'){o.im.setPosition(p.x,p.y).setFlipX(false).setAngle(Math.sin(now/110)*5);if(o.h>0){g.lineStyle(3,0x8fe3ff,1);g.beginPath();g.arc(p.x,p.y,19*z,-1.57,-1.57+6.28*Math.min(.999,o.h));g.strokePath()}return}
  if(o.k==='chest'){g.fillStyle(0x2a140a,1);g.fillRect(p.x-9,p.y-7,18,14);g.fillStyle(0xb9793f,1);g.fillRect(p.x-8,p.y-6,16,12);g.fillStyle(0xffd23f,1);g.fillRect(p.x-8,p.y-1,16,2);g.fillRect(p.x-2,p.y-3,4,6);return}
  const r=(o.k==='pearl'?3.6:6.5)*z;g.fillStyle(0x10212b,.8);g.fillCircle(p.x,p.y,r+1.3);g.fillStyle(SPR74[o.k],1);g.fillCircle(p.x,p.y,r);g.fillStyle(0xffffff,.9);g.fillCircle(p.x-r*.3,p.y-r*.35,r*.3);
  if(o.k==='coin'){g.fillStyle(0xc88a10,1);g.fillRect(p.x-.8,p.y-2.4,1.6,4.8)}})}
{const _e=end72;end72=function(){if(Q72&&Q72.items)Q72.items.forEach(o=>o.im&&o.im.destroy());const b=$('bon74');if(b)b.className='';return _e.apply(this,arguments)}}
{const _s=start72;start72=function(){_s.apply(this,arguments);coachOff();if(Q72)Q72.R*=1+.1*boonN('ring')}}
/* a boon every three catches */
const BOONS={
 low:{ic:'small',n:T('피라미 사랑'),d:T('숫자 1~4 물고기마다 값 +8'),w:3},
 mid:{ic:'seven',n:T('중치 사랑'),d:T('숫자 5~9 물고기마다 값 +7'),w:3},
 hi:{ic:'tooth',n:T('대물 사랑'),d:T('숫자 10·J·Q·K 물고기마다 값 +7'),w:3},
 small:{ic:'pebble',n:T('● 단골'),d:T('● 물고기마다 배율 +1'),w:2},big:{ic:'big',n:T('■ 단골'),d:T('■ 물고기마다 배율 +1'),w:2},long:{ic:'long',n:T('◆ 단골'),d:T('◆ 물고기마다 배율 +1'),w:2},hard:{ic:'crust',n:T('▲ 단골'),d:T('▲ 물고기마다 배율 +1'),w:2},
 star:{ic:'shiny',n:T('별 닦기'),d:T('★ 하나마다 값 +6'),w:3},
 all:{ic:'paw',n:T('든든한 발바닥'),d:T('모든 판매 배율 +2'),w:3},
 ring:{ic:'net',n:T('넓은 고리'),d:T('낚시 고리가 10% 커져요'),w:2,mx:4},
 reel:{ic:'quick',n:T('빠른 손놀림'),d:T('물고기를 12% 빨리 끌어요'),w:2,mx:4},
 loot:{ic:'tmap',n:T('보물 냄새'),d:T('낚시 중에 보물과 덤 물고기가 더 자주 와요'),w:2,mx:3},
 coin:{ic:'piggy',n:T('동전 주머니'),d:T('바로 코인 +4'),w:2,now:()=>{G.coins+=4;sfx.coin()}},
 cast:{ic:'feather',n:T('한 번 더 던지기'),d:T('오늘 캐스팅 +2'),w:2,now:()=>{G.casts+=2}},
 map:{ic:'book',n:T('족보 공부'),w:3},
 bait:{ic:'dew',n:T('손맛 채우기'),d:T('손맛 ✦를 가득 채워요'),w:1,now:()=>{G.tas=tasMax()}}};
function roll74(){const out=[],ks=Object.keys(BOONS).filter(k=>!(BOONS[k].mx&&boonN(k)>=BOONS[k].mx)&&!(k==='bait'&&(G.tas||0)>=tasMax()));while(out.length<3){let r=Math.random()*ks.reduce((a,k)=>a+BOONS[k].w,0),i=0;for(;i<ks.length-1&&(r-=BOONS[ks[i]].w)>0;i++);const k=ks.splice(i,1)[0],o={k};if(k==='map'){const H=['p1','p2','t3','st','fl','fh','hi'];o.h=H[Math.random()*H.length|0]}out.push(o)}return out}
function boon74(done){
  if(!G.bo)G.bo=roll74();phase='chest';sfx.lvl();render();const L=G.bo;
  modal(`<div class="bn74h"><b>${T('손맛이 올랐다!')}</b><span>${T('하나를 골라요')}</span></div><div class="bn74">${L.map((o,i)=>{const B=BOONS[o.k],n=boonN(o.k),nm=o.h?HANDS[o.h][0]+' '+T('공부'):B.n,ds=o.h?T`${HANDS[o.h][0]} 레벨 ${hlv(o.h)} → ${hlv(o.h)+1}`:B.d;return `<button class="bnc" data-bn="${i}" style="animation-delay:${i*70}ms">${ricon(RELICS[B.ic]?B.ic:'paw',40)}<b>${nm}</b><span>${ds}</span><em>${n&&!B.now&&!o.h?T`지금 ${n}개`:''}</em></button>`}).join('')}</div>`);$('panel').classList.add('bnP');
  let ok=false;document.querySelectorAll('[data-bn]').forEach(b=>b.onclick=()=>{if(ok)return;ok=true;const o=L[+b.dataset.bn],B=BOONS[o.k];b.classList.add('pick');sfx.star(2);if(o.h)G.hl[o.h]=hlv(o.h)+1;else if(B.now)B.now();else{G.bn=G.bn||{};G.bn[o.k]=boonN(o.k)+1}G.bxp=Math.max(0,(G.bxp||0)-XPN74);G.bo=null;setTimeout(()=>{$('panel').classList.remove('bnP');closeModal();phase='idle';render();done&&done()},240)});
}
{const _c=checkDay40;checkDay40=function(){if(G&&G.v71&&!G.ended&&phase==='idle'&&!modalOn()&&!$('cine71')&&(G.bxp||0)>=XPN74&&!(G.score>=target()&&!(G.sells>0&&(G.casts>0||G.net.length)))&&!(G.sells<=0&&G.score<target()))return boon74(()=>checkDay40());return _c.apply(this,arguments)}}
{const _l=land40;land40=function(){if(G&&G.v71&&F.next&&!F.boss){G.bxp=(G.bxp||0)+1;const p=(F.hookG===2?1:0)+(F.perf||0);if(p>=3)G.bxp++}return _l.apply(this,arguments)};land=land40}
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G){G.bn={};G.bxp=0;G.bo=null}return r}}
function boonScore74(sel,C,M,S){const b=(G&&G.bn)||{};let c=0,m=2*(b.all||0);sel.forEach(x=>{if(x.wild)return;const r=x.r||0;c+=r<=4?8*(b.low||0):r<=9?7*(b.mid||0):7*(b.hi||0);c+=6*(b.star||0)*Math.min(3,x.pf||0);m+=b[x.suit]||0});
  if(c||m){C+=c;M+=m;S.push({k:'r',n:T('손맛 보상')+' '+[c?T('값')+' +'+c:'',m?T('배율')+' +'+m:''].filter(Boolean).join(' '),C,M})}return [C,M]}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71)return;let B=$('xp74');if(!B){$('stage').insertAdjacentHTML('beforeend','<div id="xp74"></div>');B=$('xp74')}const n=Math.min(XPN74,G.bxp||0),own=Object.keys(G.bn||{}).filter(k=>BOONS[k]);
  B.innerHTML=`<span>${T('보상')}</span>${[0,1,2].map(i=>`<i class="${i<n?'f':''}"></i>`).join('')}`;B.dataset.tip=qa(T('손맛 보상'))+'|'+qa(T('물고기 3마리마다 하나를 골라요. ★★★나 덤은 하나 더 쳐요.'))+(own.length?'<br>'+own.map(k=>qa(BOONS[k].n)+' ×'+G.bn[k]).join('<br>'):'')+'||'}}
{const st=document.createElement('style');st.textContent=`
#xp74{position:absolute;left:8px;top:106px;height:14px;display:flex;align-items:center;gap:2px;z-index:6;background:#2a1a10d9;border:1px solid #6a4a30;padding:0 4px;box-sizing:border-box;font:9px/12px 'Galmuri9',sans-serif;color:#ffe08a}#xp74 span{margin-right:2px}#xp74 i{width:9px;height:6px;background:#00000077;box-shadow:inset 0 0 0 1px #ffffff33}#xp74 i.f{background:#ffd23f;box-shadow:inset 0 0 0 1px #fff8}
#set72{top:123px!important}#game:is(.ttl,:has(#cine71)) #xp74{visibility:hidden}
#bon74{position:absolute;z-index:20;pointer-events:none;display:none;transform:translateX(-50%);font:9px/12px 'Galmuri9',sans-serif;color:#fff;background:#10212bd9;border:1px solid #8fe3ff;padding:0 4px;white-space:nowrap}#bon74.on{display:block}#bon74 b{color:#8fe3ff;font-weight:400}
#panel.bnP{width:470px!important}.bn74h{display:flex;align-items:baseline;justify-content:center;gap:10px;margin:0 0 8px}.bn74h b{font:400 18px/22px 'Galmuri14',sans-serif;color:#c0561f}.bn74h span{font:11px/14px 'Galmuri11',sans-serif;color:#7a5a3a}
.bn74{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#game .bnc{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px 6px;min-height:128px;background:#fffaf0;border:3px solid #4a2c1a;border-radius:0;box-shadow:0 4px 0 #2a0f20;color:#4a2c1a;text-align:center;cursor:pointer;animation:bnI .3s cubic-bezier(.3,1.5,.5,1) backwards}
@keyframes bnI{from{opacity:0;translate:0 24px}}#game .bnc:hover{background:#fff0c8;translate:0 -3px}#game .bnc.pick{background:#ffd23f;scale:1.05}#game .bnc b{font:400 13px/16px 'Galmuri11',sans-serif}#game .bnc span{font:11px/14px 'Galmuri11',sans-serif;color:#6a4a30;word-break:keep-all}#game .bnc em{margin-top:auto;font:9px/11px 'Galmuri9',sans-serif;color:#c0561f;min-height:11px}`;document.head.appendChild(st)}
