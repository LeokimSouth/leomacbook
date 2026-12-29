/* V781: point at a set and its gear stands out everywhere on screen; point at gear and its set stands out */
{let cur=null;const inSet=(j,s)=>!!j&&(SET_OF[j.k]===s||(j.im&&j.im[s]>=3)||j.k==='gMix'||JOK[j.k].x83),
 gear=e=>e.dataset.mj!=null?G.jok[+e.dataset.mj]:e.classList.contains('g8c')?G.jok.find(j=>jSlot(j.k)===SLK[[...e.parentNode.children].indexOf(e)]):null,
 clr=()=>document.querySelectorAll('.in81,.un81').forEach(e=>{e.classList.remove('in81','un81');e.style.removeProperty('--in81')}),
 put=(e,on,c)=>{e.classList.add(on?'in81':'un81');if(on)e.style.setProperty('--in81',c)},
 paint=()=>{clr();if(!cur||!G||!G.jok)return;const shop=modalOn(),R=shop?$('panel'):$('game');
  if(cur.s){const c=SETS[cur.s].c;R.querySelectorAll(shop?'[data-mj]':'#shelf .g8c').forEach(e=>{const j=gear(e);if(j||e.classList.contains('g8c'))put(e,inSet(j,cur.s),c)});
   R.querySelectorAll('.tl64.j[data-gk]').forEach(e=>put(e,SET_OF[e.dataset.gk]===cur.s||!!JOK[e.dataset.gk].x83,c))}
  else if(cur.j)R.querySelectorAll('[data-fs]').forEach(e=>{if(inSet(cur.j,e.dataset.fs))put(e,true,SETS[e.dataset.fs].c)})};
 const at=t=>{if(!G||!G.jok||!t||!t.closest)return null;const a=t.closest('#game [data-fs]');if(a)return {s:a.dataset.fs};const b=t.closest('#panel [data-mj],#shelf .g8c'),j=b&&gear(b);return j?{j}:null};
 document.addEventListener('pointerover',e=>{const n=at(e.target);if((n&&cur&&n.s===cur.s&&n.j===cur.j)||(!n&&!cur))return;cur=n;paint();
  /* in the setup window the hint must not cover the gear it talks about */
  const row=n&&n.s&&e.target.closest('.st78'),t=$('ftip'),g=document.querySelector('#panel .gs78');if(row&&t&&g){const G0=$('game').getBoundingClientRect(),k=G0.width/640,r=row.getBoundingClientRect();if(t.getBoundingClientRect().top<g.getBoundingClientRect().bottom)t.style.top=(r.bottom-G0.top)/k+4+'px'}},true);
 document.addEventListener('pointerleave',()=>{cur=null;clr()});
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&cur){cur=null;clr()}},true);
 {const _r=render40;render=render40=function(){const r=_r.apply(this,arguments);if(cur&&cur.s)paint();return r}}
 {const _m=modal;modal=function(){cur=null;clr();return _m.apply(this,arguments)}}}
{const st=document.createElement('style');st.textContent=`#game .un81{opacity:.3!important;filter:saturate(.4)}
#game .in81:not([data-fs]){position:relative;z-index:6;background:color-mix(in srgb,var(--in81) 38%,#fffaf0)!important;box-shadow:0 0 0 2px var(--in81),0 0 8px 3px var(--in81)!important}
#game .g8c.in81{transform:translateY(-3px)}#game #panel .sr.in81,#game #panel .gs78.in81{transform:translateY(-2px)}
#game [data-fs].in81{box-shadow:0 0 0 2px #fff,0 0 7px 2px var(--in81)!important;position:relative;z-index:6}
#set72{flex-wrap:wrap;align-content:flex-start;max-height:180px}#game:has(#ch63) #set72{top:156px!important;max-height:150px}#game #panel .m64{align-items:flex-start}#game #panel .m64 .set7{height:13px;line-height:11px}`;document.head.appendChild(st)}
