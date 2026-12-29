/* V785: the first trip opens one thing at a time. Stage 0 = first market day: catch, sell, gear. 1 = second day: pond works, reward. 2 = first lord day: baits, number change. 9 = everything (any later spot or trip) */
function nv85(){return !G||(META.runs||0)>0||G.round||G.final||G.deep||!G.v71?9:G.day}
STORY.intro=T('치즈의 아빠는 전설의 물고기를 낚겠다며 <em>빚</em>만 남기고 떠났어요. 치즈는 아빠의 낡은 낚싯대를 들었어요. 물고기를 팔아 빚을 갚으면서 <em>아빠를 따라가요.</em>');
{const _s=scenes75;scenes75=function(t,h){return h===STORY.intro?[['art/st3.webp','start']]:_s.apply(this,arguments)}}
function how85(back){const w=document.querySelector('#shl40 .fc'),c=(G.shc||[]).find(x=>!x.wild)||G.shc[0],K=Object.keys(SUITS).filter(k=>k!==c.suit),pr=[c,Object.assign({},c,{suit:K[0]})].map(x=>cardHTML(x)).join(''),
  P=[[T('낚아요'),w?w.outerHTML.replace(/ (style="[^"]*(left|top):[^"]*"|data-\w+="[^"]*"|id="[^"]*")/g,m=>/^ style/.test(m)?m.replace(/(left|top):[^;"]*;?/g,''):''):'',T('물속 카드를 누르면 낚여요')],
   [T('모아서 팔아요'),pr,T('숫자나 모양을 맞춰 팔면 점수가 커요')],
   [T('장비를 사요'),['gLowR','gLowB'].map(k=>jicon(k,44)).join(''),T('번 코인으로 장비를 사면 점수가 훨씬 커져요')]];
  modal(`<div class="w85"><h2>${T('이렇게 해요')}</h2><div class="r85">${P.map((p,i)=>`<div><b><i>${i+1}</i>${p[0]}</b><span>${p[1]}</span><p>${p[2]}</p></div>`).join('')}</div><p class="g85">${T`오늘 목표 <b>${n57(target())}점</b>을 넘기면 다음 장날로 가요`}</p><button class="go" id="gOk">${T('낚시 시작')}</button></div>`);
  $('panel').querySelectorAll('.r85 button').forEach(b=>{b.tabIndex=-1});$('gOk').onclick=()=>back?back():closeModal()}
{const _g=guide40;guide40=function(back,tab){if(!tab&&nv85()===0&&!G.g85&&!G.sold&&!G.net.length){G.g85=1;return how85(back)}return _g.apply(this,arguments)};guide=guide40}
{const _t=tabs78;tabs78=function(){const n=nv85(),h=_t.apply(this,arguments);if(n>2)return h;const off=[n>0||G.jok.length?'':'s',n>1?'':'d','m','e'].filter(Boolean);return h.replace(/<button data-t78="(\w)".*?<\/button>/g,(m,k)=>off.includes(k)&&TAB78!==k?'':m)}}
{const _t=tip40;tip40=function(){return nv85()<2&&G.net.length?'':_t.apply(this,arguments)}}
{const _c=checkDay40;checkDay40=function(){if(G&&nv85()===0)G.bxp=0;return _c.apply(this,arguments)}}
{const _r=render40;render=render40=function(){_r.apply(this,arguments);if(!G)return;const n=nv85(),g=$('game').classList;g.toggle('a85',n===0);g.toggle('b85',n===1);g.toggle('c85',n===0&&!G.net.length&&!G.sold&&phase==='idle');g.toggle('s85',n===0&&!G.sold&&(G.sel||[]).length>1)}}
/* gear in the first two shops only speaks about fish and hands the player already knows */
const NO85=LANG==='en'?/pond|pack|feel|coin|interest|work|releas|★|order|spot|bait|cast|sale|shop|care|day|gold|glass|rainbow|legend|facilit|changed|next slot|every set|species/i:/낚시터|꾸러미|손맛|코인|이자|공사|놓아|★|주문|어장|미끼|판매|캐스팅|상점|손질|가게|장날|오늘|무지개|전설|유리|황금|금 |방생|바꾼|다음 칸|세트마다|종마다/;
const ok85=k=>!!JOK[k]&&!NO85.test(String(JOK[k].d).replace(/<[^>]+>/g,''))&&(JOK[k].r||0)<3;
{const _j=rollJs;rollJs=function(){let L=_j.apply(this,arguments);if(nv85()>1||!Array.isArray(L))return L;const P=JKEYS.filter(k=>ok85(k)&&!G.jok.some(j=>j.k===k));L=L.slice();
  L.forEach((k,i)=>{if(!k||ok85(k))return;const has=new Set(L.filter((_,n)=>n!==i)),sl=new Set([...has].map(jSlot)),q=P.filter(x=>!has.has(x)&&!sl.has(jSlot(x)));if(q.length)L[i]=q[Math.random()*q.length|0]});return L}}
/* the shop grows the same way: gear, then pond works, then the rest */
{const _i=items64;items64=function(){const n=nv85(),L=_i.apply(this,arguments);return n>1?L:L.filter(x=>x.t==='j'||n&&x.t==='w')}}
{const _t=tidy64;tidy64=function(){_t.apply(this,arguments);const n=nv85(),V=$('panel').querySelector('.vw64');if(!V||n>1)return;V.classList.add(n?'t85':'q85');
  if(!n)V.querySelector('.m64').insertAdjacentHTML('beforebegin',`<p class="p85">${T('장비는 끼고 있으면 팔 때마다 저절로 힘을 써요. 8칸을 채우며 서로 맞는 장비를 찾아요.')}</p>`)}}
{const st=document.createElement('style');st.textContent=`#game.a85 :is(#items,#adj40,#xp74,#dkBtn,.dpl,.dpr),#game.b85 :is(#items,#adj40){display:none!important}
#game.c85 #shl40 .fc{animation:gl85 1.1s ease-in-out infinite alternate}#game.s85 #sell40{animation:gl85 .7s ease-in-out infinite alternate}@keyframes gl85{from{box-shadow:0 0 0 0 #ffe14d00}to{box-shadow:0 0 0 3px #ffe14d,0 0 12px 2px #ffe14daa}}
.w85{display:flex;flex-direction:column;align-items:center;gap:8px}#game .w85 h2{margin:0}.r85{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}.r85>div{background:#fffaf0;border:2px solid #c9ae84;padding:6px;display:flex;flex-direction:column;align-items:center;gap:6px}
#game .r85>div>b{font:400 14px/18px 'Galmuri14',sans-serif;color:#7a3a1c;display:flex;gap:5px;align-items:center}#game .r85>div>b>i{font:normal 10px/16px 'Galmuri11B',sans-serif;width:16px;height:16px;text-align:center;background:#c0561f;color:#fff}.r85>div>span{height:88px;display:flex;align-items:center;justify-content:center;gap:6px}#game .r85 .fc{position:relative!important;left:auto!important;top:auto!important;transform:none!important;animation:none!important;pointer-events:none;opacity:1!important}
.s75 .dots i:only-child{display:none}.r85>div>span>*{zoom:1.35}#game .r85 .fc.hb .bn{position:absolute!important;left:3px!important;top:2px!important;margin:0!important}#game .r85 .fc.hb .sil{margin-top:16px!important}#game #panel .r85 p{margin:0!important;font:11px/15px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;text-align:center;word-break:keep-all;text-wrap:balance;min-height:30px}#game #panel .g85{margin:0!important;font:12px/16px 'Galmuri11',sans-serif!important;color:#4a2c1a!important}#game #panel .g85 b{color:#c0561f}
#game .q85 :is(.h64,.gw68,.ph68){display:none!important}#game #panel .q85 .gj68 .tl64{height:196px!important}#game #panel .q85 .tp64{height:52px!important}#game #panel .q85 .tp64>*{zoom:1.6}#game #panel .q85 .tl64>b{font-size:12px;line-height:16px;height:18px}#game #panel .q85 .tl64 p{font-size:11px!important;line-height:14px!important}#game #panel .q85 .b68{height:20px!important}
#game #panel .p85{margin:4px 0!important;font:11px/16px 'Galmuri11',sans-serif!important;color:#4a2c1a!important;text-align:center!important}
#game .t85 :is(.h64,.gw68){grid-template-columns:repeat(3,minmax(0,1fr))!important}#game .t85 .h64>h3:not(:first-child){display:none}#game .t85 .h64>h3{grid-column:1/-1!important}`;document.head.appendChild(st)}
