/* V784: the growth tree keeps few steps, and each one is felt; everything spent on the old one comes back */
{const old={};TREE.forEach(t=>old[t.id]=t.c||0);
 const N=(id,p,c,ic,n,d,u)=>({id,p,c,ic,n,d,u,k:null,x:0,y:0});
 TREE.length=0;for(const k in TRI)delete TRI[k];
 TREE.push({id:'r',k:null,c:0,ic:10,n:T('첫 낚시'),d:''},
 N('A1','r',8,2,T('아빠의 낚싯대'),T('낚싯대 +2에 감는 힘 +10%로 시작'),{rod:2,rpow:2}),
 N('A2','A1',20,15,T('밝은 눈'),T('물속 카드 +2장'),{water:2}),
 N('A3','A2',35,7,T('물속을 꿰뚫는 눈'),T('물속 카드 왼쪽 2장의 숫자가 보여요'),{lens:2}),
 N('A4','A3',60,13,T('한 번 더!'),T('장날마다 판매 +1번'),{sell:1}),
 N('B1','r',6,1,T('든든한 비상금'),T('시작 코인 +6'),{coin:2}),
 N('B2','B1',15,13,T('단골 장터'),T('장날을 마칠 때 코인 +3'),{pay:3}),
 N('B3','B2',30,7,T('큰 가게'),T('가게 장비 진열 +2칸'),{shop:2}),
 N('B4','B3',50,6,T('비법 상인'),T('열어 둔 비법 장비가 가게마다 꼭 1개 나와요'),{sec:1}),
 N('C1','r',10,8,T('창고 1칸'),T('창고 장비 1개를 끼고 출발'),{carry:1}),
 N('C2','C1',25,8,T('창고 2칸'),T('창고 장비 2개를 끼고 출발'),{carry:1}),
 N('C3','C2',45,8,T('창고 3칸'),T('창고 장비 3개를 끼고 출발'),{carry:1}),
 N('C4','C3',60,10,T('가문의 비결'),T('끼고 있는 세트마다 1개 더 낀 걸로 쳐요'),{set:1}),
 N('D1','r',8,4,T('너그러운 마음'),T('장날마다 놓아주기 +2번'),{rel:2}),
 N('D2','D1',18,5,T('새벽 낚시'),T('장날마다 캐스팅 +2번'),{cast:2}),
 N('D3','D2',35,14,T('공사 단골'),T('낚시터 공사가 1코인 싸고 물고기를 더 많이 바꿔요'),{pack:1,repick:1}),
 N('D4','D3',55,9,T('족보 달인'),T('모든 족보를 Lv3으로 시작'),{hl:2}),
 N('E1','r',8,11,T('미끼 주머니'),T('미끼 칸 +1, 미끼 2개를 들고 출발'),{bstart:1,bslot:1}),
 N('E2','E1',20,3,T('야무진 바늘'),T('미끼를 캐스팅 2번 더, 섞은 미끼는 2번 더 써요'),{bcast:2,bmix:1}),
 N('E3','E2',30,9,T('주문 전문가'),T('주문을 맞추면 캐스팅 +1, 코인 +1'),{ocast:1,ocoin:1,hag:1}),
 N('E4','E3',50,6,T('입소문'),T('맞춘 주문의 배율이 0.9 더 커져요'),{omul:3,reg:1,osave:1}));
 TREE.forEach(t=>TRI[t.id]=t);
 {const _t=treeSync;treeSync=function(){_t.apply(this,arguments);const u=META.up4||{};TREE.forEach(t=>{if(t.u&&tOwn(t.id))for(const k in t.u)u[k]=(u[k]||0)+t.u[k]});META.up4=u;CMAX=3+(u.bslot||0);for(const k in HB79){const C=CONS[k];if(!C||!C.d87)continue;const w=T('다음 6번 동안');C.d=C.d87.replace(w,w.replace('6',6+(u.bcast||0)))}}}
 if(!META.t84){let b=0;for(const id in (META.tree||{}))b+=old[id]||0;META.tree={};META.t84=1;if(b){META.shells=(META.shells||0)+b;META.t84b=b}treeSync();saveMeta()}else treeSync()}
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(META.t84b&&Object.keys(META.tree||{}).length){META.t84b=0;saveMeta()}if(G&&U4('hl')){for(const k in HANDS)G.hl[k]=hlv(k)+U4('hl');render()}return r}}
{const _s=startDay40;startDay40=function(){const r=_s.apply(this,arguments);if(G&&G.v71&&U4('sell'))G.sells+=U4('sell');return r}}
treeHTML=function(){const R=[['A',T('낚시')],['B',T('장사')],['C',T('장비')],['D',T('낚시터')],['E',T('미끼')]];
 return `<div class="tr84">${R.map(([q,n])=>`<b class="h84">${n}</b>`+[1,2,3,4].map(i=>{const t=TRI[q+i],own=tOwn(t.id),rd=!own&&tOwn(t.p);return `<button data-tn="${t.id}" class="n84 ${own?'own':rd?META.shells>=t.c?'ok':'rd':'no84'}"><span><b>${t.n}</b><small>${t.d}</small></span>${own?'':`<em>${t.c}</em>`}</button>`}).join('')).join('')}</div>`};
{const _p=prep40;prep=prep40=function(){const r=_p.apply(this,arguments);if(TAB75==='tree'){const f=$('modal').querySelector('.ft75>div');if(f){const p=f.querySelector('p');if(META.t84b&&p)p.textContent=T`나무를 새로 심고, 전에 쓴 조개 ${META.t84b}개를 모두 돌려줬어요.`;if(TUNDO.length){const c=$('modal').querySelector('.pc75');(c||f).insertAdjacentHTML('afterend',undoB());if(c)c.style.display='none';$('tUndo').onclick=()=>{const id=TUNDO.pop();if(!id||!META.tree[id])return treeRe();delete META.tree[id];META.shells+=TRI[id].c;treeSync();saveMeta();sfx.plop();treeRe()}}}}return r}}
{const st=document.createElement('style');st.textContent=`.tr84{display:grid;grid-template-columns:44px repeat(4,1fr);grid-auto-rows:44px;gap:4px 8px;align-items:stretch}#game .tr84 .h84{font:400 14px/44px 'Galmuri14',sans-serif;color:#7a3a1c}
#game .tr84 .n84{position:relative;display:flex;align-items:center;gap:4px;text-align:left;background:#fffaf0;border:1px solid #dcc49a;box-shadow:none;border-radius:0;padding:1px 4px 1px 6px;min-height:0;min-width:0;height:44px;color:#4a2c1a;transform:none}#game .tr84 .n84 span{display:flex;flex-direction:column;min-width:0;flex:1}
#game .tr84 .n84 b{font:10px/13px 'Galmuri11B',sans-serif;color:#7a3a1c;white-space:nowrap}#game .tr84 .n84 small{font:9px/11px 'Galmuri9',sans-serif;color:#5a3a22;white-space:normal;word-break:keep-all}#game .tr84 .n84 em{position:absolute;right:0;top:0;font:normal 9px/12px 'Galmuri9',sans-serif;background:#6a4a30;color:#fff;padding:0 3px}
#game .tr84 .own{background:#dcefc8;border-color:#6aa84f}#game .tr84 .ok{background:#fff3c4;border-color:#d9a400}#game .tr84 .ok em{background:#c0561f}#game .tr84 .no84{background:#e6dac4}#game .tr84 .no84>*{opacity:.6}#game .tr84 .n84+.n84::before{content:'';position:absolute;left:-9px;top:21px;width:8px;height:2px;background:#b99a6a}#game .tr84 .n84.own::before,#game .tr84 .n84.ok::before,#game .tr84 .n84.rd::before{background:#6aa84f!important}
#game .ft75 #tUndo{font:10px/14px 'Galmuri11',sans-serif;min-height:0;padding:1px 6px;margin:0}
#game.en57 .tr84 .h84,.en57 .tr84 .h84{font-size:11px!important}#game .tr84 .n84 .pic{flex:none}`;document.head.appendChild(st)}
