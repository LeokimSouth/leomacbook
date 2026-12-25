/* V752: the shop tells which order comes next, so gear and fish can be chosen for it */
od50B[4]=[{t:'h',h:'t3'},{t:'h',h:'fl'}];
const odKey=()=>(G.round||0)+'.'+G.day+(G.final?'F':'');
function odPeek52(){if(!G||!G.v71||G.dadNext||G.final)return null;const K={round:G.round,day:G.day,od:G.od,odC:G.odC,odH:G.odH};if(G.day===2){G.round=(G.round||0)+1;G.day=0}else G.day++;const key=odKey();
  try{if(!G.odN||G.odN.key!==key){G.od=null;G.odC=0;G.odH=[];odNext();G.odN={key,od:G.od,lord:lordRule()!==-1,day:G.day,each:!!(G.od&&(odPlan()||{}).each)}}}finally{Object.assign(G,K)}return G.odN}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.odN&&G.v71){if(G.odN.key===odKey()&&!G.final)G.od=G.odN.od;G.odN=null}return r}}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);const nx=$('nxt2'),old=$('nx52');if(old)old.remove();if(!G||!G.v71||!nx)return r;const N=odPeek52();if(!N||!N.od)return r;
  nx.insertAdjacentHTML('afterend',`<div id="nx52" data-tip="${qa(T('다음 장날 주문'))}|${qa(odName(N.od))}|${qa(N.each?T('첫 판매의 주문이에요. 팔 때마다 바뀌어요.'):N.lord?T('주인이 거는 조건이에요. 모든 판매에 걸려요.'):T('첫 판매에만 걸려요.'))}|"><small>${pk79('order',12)} ${N.lord?T('다음은 주인의 날'):T`다음 ${DAYN[N.day]}`}</small><b>${N.od.L.map(x=>od50[x.t].n(x)).join('<br>')}</b></div>`);return r}}
{const st=document.createElement('style');st.textContent=`
#nx52{position:absolute;left:6px;top:83px;width:120px;box-sizing:border-box;padding:2px 6px 2px;background:#fff3d2;border:2px solid #7a3a1c;color:#4a2c1a;z-index:2}#nx52 small{display:flex;align-items:center;gap:3px;font:9px/12px 'Galmuri9',sans-serif;color:#b0482c;white-space:nowrap}#nx52 b{display:block;font:400 11px/13px 'Galmuri11B',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nx52 b i{position:static!important;display:inline-block;vertical-align:-1px}
#game:has(#nx52) #bs75{top:135px}#modal:not(.shp) #nx52{display:none}
`;document.head.appendChild(st)}
