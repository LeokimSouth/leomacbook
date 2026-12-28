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
