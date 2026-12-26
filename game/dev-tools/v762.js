/* V762: gear eats gear. a fed piece gives experience and leaves an imprint; at 3 and 9 the host evolves down a path the player picks */
const TH62=[4,12],IMX62=3,RN62=['','I','II','III'],SF62=Object.keys(SETS);
const n62=(s,f)=>s.filter(f).length,df62=s=>new Set(s.filter(x=>!x.wild).map(x=>x.r)).size,su62=s=>new Set(s.filter(x=>!x.wild).map(x=>x.suit)).size,st62=s=>s.reduce((a,x)=>a+Math.min(3,x.pf||0),0),xx=(v,n)=>n>0?['x',+(v**n).toFixed(2)]:0;
/* per family: path A, its two ends, path B, its two ends. g = what a sale adds to the piece for good */
const EV62={
 star:[
  [T('별무리'),T('★ 하나마다 값 +12'),c=>['c',12*st62(c.EX)]],
  [T('은하수'),T('★ 하나마다 배율 x1.05'),c=>xx(1.05,Math.min(20,st62(c.EX)))],
  [T('별똥별'),T('★★★ 물고기마다 배율 x1.25'),c=>xx(1.25,n62(c.EX,x=>(x.pf||0)>=3))],
  [T('샛별'),T('맨 왼쪽 물고기가 ★★★이면 배율 +12'),c=>(c.sel[0].pf||0)>=3?['m',12]:0],
  [T('북극성'),T('맨 왼쪽 물고기의 ★ 하나마다 배율 x1.3'),c=>xx(1.3,Math.min(3,c.sel[0].pf||0))],
  [T('별 수집가'),T('★을 4개 팔 때마다 배율이 +1씩 계속 커져요'),(c,j)=>['m',Math.floor((j.en||0)/4)],c=>st62(c.sel)]],
 low:[
  [T('꼬마 합창단'),T('숫자 1~5 물고기마다 배율 +2'),c=>['m',2*n62(c.EX,isL72)]],
  [T('꼬마 군단'),T('숫자 1~5를 4마리 이상 팔면 배율 x2'),c=>n62(c.sel,isL72)>=4?['x',2]:0],
  [T('꼬마 장군'),T('숫자 1~5 물고기마다 배율 x1.13'),c=>xx(1.13,Math.min(8,n62(c.EX,isL72)))],
  [T('씨앗 주머니'),T('숫자 1~5를 팔 때마다 값이 +4씩 계속 커져요'),(c,j)=>['c',4*(j.en||0)],c=>n62(c.sel,isL72)],
  [T('콩나무'),T('숫자 1~5를 3마리 팔 때마다 배율이 +1씩 계속 커져요'),(c,j)=>['m',Math.floor((j.en||0)/3)],c=>n62(c.sel,isL72)],
  [T('첫걸음'),T('A가 있으면 배율 x1.7'),c=>c.sel.some(x=>x.r===1&&!x.wild)?['x',1.7]:0]],
 royal:[
  [T('대관식'),T('J·Q·K마다 값 +30'),c=>['c',30*n62(c.EX,isF72)]],
  [T('삼총사'),T('J, Q, K를 한꺼번에 팔면 배율 x3'),c=>[11,12,13].every(r=>c.sel.some(x=>x.r===r))?['x',3]:0],
  [T('절대 왕권'),T('J·Q·K만 팔면 배율 x1.8'),c=>c.sel.every(isF72)?['x',1.8]:0],
  [T('왕실 금고'),T('J·Q·K를 팔 때마다 코인 +1 (한 번에 3개까지)'),()=>0],
  [T('세금 징수'),T('가진 코인 6개마다 배율 x1.1 (8번까지)'),()=>xx(1.1,Math.min(8,Math.floor(G.coins/6)))],
  [T('왕의 하사품'),T('J·Q·K가 딱 1마리면 배율 x1.9'),c=>n62(c.sel,isF72)===1?['x',1.9]:0]],
 pair:[
  [T('거울'),T('숫자가 같은 물고기마다 배율 +3'),c=>['m',3*n62(c.EX,x=>!x.wild&&n62(c.sel,y=>y.r===x.r)>1)]],
  [T('쌍둥이 잉어'),T('두 쌍이나 세 마리+한 쌍을 팔면 배율 x2'),c=>c.k==='p2'||c.k==='fh'?['x',2]:0],
  [T('네쌍둥이'),T('같은 숫자를 4마리 이상 팔면 배율 x2.5'),c=>maxSame(c.sel)>=4?['x',2.5]:0],
  [T('약속 반지'),T('한 쌍을 팔면 배율 +10'),c=>c.k==='p1'?['m',10]:0],
  [T('천생연분'),T('2마리만 팔면 배율 x2.3'),c=>c.sel.length===2?['x',2.3]:0],
  [T('인연의 실'),T('같은 숫자가 있는 판매마다 배율이 +2씩 계속 커져요'),(c,j)=>['m',2*(j.en||0)],c=>maxSame(c.sel)>=2?1:0]],
 shape:[
  [T('한솥밥'),T('한 가족을 팔면 값 +90'),c=>c.k==='fl'||c.k==='sf'?['c',90]:0],
  [T('대가족'),T('한 가족을 팔면 물고기마다 배율 x1.15'),c=>c.k==='fl'||c.k==='sf'?xx(1.15,c.sel.length):0],
  [T('가문의 방패'),T('한 가족을 팔 때마다 배율이 +4씩 계속 커져요'),(c,j)=>['m',4*(j.en||0)],c=>c.k==='fl'||c.k==='sf'?1:0],
  [T('무지개'),T('네 모양을 모두 팔면 배율 +14'),c=>su62(c.sel)>=4?['m',14]:0],
  [T('오색 깃발'),T('네 모양을 모두 팔면 배율 x2'),c=>su62(c.sel)>=4?['x',2]:0],
  [T('섞인 물약'),T('서로 다른 모양마다 배율 x1.16'),c=>xx(1.16,su62(c.sel))]],
 run:[
  [T('급류'),T('줄줄이를 팔면 배율 +10'),c=>c.k==='st'||c.k==='sf'?['m',10]:0],
  [T('폭포'),T('줄줄이를 팔면 가장 큰 숫자마다 배율 x0.1씩 더 (K면 x2.3)'),c=>c.k==='st'||c.k==='sf'?['x',+(1+.1*Math.max(...c.sel.map(x=>x.r||0))).toFixed(2)]:0],
  [T('긴 강'),T('줄줄이를 팔 때마다 배율이 +6씩 계속 커져요'),(c,j)=>['m',6*(j.en||0)],c=>c.k==='st'||c.k==='sf'?1:0],
  [T('징검다리'),T('서로 다른 숫자를 4개 이상 팔면 배율 +6'),c=>df62(c.sel)>=4?['m',6]:0],
  [T('개구리 뜀'),T('홀수만 또는 짝수만 3마리 이상 팔면 배율 x1.9'),c=>{const L=c.sel.filter(x=>!x.wild);return L.length>=3&&L.every(x=>x.r%2===L[0].r%2)?['x',1.9]:0}],
  [T('물수제비'),T('서로 다른 숫자 5개를 팔면 배율 x1.6'),c=>df62(c.sel)>=5?['x',1.6]:0]],
 trade:[
  [T('두둑한 지갑'),T('가진 코인 3개마다 배율 +1'),()=>['m',Math.floor(G.coins/3)]],
  [T('큰손'),T('코인이 25개 이상이면 배율 x1.8'),()=>G.coins>=25?['x',1.8]:0],
  [T('빈털터리'),T('코인이 4개 이하면 배율 x2.1'),()=>G.coins<=4?['x',2.1]:0],
  [T('단골 장부'),T('장날을 마치면 코인 +4'),()=>0],
  [T('물고기 저금통'),T('장날을 마칠 때마다 배율이 +5씩 계속 커져요'),(c,j)=>['m',5*(j.ed||0)]],
  [T('저울질'),T('팔 때마다 코인 2개를 내고 배율 x1.7'),()=>G.coins>=2?['x',1.7]:0]],
 free:[
  [T('빈 어망'),T('판 뒤에 비는 어망 칸마다 배율 +1'),c=>['m',Math.max(0,NETCAP()-Math.max(0,G.net.length-c.sel.length))]],
  [T('깃털'),T('3마리 이하로 팔면 배율 x1.7'),c=>c.sel.length<=3?['x',1.7]:0],
  [T('고요한 연못'),T('남은 놓아주기마다 배율 x1.18'),()=>xx(1.18,Math.min(6,G.rels||0))],
  [T('방생 부적'),T('이번 여행에 놓아준 물고기 2마리마다 배율 +1'),()=>['m',Math.floor((G.relAll||0)/2)]],
  [T('용왕의 은혜'),T('이번 여행에 놓아준 물고기 5마리마다 배율 x1.1 (8번까지)'),()=>xx(1.1,Math.min(8,Math.floor((G.relAll||0)/5)))],
  [T('빈손'),T('1마리만 팔면 배율 x2.6'),c=>c.sel.length===1?['x',2.6]:0]],
 order:[
  [T('약속의 도장'),T('주문을 맞추면 값 +90'),c=>G.od&&odOk(G.od,c.sel,c.k)?['c',90]:0],
  [T('으뜸 장사꾼'),T('주문을 맞추면 배율 x1.7'),c=>G.od&&odOk(G.od,c.sel,c.k)?['x',1.7]:0],
  [T('편지 다발'),T('이번 여행에 맞춘 주문마다 배율 +2'),()=>['m',2*(G.odM||0)]],
  [T('구겨진 쪽지'),T('주문이 없을 때 팔면 배율 +10'),()=>G.od?0:['m',10]],
  [T('반항의 깃발'),T('주문이 없을 때 팔면 배율 x1.7'),()=>G.od?0:['x',1.7]],
  [T('악수'),T('장날의 첫 판매면 배율 x1.6'),()=>G.soldDay?0:['x',1.6]]]};
