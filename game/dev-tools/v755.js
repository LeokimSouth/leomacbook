/* V755: a growth branch for orders */
TREE.push(
 {id:'f1',p:'r',x:1,y:10,k:'ocoin',c:5,pk:'order',n:T('꼼꼼한 장부'),d:T('주문을 맞추면 코인 +1 더')},
 {id:'f2',p:'f1',x:2,y:10,k:'hag',c:10,gk:'oBribe',n:T('흥정의 기술'),d:T('다른 주문으로 바꾸는 값이 무료')},
 {id:'f3',p:'f2',x:3,y:10,k:'ocast',c:14,gk:'oApron',n:T('든든한 새참'),d:T('주문을 맞추면 캐스팅 +1')},
 {id:'f4',p:'f3',x:4,y:10,k:'reg',c:18,gk:'oNote',n:T('단골 장부'),d:T('단골 선물을 주문 2번마다 받아요')},
 {id:'f5',p:'f4',x:5,y:10,k:'omul',c:26,gk:'oFam',n:T('입소문'),d:T('맞춘 주문의 배율이 0.3 더 커져요')},
 {id:'f6',p:'f5',x:6,y:10,k:'osave',c:38,gk:'oPair',n:T('사과 편지'),d:T('하루에 한 번, 어긴 주문이 배율을 절반만 깎아요')});
TREE.forEach(t=>TRI[t.id]=t);TRI.r.y=5;
{const _s=startDay40;startDay40=function(){if(G)G.osv=0;return _s.apply(this,arguments)}}
{const _s=sell40;sell40=function(){const o=G&&G.od,n=G&&G.sells,L=G?G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]).filter(Boolean):[],R=o&&L.length?score40(L,true):null,r=_s.apply(this,arguments);if(!R||!G||G.sells>=n&&!R.k)return r;
  if(R.od){if(!R.brb&&U4('osave'))G.osv=1}else if(U4('ocast')){G.casts++;setTimeout(()=>$('panel').querySelectorAll('.row *').forEach(e=>{if(!e.children.length&&e.textContent.trim().startsWith(T('남은 판매')))e.textContent=`${T('남은 판매')} ${G.sells} · ${T('캐스팅')} ${G.casts}`}),60)}return r}}
{const st=document.createElement('style');st.textContent=`#game .tr87 .tree .tn{width:20px;height:20px}#panel:has(.nsell){position:relative}#panel .gs54{left:9px;top:39px}#panel .gs54 em{white-space:normal;width:120px;box-sizing:border-box;padding:3px 2px;text-wrap:balance;word-break:keep-all}@keyframes gf54{from{transform:scale(1.15);opacity:0}}#panel .os50{right:5px;top:8px;font-size:13px;line-height:18px;padding:2px 7px;border-width:2px}`;document.head.appendChild(st)}
