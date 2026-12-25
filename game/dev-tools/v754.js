/* V754: orders come from the visitors we know. they react to the sale, and every third order met brings a present */
const OK54=[T('바로 이거야! 고마워!'),T('오늘 요리는 최고겠군!'),T('어머, 안목이 있네요.'),T('허허, 딱 맞게 가져왔구나.'),T('제법인데? 마음에 들어.'),T('좋아, 이 맛이지!'),T('아이고, 고맙기도 하지.'),T('으하하, 훌륭한 어부로군!')],
 NO54=[T('음… 이건 아닌데.'),T('이걸로는 요리를 못 해.'),T('제 말을 안 들으셨군요.'),T('허허, 다른 걸 가져왔네.'),T('장난하는 거야?'),T('에잉, 헛걸음했군.'),T('괜찮다, 다음에 부탁하마.'),T('이건 주문한 게 아닌데!')],
 GF54=[{n:T('미끼 1개'),f:()=>{if(G.cons.length<CMAX)G.cons.push(rollBait79(G.cons));else G.coins+=3}},{n:T('어망 물고기 값 +15씩'),f:()=>G.net.forEach(c=>{c.fat=(c.fat||0)+15})},{n:T('방금 판 족보 레벨 +1'),f:k=>{G.hl[k]=hlv(k)+1}},{n:T('캐스팅 +3'),f:()=>{G.casts+=3}},{n:T('코인 +6'),f:()=>{G.coins+=6}},{n:T('놓아주기 +2'),f:()=>{G.rels+=2}},{n:T('코인 +3, 캐스팅 +1'),f:()=>{G.coins+=3;G.casts++}},{n:T('판매 +1'),f:()=>{G.sells++}}];
const regN=g=>(META.reg||{})[g]||0;
function face54(o,s){return o&&o.who!=null&&!o.lord?`<i class="fc54" style="width:${s}px;height:${s}px;background-size:${s*8}px ${s}px;background-position:-${o.who*s}px 0"></i>`:pk79('order',s+2)}
function reg54(o){return !o||o.who==null||o.lord?'':T`단골 ${regN(o.who)%3}/3 · 3번 맞추면 선물: ${GF54[o.who].n}`}
const who54=o=>{if(o&&!o.lord&&o.who==null){let g;do g=rnd76(8);while(g===G.lw54);o.who=G.lw54=g}return o};
{const _o=odNext;odNext=function(){const r=_o.apply(this,arguments);who54(G.od);return r}}
{const _d=dayOpt50;dayOpt50=function(){const r=_d.apply(this,arguments);who54(G.ox);return r}}
{const _r=render40;render=render40=function(){if(G&&G.od)who54(G.od);return _r.apply(this,arguments)}}
{const _s=sell40;sell40=function(){const o=G&&G.od,n=G&&G.sells,L=G?G.sel.slice().sort((a,b)=>a-b).map(i=>G.net[i]).filter(Boolean):[],k=o&&L.length?score40(L,true).k:'',ok=k&&odOk(o,L,k),r=_s.apply(this,arguments);
  if(!k||!G||G.sells===n||o.who==null||o.lord)return r;const g=o.who;let gift=0;if(ok){META.reg=META.reg||{};META.reg[g]=regN(g)+1;if(META.reg[g]%3===0){gift=1;GF54[g].f(k)}saveMeta();saveRun()}
  const pip=regN(g)%3||(gift?3:0);
  setTimeout(()=>{const P=$('panel');if(!P.querySelector('.nsell'))return;P.insertAdjacentHTML('beforeend',`<div class="gs54 ${ok?'ok':'no'}"><p>${(ok?OK54:NO54)[g]}</p><i class="gb54" style="--g:${g}"></i>${gift?'':`<b>${GST[g]}</b><span>${[0,1,2].map(i=>`<u class="${i<pip?'f':''}${ok&&i===pip-1?' n':''}"></u>`).join('')}</span>`}${gift?`<em>${T('단골 선물!')}<br>${GF54[g].n}</em>`:''}</div>`);if(ok)vox('gok'+g,3);if(gift)setTimeout(()=>{sfx.star(3);render();P.querySelectorAll('.row *').forEach(e=>{if(!e.children.length&&e.textContent.trim().startsWith(T('남은 판매')))e.textContent=`${T('남은 판매')} ${G.sells} · ${T('캐스팅')} ${G.casts}`})},500)},1050);return r}}
{const st=document.createElement('style');st.textContent=`
.fc54{display:inline-block;flex:none;background:url(art/faces.webp) 0 0/800% 100% no-repeat;position:static!important}
#nx52 small .fc54{vertical-align:middle}
#panel .gs54{position:absolute;left:71px;top:80px;width:120px;display:flex;flex-direction:column;align-items:center;pointer-events:none;animation:gs54 .35s cubic-bezier(.3,1.5,.5,1)}@keyframes gs54{from{transform:translateX(-26px);opacity:0}}
#panel .gs54 p{margin:0 0 5px;width:100%;box-sizing:border-box;padding:4px 6px;background:#fffdf4;border:2px solid #4a2c1a;font:10px/13px 'Galmuri9',sans-serif;color:#4a2c1a;text-align:center;word-break:keep-all;text-wrap:balance}#panel .gs54.no p{color:#c0392b}
.gb54{width:80px;height:80px;background:url(art/guests.webp) calc(var(--g)*-80px) -6px/640px 96px no-repeat;position:static!important;border-bottom:2px solid #4a2c1a}.gs54.no .gb54{filter:saturate(.45) brightness(.92)}.gs54.ok .gb54{animation:gb54 .5s .3s 2 ease-in-out}@keyframes gb54{50%{transform:translateY(-5px)}}
.gs54>b{font:400 10px/14px 'Galmuri11B',sans-serif;color:#7a3a1c;margin-top:2px;white-space:nowrap}.gs54 span{display:flex;gap:3px;margin-top:1px}.gs54 u{width:8px;height:8px;border:1px solid #7a3a1c;background:#e6d3a8;transform:rotate(45deg) scale(.8)}.gs54 u.f{background:#e0503a}.gs54 u.n{animation:gu54 .4s .5s both}@keyframes gu54{from{transform:rotate(45deg) scale(2.6);opacity:0}}
.gs54 em{text-align:center;margin-top:-4px;z-index:1;font:400 10px/13px 'Galmuri11B',sans-serif;font-style:normal;background:#ffd23f;border:2px solid #7a3a1c;color:#5a2410;padding:3px 6px;white-space:nowrap;animation:gf54 .3s .5s both}@keyframes gf54{from{transform:scale(1.8);opacity:0}}
`;document.head.appendChild(st)}