/* imprints: a small bonus per level, whatever the host is */
const IM62={star:[T('★ 하나마다 값 +{}'),4,(c,l)=>['c',4*l*st62(c.sel)]],low:[T('숫자 1~5 물고기마다 값 +{}'),6,(c,l)=>['c',6*l*n62(c.sel,isL72)]],royal:[T('J·Q·K마다 배율 +{}'),1,(c,l)=>['m',l*n62(c.sel,isF72)]],pair:[T('같은 숫자가 있으면 배율 +{}'),2,(c,l)=>maxSame(c.sel)>=2?['m',2*l]:0],shape:[T('한 가족을 팔면 배율 +{}'),4,(c,l)=>c.k==='fl'||c.k==='sf'?['m',4*l]:0],run:[T('줄줄이를 팔면 배율 +{}'),4,(c,l)=>c.k==='st'||c.k==='sf'?['m',4*l]:0],trade:[T('코인이 10개 이상이면 배율 +{}'),2,(c,l)=>G.coins>=10?['m',2*l]:0],free:[T('남은 놓아주기마다 값 +{}'),8,(c,l)=>['c',8*l*(G.rels||0)]],order:[T('주문을 맞추면 배율 +{}'),4,(c,l)=>G.od&&odOk(G.od,c.sel,c.k)?['m',4*l]:0]};
const imD62=(s,l)=>IM62[s][0].replace('{}',IM62[s][1]*l);
/* two imprints at II or more on one piece wake something up. not listed until found */
const SC62=[
 ['low','royal',T('거지와 왕자'),T('숫자 1~5와 J·Q·K를 함께 팔면 배율 x1.5'),c=>c.sel.some(isL72)&&c.sel.some(isF72)?['x',1.5]:0],
 ['star','pair',T('마주 보는 별'),T('같은 숫자를 팔면 ★ 하나마다 배율 +2'),c=>maxSame(c.sel)>=2?['m',2*st62(c.sel)]:0],
 ['shape','run',T('고향 가는 길'),T('줄줄이나 한 가족을 팔면 배율 x1.5'),c=>['st','fl','sf'].includes(c.k)?['x',1.5]:0],
 ['trade','order',T('장사의 신'),T('맞춘 주문 3번마다 배율 x1.1 (6번까지)'),()=>xx(1.1,Math.min(6,Math.floor((G.odM||0)/3)))],
 ['star','free',T('별에게 빌기'),T('놓아주기를 다 쓰면 배율 x1.6'),()=>G.rels<=0?['x',1.6]:0],
 ['low','run',T('아장아장'),T('가장 큰 숫자가 7 이하면 배율 x1.6'),c=>c.sel.length>=3&&c.sel.every(x=>x.wild||x.r<=7)?['x',1.6]:0],
 ['royal','trade',T('황금 마차'),T('J·Q·K가 있으면 가진 코인 5개마다 배율 +2'),c=>c.sel.some(isF72)?['m',2*Math.floor(G.coins/5)]:0],
 ['pair','shape',T('닮은 식구'),T('세 마리+한 쌍이나 네 마리를 팔면 배율 x1.7'),c=>['fh','k4','k5'].includes(c.k)?['x',1.7]:0],
 ['order','free',T('느긋한 상인'),T('남은 놓아주기마다 배율 +4'),()=>['m',4*(G.rels||0)]],
 ['low','pair',T('올망졸망'),T('숫자 1~5끼리 같은 숫자면 배율 x1.6'),c=>maxSame(c.sel.filter(isL72))>=2?['x',1.6]:0],
 ['star','royal',T('왕관의 별'),T('★★★인 J·Q·K마다 배율 x1.3'),c=>xx(1.3,n62(c.sel,x=>isF72(x)&&(x.pf||0)>=3))],
 ['shape','order',T('문중 잔치'),T('5마리를 꽉 채워 팔면 배율 x1.4'),c=>c.sel.length===5?['x',1.4]:0]];
