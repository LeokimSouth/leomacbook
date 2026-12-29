/* V780: one guest per spot that lives only there, and whose deal comes back on a later day or at a later spot */
const SG80=['grow','frost','rapid','mirror','swapg'];
Object.assign(DL76,{
 grow:{g:6,ok:()=>0,c80:()=>G.round<3&&G.net.some(c=>!c.wild&&c.r<=5),roll:()=>({}),need:(v,c)=>!c.wild&&c.r<=5,
  goods:()=>`${pk79('cHoney',40)}<div><b>${T('물고기 키우기')}</b><p>${T('다음 낚시터에 가면 같은 모양 K가 되어 특성까지 달고 돌아와요')}</p></div>`,
  say:()=>T('숫자 5 이하 꼬마를 맡겨 보렴. 할미가 크게 키워 주마.'),go:v=>{const c=v.pk[0];if(c.did)G.deck=G.deck.filter(d=>d.id!==c.did);G.gw=(G.gw||[]).concat({s:c.suit,rd:G.round});return T`${TR(c.n)}을(를) 맡겼어요. 다음 낚시터에서 만나요!`}},
 frost:{g:5,ok:()=>0,c80:()=>G.day<2&&!G.ic&&G.net.length>1,roll:()=>({}),need:()=>1,
  goods:()=>`${pk79('pF',40)}<div><b>${T('얼음 굴')}</b><p>${T('주인의 날 아침에 어망으로 돌아와요. 값 +30')}</p></div>`,
  say:()=>T('이 산엔 녹지 않는 얼음 굴이 있소. 아껴 둘 물고기가 있으면 맡기시오.'),go:v=>{const c=Object.assign({},v.pk[0]);c.fat=(c.fat||0)+30;G.ic=c;return T`${TR(c.n)}을(를) 얼음 굴에 넣었어요!`}},
 rapid:{g:0,ok:()=>0,c80:()=>G.day<2&&G.sells>1&&G.casts>4,roll:()=>({}),
  goods:()=>`${pk79('cMill',40)}<div><b>${T('강물 타기')}</b><p>${T('오늘 힘을 아끼면 내일 두 배로 돌아와요')}</p></div>`,say:v=>G.day===1?T('내일은 주인의 날이지? 오늘 아껴서 내일 몰아 써 봐!'):T('강은 돌고 돌아. 오늘 아낀 건 내일 두 배로 흘러와!'),
  opts:()=>[[T('판매 1 → 내일 2'),()=>{G.sells--;G.rp={s:2};return T('내일 판매가 2번 늘어요!')}],[T('캐스팅 3 → 내일 6'),()=>{G.casts-=3;G.rp={c:6};return T('내일 캐스팅이 6번 늘어요!')}],[T('거절'),()=>T('손님을 돌려보냈어요.'),1]]},
 mirror:{g:2,keep:1,ok:()=>0,c80:()=>G.casts>3&&G.net.some(c=>!c.wild),roll:()=>({}),need:(v,c)=>!c.wild,
  goods:()=>`${pk79('moon',40)}<div><b>${T('늪의 거울')}</b><p>${T('고른 물고기와 똑같은 2마리가 낚시터에 생겨요. 캐스팅 -2')}</p></div>`,
  say:()=>T('물에 비친 건 진짜일까요, 가짜일까요? 한 마리만 비춰 봐요.'),go:v=>{const c=v.pk[0];G.casts-=2;for(let i=0;i<2;i++){const d={id:nid68(),n:C52[c.suit][c.r-1],fat:0,nw:1};if(c.m)d.m=c.m;G.deck.push(d);if(G.pile)G.pile.splice(rnd76(G.pile.length+1),0,d.id)}return T`${TR(c.n)} 2마리가 낚시터에 나타났어요!`}},
 swapg:{g:4,ok:()=>0,c80:()=>G.jok.filter(j=>!j.fk&&!(j.e||[]).length&&sw80(j).length).length>1,roll:()=>({j:G.jok.filter(j=>!j.fk&&!(j.e||[]).length&&sw80(j).length).sort(()=>Math.random()-.5).slice(0,3).map(j=>j.k)}),
  goods:v=>v.j.map(k=>`<span data-tip="${qa(JOK[k].n)}|${qa(JOK[k].d)}||">${jicon(k,40)}</span>`).join('')+`<div><b>${T('항구 바꿔치기')}</b><p>${T('같은 칸의 다른 장비로 바꿔요. 진화가 코앞인 걸로!')}</p></div>`,
  say:()=>T('쓰던 장비 하나 내놔 봐. 뭐가 올지는 나도 몰라. 그 대신 길은 잘 들어 있지.'),
  opts:v=>v.j.map(k=>[JOK[k].n,()=>{const i=G.jok.findIndex(j=>j.k===k);if(i<0)return T('손님을 돌려보냈어요.');const L=sw80(G.jok[i]),n=L[rnd76(L.length)];G.jok[i]={k:n,x:TH62[0]-1};stashAdd(n);jSortS();sfx.lvl();return T`${JOK[k].n} 대신 ${JOK[n].n}이(가) 왔어요!`}]).concat([[T('거절'),()=>T('손님을 돌려보냈어요.'),1]])}});
const sw80=j=>JKEYS.filter(k=>k!==j.k&&jSlot(k)===jSlot(j.k)&&fam62({k})&&JOK[k].r>=JOK[j.k].r&&!G.jok.some(x=>x.k===k));
{const _r=roll76;roll76=function(){const k=G&&G.vy&&!G.eq&&!G.rem&&!G.deep&&SG80[G.area],id=(G&&G.round)+'.'+(G&&G.area);if(k&&G.sg80!==id&&DL76[k].c80()){G.sg80=id;return Object.assign({k},DL76[k].roll())}return _r.apply(this,arguments)}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(!G||!G.vy||G.rem)return r;const M=[];
  if(G.rp){G.sells+=G.rp.s||0;G.casts+=G.rp.c||0;M.push(G.rp.s?T('아껴 둔 판매 2번이 돌아왔어요!'):T('아껴 둔 캐스팅 6번이 돌아왔어요!'));G.rp=null}
  if(G.ic&&G.day===2){G.net.push(G.ic);G.ic=null;M.push(T('얼음 굴의 물고기가 어망으로 돌아왔어요!'))}
  const W=(G.gw||[]).filter(x=>x.rd<G.round);if(W.length){W.forEach(x=>{const d=mk68(x.s,13,rt79());d.nw=1;G.deck.push(d);if(G.pile)G.pile.unshift(d.id)});G.gw=G.gw.filter(x=>x.rd>=G.round);M.push(T('할머니가 키운 K가 낚시터로 돌아왔어요!'))}
  if(M.length)setTimeout(()=>{if(G&&!G.ended){banner(M[0]);say(M.join(' '));sfx.coin()}},3400);return r}}
/* classes of one window must not stay on the next */
{const _m=modal;modal=function(){$('panel').classList.remove('s73','w73','p68','pn67');return _m.apply(this,arguments)}}
