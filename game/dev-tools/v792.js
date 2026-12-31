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