const sc62=j=>SC62.filter(s=>j.im&&(j.im[s[0]]||0)>=2&&(j.im[s[1]]||0)>=2);
const top62=j=>{const L=Object.entries(j.im||{}).sort((a,b)=>b[1]-a[1]);return L[0]&&L[0][0]};
const fam62=j=>j.fm||SET_OF[j.k]||top62(j)||'free';
const forms62=j=>!j.e?[]:j.e[1]==null?[3*j.e[0]]:[3*j.e[0],3*j.e[0]+1+j.e[1]];
const stage62=j=>j.e?(j.e[1]==null?1:2):0;
function evo62(sel,k,C,M,S){const EX=ex72(sel),c={sel,EX,k};
  const add=(o,n,ji)=>{if(!o||!o[1]||o[0]==='x'&&o[1]===1)return;if(o[0]==='c')C+=o[1];else if(o[0]==='m')M+=o[1];else M=+(M*o[1]).toFixed(2);S.push({k:'r',n:n+' '+(o[0]==='c'?T('값')+' +'+o[1]:o[0]==='m'?T('배율')+' +'+o[1]:'x'+o[1]),C,M})};
  if(!sel.length)return [C,M];
  G.jok.forEach((j,ji)=>{if(j.im)for(const s in j.im)add(IM62[s][2](c,j.im[s]),SETS[s].n+' '+T('각인'),ji);if(j.e)forms62(j).forEach(i=>{const F=EV62[fam62(j)][i];add(F[2](c,j),F[0],ji)});sc62(j).forEach(s=>add(s[4](c,j),s[2],ji))});
  return [C,M]}
/* what a sale or a market day adds for good */
{const _s=sell40;sell40=function(){const n=G&&G.sells,sel=G?G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]).filter(Boolean):[],k=sel.length?evalHand(sel):'',c={sel,EX:sel,k},r=_s.apply(this,arguments);
  if(G&&G.sells<n&&sel.length){let co=0;G.jok.forEach(j=>forms62(j).forEach(i=>{const s=fam62(j),F=EV62[s][i];if(F[3])j.en=(j.en||0)+F[3](c);if(s==='royal'&&i===3)co+=Math.min(3,n62(sel,isF72));if(s==='trade'&&i===5&&G.coins>=2)co-=2}));if(co)G.coins=Math.max(0,G.coins+co)}return r}}
