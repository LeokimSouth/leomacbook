/* V789: 13 pieces so that every set can fill all 8 slots. Most of them look at the whole hand (order, sum, neighbours, leftovers), not at one number range */
{const L=c=>c.base||c.sel,N=c=>L(c).filter(x=>!x.wild),cnt=c=>{const m={};N(c).forEach(x=>m[x.r]=(m[x.r]||0)+1);return Object.values(m)},sum=c=>N(c).reduce((s,x)=>s+Math.min(10,x.r),0),X=(b,n)=>n>0?['x',+(b**n).toFixed(2)]:0,P=(b,n)=>n>0?['m',b*n]:0;
 const g=(n,i,slot,set,name,d,r,f,cur)=>{JOK[n]={n:name,d,r,ic:'paw',s:slot,f};if(cur)JOK[n].cur=cur;JSLOT[n]=slot;JKEYS.push(n);GI78[n]=400+i;GN78[n]=name;SET_OF[n]=set;SETS[set].k.push(n)};
 g('nPairC',0,'chest','pair',T('단짝 조끼'),T('같은 숫자가 모인 묶음마다 배율 x1.5'),1,c=>X(1.5,cnt(c).filter(v=>v>1).length));
 g('nRunC',1,'chest','run',T('사다리 조끼'),T('숫자가 1 차이 나는 이웃마다 배율 +4'),0,c=>{const s=new Set(N(c).map(x=>x.r));return P(4,[...s].filter(r=>s.has(r+1)).length)});
 g('nRoyC',2,'chest','royal',T('왕실 예복'),T('J, Q, K 중 판 종류마다 배율 x1.4'),1,c=>X(1.4,new Set(N(c).filter(isF72).map(x=>x.r)).size));
 g('nLowC',3,'chest','low',T('꼬마 앞치마'),T('판 숫자의 합이 15 이하면 배율 x2'),1,c=>N(c).length&&sum(c)<=15?['x',2]:0);
 g('nPairS',4,'shoes','pair',T('짝맞춤 운동화'),T('맨 왼쪽과 맨 오른쪽의 숫자가 같으면 배율 x2'),1,c=>{const a=L(c);return a.length>1&&!a[0].wild&&a[0].r===a[a.length-1].r?['x',2]:0});
 g('nRoyS',5,'shoes','royal',T('행진 장화'),T('J·Q·K와 숫자 1~4를 같이 팔면 배율 x2.5'),2,c=>N(c).some(isF72)&&N(c).some(x=>x.r<5)?['x',2.5]:0);
 g('nShH',6,'hand','shape',T('물감 장갑'),T('맨 왼쪽과 같은 모양인 물고기마다 배율 +3'),0,c=>{const a=L(c);return a[0]&&!a[0].wild?P(3,N(c).filter(x=>x!==a[0]&&x.suit===a[0].suit).length):0});
 g('nTrH',7,'hand','trade',T('주판 장갑'),T('판 숫자의 합이 5의 배수면 배율 x2 (J·Q·K는 10)'),1,c=>N(c).length&&sum(c)%5===0?['x',2]:0);
 g('nTrT',8,'head','trade',T('상인 모자'),T('가진 코인 10개마다 배율 x1.2 (5번까지)'),1,()=>X(1.2,Math.min(5,Math.floor(G.coins/10))));
 g('nPairD',9,'rod','pair',T('쌍둥이 찌 낚싯대'),T('짝이 없는 숫자마다 배율 +4'),0,c=>P(4,cnt(c).filter(v=>v===1).length));
 g('nFrD',10,'rod','free',T('빈 어망 낚싯대'),T('어망에 물고기를 남기지 않고 팔면 배율 x2'),1,c=>held73(L(c)).length?0:['x',2]);
 g('nShR',11,'reel','shape',T('무지갯빛 릴'),T('판 모양이 딱 2가지면 배율 x2'),1,c=>new Set(N(c).map(x=>x.suit)).size===2?['x',2]:0);
 g('nFrL',12,'line','free',T('풀어 주는 낚싯줄'),T('오늘 놓아준 물고기마다 배율 +4'),0,()=>P(4,G.relDay||0),()=>T`지금 배율 +${4*(G.relDay||0)}`)}
{const _g=gear78;gear78=function(k,sz){const i=GI78[k];if(!(i>=400))return _g(k,sz);const n=i-400;return `<i class="pic ric2 g78i" style="width:${sz}px;height:${sz}px;background-image:url(art/new.webp);background-size:${4*sz}px ${4*sz}px;background-position:-${n%4*sz}px -${(n>>2)*sz}px"></i>`}}
{const s=document.createElement('style');s.textContent='#game .tl64.j.w89 .tp64 .g78i:last-child{position:relative;left:-7px}';document.head.appendChild(s);
 /* three digit gains reach further left: move the picture away from the badge */
 const _t=tidy64;tidy64=function(){const r=_t.apply(this,arguments);document.querySelectorAll('.tl64.j').forEach(t=>{const e=[...t.querySelectorAll(':scope>.tg64')].find(e=>/\d{3}%/.test(e.textContent));if(e)t.classList.add('w89')});return r}}