function day62(){let v=0;G.jok.forEach(j=>forms62(j).forEach(i=>{if(fam62(j)==='trade'){if(i===3)v+=4;if(i===4)j.ed=(j.ed||0)+1}}));return v}
/* ---- pictures and words ---- */
const evi62=(s,i,sz)=>`<i class="evi62" style="width:${sz}px;height:${sz}px;background-size:${6*sz}px ${9*sz}px;background-position:-${i*sz}px -${SF62.indexOf(s)*sz}px"></i>`;
const nx62=j=>need70(j);
const imt62=j=>Object.entries(j.im||{}).map(([s,l])=>`<u class="im62" style="--sc7:${SETS[s].c}" data-tip="${qa(SETS[s].n+' '+T('각인')+' '+RN62[l])}|${qa(imD62(s,l))}||">${SETS[s].n} ${RN62[l]}</u>`).join('');
const cur62=(j,i)=>{const F=EV62[fam62(j)][i];return F[3]||fam62(j)==='trade'&&i===4?((o)=>o&&o[1]?' '+T`(지금 +${o[1]})`:'')(F[2]({sel:[{r:0}],EX:[],k:''},j)):''};
{const _j=jtip72;jtip72=j=>{const a=(_j?_j(j):jtip(j)).split('|');while(a.length<4)a.push('');const L=[];forms62(j).forEach(i=>{const F=EV62[fam62(j)][i];L.push(`<b>${F[0]}</b> ${F[1]}${cur62(j,i)}`)});for(const s in j.im||{})L.push(`${SETS[s].n} ${T('각인')} ${RN62[j.im[s]]}: ${imD62(s,j.im[s])}`);sc62(j).forEach(s=>L.push(`<b>${s[2]}</b> ${s[3]}`));if(L.length)a[3]=(a[3]?a[3]+'<br>':'')+qa(L.join('<br>'));return a.join('|')}}
/* ---- feeding ---- */
const fdP62=k=>Math.max(2,Math.round(JPRICE[JOK[k].r]*.6))+(G&&G.fdN||0);
function gain62(f,h){const s=SET_OF[f.k],x=JOK[f.k].r+1+(s?(s===fam62(h)?1:0):1)+Math.floor((f.x||0)/2),im=Object.assign({},h.im||{}),up=[];
  const L=Object.assign({},f.im||{});if(s)L[s]=(L[s]||0)+1;for(const q in L){if(!im[q]&&Object.keys(im).length>=IMX62){up.push([q,0]);continue}const v=Math.min(3,(im[q]||0)+L[q]);if(v>(im[q]||0)){im[q]=v;up.push([q,v])}}return {x,im,up}}
const bar62=(j,p)=>{const n0=nx62(j),b0=pv70(j),t=n0-b0,v=Math.max(0,(j.x||0)-b0);return t?`<span class="xb62"><i style="width:${Math.min(100,100*v/t)}%"></i>${p?`<u style="left:${Math.min(100,100*v/t)}%;width:${Math.max(0,Math.min(100,100*(v+p)/t)-Math.min(100,100*v/t))}%"></u>`:''}</span>`:`<span class="xb62 mx"><i style="width:100%"></i></span>`};
function feedW62(f,cost,back,take){const L=G.jok.filter(j=>j!==f&&!j.fk),s=SET_OF[f.k],w0=pow78();
  modal(`<div class="fh62"><span class="r${JOK[f.k].r}">${jicon(f.k,40)}</span><div><h2>${T`${JOK[f.k].n}, 누구에게 먹일까요?`}</h2><p>${s?T`먹은 장비는 경험이 쌓이고 ${SETS[s].n} 각인을 얻어요.`:T('먹은 장비는 경험이 쌓여요. 세트가 없는 장비라 경험을 1 더 줘요.')} ${T('먹인 장비는 사라져요.')}</p></div></div><div class="fg62">${L.map((j,i)=>{const g=gain62(f,j),t=nx62(j),ev=t&&(j.x||0)+g.x>=t,F=forms62(j);const o=G.jok,h2=Object.assign({},j,{im:g.im}),p=w0?Math.round(100*(pow78(o.filter(x=>x!==f).map(x=>x===j?h2:x))/w0-1)):0;
   return `<button class="fc62${ev?' ev':''}" data-fh="${i}"><span class="ic">${jicon(j.k,34)}${F.length?evi62(fam62(j),F[F.length-1],20):''}</span><b>${JOK[j.k].n}</b><small>${F.length?EV62[fam62(j)][F[F.length-1]][0]+(j.aw&&j.aw.length?' · '+T`각성 ${j.aw.length}`:''):`${SETS[fam62(j)].n} ${T('갈래')}`}</small>${bar62(j,g.x)}<em>${t?(ev?(stage62(j)<2?T('진화!'):T('각성!')):T`경험 ${(j.x||0)-pv70(j)} → ${(j.x||0)-pv70(j)+g.x} / ${t-pv70(j)}`):T('다 자랐어요')}</em><p>${g.up.map(([q,v])=>v?`${SETS[q].n} ${T('각인')} ${RN62[v]}`:T`${SETS[q].n} 각인은 자리가 없어요`).join(' · ')||(stage62(j)<2?T('새 각인 없음'):T('각성으로 더 강해져요'))}</p>${p>0?`<q>▲${Math.min(999,p)}%</q>`:''}</button>`}).join('')}</div><div class="row"><span class="note">${T('두 번 진화한 뒤에는 각성이 끝없이 이어져요')+(cost?'. '+T('이번 여행에서 먹일 때마다 1코인씩 비싸져요'):'')}</span><button class="go" id="fdX">${T('그만두기')}</button></div>`);$('panel').classList.add('p62');
  $('fdX').onclick=back;$('panel').querySelectorAll('[data-fh]').forEach(b=>b.onclick=()=>{const j=L[+b.dataset.fh];if($('panel').dataset.bz)return;if(cost&&G.coins<cost)return sfx.bad();const g=gain62(f,j);$('panel').dataset.bz=1;if(cost)G.coins-=cost;take&&take();j.x=(j.x||0)+g.x;j.im=g.im;G.fdN=(G.fdN||0)+1;
   const src=$('panel').querySelector('.fh62>span'),d=b.querySelector('.ic').getBoundingClientRect(),a=src.getBoundingClientRect(),z=$('game').getBoundingClientRect().width/640;src.style.zIndex=9;src.animate([{transform:'none'},{transform:`translate(${(d.x-a.x)/z}px,${(d.y-a.y)/z}px) scale(.3)`,opacity:.6}],{duration:380,easing:'ease-in',fill:'forwards'});sfx.whoosh&&sfx.whoosh();
   setTimeout(()=>{sfx.lvl();b.classList.add('ate')},370);setTimeout(()=>{delete $('panel').dataset.bz;const nw=sc62(j).filter(s=>!(META.isc||{})[s[0]+s[1]]);const go=()=>evoCk62(j,back);if(nw.length)secret62(j,nw[0],go);else go()},900)})}
function evoCk62(j,back){const t=nx62(j);if(t&&(j.x||0)>=t)return evoPick62(j,()=>evoCk62(j,back));back()}
function evoPick62(j,back){const s=j.fm=fam62(j),st=stage62(j),b0=st?3*j.e[0]+1:0,opt=st?[b0,b0+1]:[0,3],w0=pow78(),D=META.evo||{};
  modal(`<div class="ep62" style="--sc7:${SETS[s].c}"><div class="et62"><small>${SETS[s].n} · ${st?T('마지막 진화'):T('첫 진화')}</small><h2>${T`${JOK[j.k].n}이(가) 진화해요!`}</h2></div><div class="eg62"><i class="ry"></i>${jicon(j.k,64)}</div><div class="eo62">${opt.map((i,n)=>{const F=EV62[s][i],e=st?[j.e[0],n]:[n],p=w0?Math.round(100*(pow78(G.jok.map(x=>x===j?Object.assign({},j,{e}):x))/w0-1)):0;return `<button data-ev="${n}">${evi62(s,i,64)}<b>${F[0]}</b><p>${F[1]}</p>${p>0?`<q>${T('지금')} ▲${Math.min(999,p)}%</q>`:''}${st?'':`<small>${T('다음 갈래')}: ${[1,2].map(z=>D[s+(i+z)]?EV62[s][i+z][0]:'???').join(' / ')}</small>`}${D[s+i]?'':`<u>${T('도감에 없음')}</u>`}</button>`}).join('')}</div></div>`);$('panel').classList.add('p62','pe62');rec('boon',.8);sfx.fan&&sfx.fan();
  $('panel').querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{if($('panel').dataset.bz)return;$('panel').dataset.bz=1;const n=+b.dataset.ev,i=opt[n];j.e=st?[j.e[0],n]:[n];const nw=!(META.evo||{})[s+i];(META.evo=META.evo||{})[s+i]=1;if(nw)META.shells+=2;saveMeta();
   b.classList.add('pk');rec('evo',1);const P=$('panel'),g=P.querySelector('.eg62');g.classList.add('ch');P.querySelector('.eo62').classList.add('off');setTimeout(()=>vox('evolve',3),950);
   setTimeout(()=>{if(!g.isConnected)return;flash('#fff');shake();rec('bigstamp',.9);g.classList.remove('ch');g.innerHTML=`<i class="ry"></i><i class="bm62"></i>${evi62(s,i,72)}`;g.classList.add('dn');confetti(34,[SETS[s].c,'#ffe14d','#fff']);P.querySelector('h2').textContent=EV62[s][i][0]+'!';if(nw)g.insertAdjacentHTML('beforeend',`<em>${T('도감에 새로 올랐어요!')} ${micon(0,14)} +2</em>`)},900);
   setTimeout(()=>{delete $('panel').dataset.bz;back()},2900)})}
function secret62(j,s,go){(META.isc=META.isc||{})[s[0]+s[1]]=1;META.shells+=5;saveMeta();rec('boon',.9);sfx.fan&&sfx.fan();
  modal(`<div class="ep62 se62"><div class="et62"><small>${SETS[s[0]].n} II + ${SETS[s[1]].n} II</small><h2>${T('각인이 깨어났어요!')}</h2></div><div class="eg62 dn"><i class="ry"></i>${jicon(j.k,64)}</div><b class="sn62">${s[2]}</b><p class="sd62">${s[3]}</p><p class="sd62">${T('도감에 새로 올랐어요!')} ${micon(0,14)} +5</p><button class="go" id="scO">${T('좋아!')}</button></div>`);$('panel').classList.add('p62','pe62');$('scO').onclick=go}
{const _m=modal;modal=function(){$('panel').classList.remove('p62','pe62');delete $('panel').dataset.bz;return _m.apply(this,arguments)}}
/* shop: next to buying there is feeding */
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop||!$('panel').classList.contains('shopC')||!G.jok.length)return r;const S=G.shop;
  $('panel').querySelectorAll('[data-bj]').forEach(b=>{const i=+b.dataset.bj,k=S.j[i];if(!k)return;const w=document.createElement('div');w.className='bw62';b.before(w);b.innerHTML=b.innerHTML.replace(/ ?(코인|coins?)\s*$/i,'')+(/cn75/.test(b.innerHTML)?'':' <i class="cn75"></i>');w.append(b);const p=fdP62(k);w.insertAdjacentHTML('beforeend',`<button class="fd62" ${G.coins<p?'disabled':''}>${T('먹이기')} ${p} <i class="cn75"></i></button>`);w.lastChild.onclick=e=>{e.stopPropagation();sfx.page();feedW62({k},p,()=>shop40(),()=>{S.j[i]=null})}});
  return r}}
/* one piece up close: how far it has grown */
{const _j=jokView;jokView=function(i,back){const r=_j.apply(this,arguments),j=G.jok[i],h=$('panel').querySelector('.jh81');if(!j||!h)return r;const s=fam62(j),t=nx62(j),F=forms62(j);
  h.insertAdjacentHTML('afterend',`<div class="gv62"><div class="gx"><b>${T('성장')}</b>${bar62(j)}<small>${t?T`경험 ${(j.x||0)-pv70(j)} / ${t-pv70(j)}`:T('다 자랐어요')}</small>${imt62(j)||`<small>${T('각인 없음')}</small>`}</div>${F.length||sc62(j).length?`<div class="gf">${F.map(i=>`<div>${evi62(s,i,26)}<span><b>${EV62[s][i][0]}</b><p>${EV62[s][i][1]}${cur62(j,i)}</p></span></div>`).join('')}${sc62(j).map(x=>`<div class="s"><span><b>${x[2]}</b><p>${x[3]}</p></span></div>`).join('')}</div>`:''}</div>`);
  if(G.jok.filter(x=>x!==j&&!x.fk).length&&!j.fk){$('jS').insertAdjacentHTML('afterend',`<button class="ghost" id="jF62">${T('다른 장비에게 먹이기')}</button>`);$('jF62').onclick=()=>feedW62(j,0,()=>back(),()=>{G.jok.splice(G.jok.indexOf(j),1)})}return r}}
/* the shelf wears the emblem of what the piece became */
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G||!G.jok||!$('shelf'))return;document.querySelectorAll('#shelf .g8c').forEach((e,i)=>{const j=G.jok.find(x=>jSlot(x.k)===SLK[i]),F=j?forms62(j):[];if(!F.length||e.querySelector('.evi62'))return;e.classList.add('ev62');e.style.setProperty('--sc7',SETS[fam62(j)].c);e.insertAdjacentHTML('beforeend',evi62(fam62(j),F[F.length-1],13))})}}
/* ---- the book of forms ---- */
let BKT62=0;const nEv62=()=>Object.keys(META.evo||{}).length,nSc62=()=>Object.keys(META.isc||{}).length;
function book62(){const D=META.evo||{},Z=META.isc||{};const cell=(s,i)=>{const o=D[s+i],F=EV62[s][i];return `<span class="bc62${o?'':' q'}${i%3?'':' m'}" ${o?`data-tip="${qa(F[0])}|${qa(F[1])}||"`:`data-tip="???|${qa(i%3?T`${D[s+(i-i%3)]?EV62[s][i-i%3][0]:'???'}에서 갈라져요`:T`${SETS[s].n} 장비의 첫 진화`)}||"`}>${evi62(s,i,20)}<b>${o?F[0]:'???'}</b></span>`};
  return `<div class="bk62"><div class="bt62"><button data-bk="0"${BKT62?'':' class="on"'}>${T('진화')} ${nEv62()}/54</button><button data-bk="1"${BKT62?' class="on"':''}>${T('각인의 비밀')} ${nSc62()}/${SC62.length}</button><small>${BKT62?T('한 장비에 두 가지 각인을 II까지 모으면 깨어나요. 처음 찾으면 조개 +5'):T('가게에서 장비를 먹여 경험 3, 9에 진화해요. 처음 본 모습마다 조개 +2')}</small></div>`+(BKT62?`<div class="bs62">${SC62.map(s=>{const o=Z[s[0]+s[1]];return `<div class="${o?'':'q'}"><b>${o?s[2]:'???'}</b><small>${o?`${SETS[s[0]].n} + ${SETS[s[1]].n}`:T('아직 몰라요')}</small><p>${o?s[3]:''}</p></div>`}).join('')}</div>`:`<div class="bg62">${SF62.map(s=>`<b style="--sc7:${SETS[s].c}">${SETS[s].n}</b>${[0,1,2,3,4,5].map(i=>cell(s,i)).join('')}`).join('')}</div>`)+'</div>'}
const bkB62=(R,draw)=>R.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{BKT62=+b.dataset.bk;sfx.page();draw()});
{const _g=guide40;guide40=function(back,tab){const r=_g.apply(this,arguments);const w=()=>{const P=$('panel');if(TAB78==='e')bkB62(P,()=>guide40(back,'e'))};w();return r};guide=guide40}
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments),M=$('modal'),D=M.querySelector('.tp75 [data-tb75="dia"]')||[...M.querySelectorAll('.tp75 [data-tb75]')].pop();if(!D)return r;
  D.insertAdjacentHTML('beforebegin',`<button data-tb75="evo" class="${TAB75==='evo'?'on':''}">${T('도감')}</button>`);D.previousSibling.onclick=()=>{TAB75='evo';sfx.page();prep40()};if(TAB75==='evo'){M.querySelector('.pb75').innerHTML=book62();bkB62(M,()=>prep40())}return r}}
{const st=document.createElement('style');st.textContent=`
.evi62{display:inline-block;flex:none;background:url(art/evo.webp) no-repeat;image-rendering:auto}
#game #panel.p62{width:560px!important}
.fh62{display:flex;gap:10px;align-items:center}.fh62>span{flex:none;position:relative}.fh62 h2{margin:0 0 3px!important;background:none!important;border:0!important;padding:0!important;color:#7a3a1c!important;font:400 15px/19px 'Galmuri14',sans-serif!important;text-shadow:none!important;box-shadow:none!important}.fh62 p{margin:0;font:10px/14px 'Galmuri11',sans-serif;color:#4a2c1a;word-break:keep-all}
.fg62{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:8px 0 9px}#game .fc62{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;min-height:112px!important;padding:6px 5px 5px!important;background:#fff6df!important;color:#4a2c1a!important;border:2px solid #7a4a2a!important;border-image:none!important;box-shadow:0 2px 0 #3a1f12!important;text-shadow:none!important;white-space:normal;cursor:pointer}#game .fc62:hover{background:#ffeec4!important}#game .fc62.ev{border-color:#d98a00!important;background:#fff0b8!important}
.fc62 .ic{position:relative;display:block;height:34px}.fc62 .ic .evi62{position:absolute;right:-12px;bottom:-3px}#game .fc62 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#4a2c1a;text-shadow:none;word-break:keep-all}#game .fc62 small{font:9px/11px 'Galmuri9',sans-serif;color:#8a5a34}#game .fc62 em{font:9px/12px 'Galmuri9',sans-serif;font-style:normal;color:#8a5a34}#game .fc62.ev em{color:#c0561f;font-size:11px}#game .fc62 p{margin:0!important;font:9px/12px 'Galmuri9',sans-serif!important;color:#2f7a4a!important}#game .fc62 q{quotes:none;position:absolute;right:3px;top:3px;background:#2f7a42;color:#fff;font:8px/11px 'Galmuri9',sans-serif;padding:0 3px}.fc62.ate{animation:at62 .4s}@keyframes at62{40%{transform:scale(1.08);filter:brightness(1.25)}}
.xb62{display:block;position:relative;width:86%;height:6px;background:#d9c39a;border:1px solid #7a4a2a;overflow:hidden;flex:none}.xb62 i{position:absolute;left:0;top:0;bottom:0;background:#e08a1a}.xb62 u{position:absolute;top:0;bottom:0;background:#ffd23f;animation:xb62 .7s infinite alternate}@keyframes xb62{to{opacity:.45}}.xb62.mx i{background:#4f9a46}
#game #panel.pe62{background:radial-gradient(circle at 50% 38%,#2c4a6a,#101a2a 75%)!important;color:#fff4df}.ep62{text-align:center;padding:2px 0 4px}.et62 small{font:10px/13px 'Galmuri11',sans-serif;color:#ffe08a}#game .et62 h2{display:block;margin:1px 0 0!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;color:#fff!important;font:400 20px/26px 'Galmuri14',sans-serif!important;text-shadow:0 2px 0 #0008!important}
.eg62{z-index:3;position:relative;height:74px;display:flex;align-items:center;justify-content:center}.eg62>*{position:relative}.eg62 .ry{position:absolute;left:50%;top:50%;width:170px;height:170px;margin:-85px;background:repeating-conic-gradient(color-mix(in srgb,var(--sc7,#ffd23f) 60%,#fff) 0 12deg,#0000 12deg 30deg);-webkit-mask:radial-gradient(#000 10%,#0000 68%);mask:radial-gradient(#000 10%,#0000 68%);opacity:.4;animation:ry62 14s linear infinite}@keyframes ry62{to{transform:rotate(360deg)}}.eg62.ch>:not(.ry){animation:cg62 .9s ease-in forwards}@keyframes cg62{0%{filter:none}60%{filter:brightness(2) saturate(.6)}70%{transform:translate(-2px,1px) scale(1.05)}76%{transform:translate(2px,-1px) scale(1.08)}82%{transform:translate(-2px,-1px) scale(1.1)}88%{transform:translate(2px,1px) scale(1.12)}100%{filter:brightness(9) saturate(0);transform:scale(.7)}}.eg62.ch .ry{animation-duration:2s;opacity:.8}.eo62.off button:not(.pk){opacity:0;transform:scale(.9);transition:.3s}#game .eo62.off button.pk{transform:none}.eo62 button{animation:eo62 .4s cubic-bezier(.2,1.4,.4,1) backwards}.eo62 button:nth-child(2){animation-delay:.35s}@keyframes eo62{from{transform:translateY(-14px);opacity:0}}.bm62{position:absolute!important;left:50%;top:-70px;width:120px;height:200px;margin-left:-60px;background:linear-gradient(#fff0,#fff,#fff0);animation:bmz62 .7s ease-out forwards}@keyframes bmz62{from{transform:scaleX(.1);opacity:1}40%{transform:scaleX(1.3);opacity:1}to{transform:scaleX(.6);opacity:0}}.eg62.dn>.evi62{animation:dn62 .5s cubic-bezier(.2,1.7,.4,1)}@keyframes dn62{from{transform:scale(3);opacity:0}}.eg62 em{position:absolute!important;bottom:-12px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#101a2a;padding:1px 9px;font:11px/15px 'Galmuri11',sans-serif;font-style:normal;color:#ffe08a}
.eo62{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:6px 30px 0;position:relative}#game .eo62 button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;min-height:132px!important;padding:9px 12px 8px!important;background:#fff6df!important;border:3px solid var(--sc7)!important;border-image:none!important;box-shadow:0 4px 0 #0007!important;color:#4a2c1a!important;text-shadow:none!important;white-space:normal;transition:transform .15s}#game .eo62 button:hover{transform:translateY(-4px)}#game .eo62 button.pk{background:#ffe9a0!important}#game .eo62 b{font:400 15px/19px 'Galmuri14',sans-serif;color:#7a3a1c;text-shadow:none}#game .eo62 p{margin:0!important;font:11px/15px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;word-break:keep-all;text-wrap:balance}#game .eo62 q{quotes:none;background:#2f7a42;color:#fff;font:9px/13px 'Galmuri9',sans-serif;padding:0 5px}#game .eo62 small{margin-top:auto;font:9px/12px 'Galmuri9',sans-serif;color:#8a5a34}#game .eo62 u{position:absolute;left:5px;top:5px;text-decoration:none;font:8px/12px 'Galmuri9',sans-serif;background:#c0561f;color:#fff;padding:0 4px}
.sn62{display:block;font:400 20px/26px 'Galmuri14',sans-serif;color:#ffe08a;margin:10px 0 2px}.sd62{margin:0 0 6px;font:12px/17px 'Galmuri11',sans-serif;color:#fff4df}.se62 .go{margin:8px 0 4px}
#game #panel.shopC .sh4.j87>.bw62{grid-column:1/3!important;grid-row:4!important;display:flex;gap:3px;margin:0;min-width:0}#game #panel.shopC .bw62 button{flex:1 1 0;min-width:0;width:auto!important;margin:0!important;padding-left:1px!important;padding-right:1px!important;white-space:nowrap;letter-spacing:-.3px}#game #panel.shopC .bw62 .fd62:not(:disabled){background:#bfe3a4!important;color:#23401c!important}
.gv62{margin:6px 0 0;background:#fff6df;border:2px solid #c9a878;padding:4px 8px}.gv62 .gx{display:flex;align-items:center;gap:7px;font:10px/14px 'Galmuri11',sans-serif;color:#4a2c1a}.gv62 .gx>b{font-weight:400;color:#7a3a1c}.gv62 .xb62{width:110px}.gv62 small{color:#8a5a34}.im62{text-decoration:none;background:var(--sc7);color:#fff;padding:0 5px;font:9px/13px 'Galmuri9',sans-serif}.gv62 .gf{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;margin-top:3px}.gv62 .gf>div{display:flex;gap:6px;align-items:center}.gv62 .gf b{font:400 11px/13px 'Galmuri11',sans-serif;color:#c0561f}.gv62 .gf p{margin:0;font:9px/12px 'Galmuri9',sans-serif;color:#4a2c1a;word-break:keep-all}
#game .hshelf .g8c.ev62{box-shadow:inset 0 0 0 2px var(--sc7),0 0 6px 1px var(--sc7)}.g8c{position:relative}.g8c>.evi62{position:absolute;right:-3px;bottom:-3px;filter:drop-shadow(0 0 1px #fff)}
.bk62{color:#4a2c1a}.bt62{display:flex;align-items:center;gap:5px;margin:0 0 5px}#game .bt62 button{flex:none;min-height:0!important;font-size:10px!important;line-height:14px!important;padding:2px 8px!important;background:#e8d5b5!important;color:#4a2c1a!important;border:2px solid #7a4a2a!important;border-image:none!important;box-shadow:none!important;text-shadow:none!important}#game .bt62 button.on{background:#7a4a2a!important;color:#fff4df!important}.bt62 small{font:9px/12px 'Galmuri9',sans-serif;color:#8a5a34;margin-left:4px;word-break:keep-all}
.bg62{display:grid;grid-template-columns:44px repeat(6,1fr);gap:2px 4px}.bg62>b{display:flex;align-items:center;justify-content:center;background:var(--sc7);color:#fff;font:400 10px/13px 'Galmuri11',sans-serif}.bc62{display:flex;align-items:center;gap:3px;min-width:0;height:22px;background:#fff6df;border:1px solid #c9a878;padding:0 3px;box-sizing:border-box;overflow:hidden}.bc62.m{background:#ffe9b8;border-color:#a5815a}.bc62 b{font:400 9px/11px 'Galmuri9',sans-serif;min-width:0;word-break:keep-all}.bc62.q .evi62{filter:brightness(0);opacity:.28}.bc62.q b{color:#a08a6a}
.bs62{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.bs62>div{background:#fff6df;border:2px solid #c9a878;padding:4px 7px;min-height:40px;box-sizing:border-box}.bs62 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#c0561f}.bs62 small{margin-left:5px;font:9px/12px 'Galmuri9',sans-serif;color:#8a5a34}.bs62 p{margin:1px 0 0;font:9px/12px 'Galmuri9',sans-serif;color:#4a2c1a;word-break:keep-all}.bs62 .q b{color:#a08a6a}
`;document.head.appendChild(st)}
