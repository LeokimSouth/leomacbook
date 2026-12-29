/* V711: deck view grouping toggle (모양별 / 숫자별) */
{
const dkI=d=>{const I=C52I[d.n];return I?{s:I.suit,r:I.r}:{s:'z',r:99}};
const dkGroups=m=>m==='num'?RL.slice(1).map((l,i)=>({k:String(i+1),l,c:'#3b1f2b'})).concat([{k:'99',l:'★',c:'#c9a227'}])
  :SK.map(k=>({k,l:SUITS[k].n,c:SUITS[k].c})).concat([{k:'z',l:T('황금 물고기'),c:'#c9a227'}]);
const dkKey=(m,s,r)=>m==='num'?String(r):s;
const dkHead=(g,n)=>`<i class="dkh" style="--hc:${g.c}">${g.l}<em>${n}</em></i>`;
const dkMode=()=>META.dkv==='num'?'num':'suit';
deckGrid=function(sel,used){const m=dkMode(),by={};
  G.deck.slice().sort(deckSort).forEach(d=>{const I=dkI(d),c=dcard(d),k=dkKey(m,I.s,I.r);(by[k]=by[k]||[]).push(cardHTML(c,(sel&&sel.includes(d.id)?'sel ':'')+(used&&used.has(d.id)?'used':''),`data-d="${d.id}" data-sk="${I.s}" data-rk="${I.r}"`))});
  const body=dkGroups(m).filter(g=>by[g.k]).map(g=>`<div class="dkr" data-gk="${g.k}">${dkHead(g,by[g.k].length)}<div class="dkc">${by[g.k].join('')}</div></div>`).join('');
  return `<div class="dkv"><button class="${m==='suit'?'on':''}" data-dkv="suit">${T('모양별')}</button><button class="${m==='num'?'on':''}" data-dkv="num">${T('숫자별')}</button></div><div class="dkg dk-${m}">${body}</div>`};
function dkRegroup(){const w=document.querySelector('#panel .dkg');if(!w)return;const m=dkMode(),by={};
  w.querySelectorAll('.fc[data-d]').forEach(n=>{const k=dkKey(m,n.dataset.sk,n.dataset.rk);(by[k]=by[k]||[]).push(n)});
  w.innerHTML='';w.className='dkg dk-'+m;
  dkGroups(m).filter(g=>by[g.k]).forEach(g=>{const r=document.createElement('div');r.className='dkr';r.dataset.gk=g.k;r.innerHTML=dkHead(g,by[g.k].length)+'<div class="dkc"></div>';const c=r.lastChild;by[g.k].forEach(n=>c.appendChild(n));w.appendChild(r)});
  document.querySelectorAll('#panel [data-dkv]').forEach(b=>b.classList.toggle('on',b.dataset.dkv===m))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#panel [data-dkv]');if(!b)return;if(META.dkv===b.dataset.dkv)return;META.dkv=b.dataset.dkv;saveMeta();sfx.click();dkRegroup()});
const st=document.createElement('style');st.textContent=`#game .dkv{display:flex;gap:4px;margin:4px 0 2px}#game .dkv button{flex:0 0 auto;padding:3px 10px;font-size:11px;min-height:0;background:#e8d5b5;color:#3b1f2b;border:2px solid #7a4a2a;box-shadow:0 2px 0 #2a0f20}#game .dkv button.on{background:#f0b84a;transform:translateY(1px);box-shadow:0 1px 0 #2a0f20}
#game .dkg.dk-suit,#game .dkg.dk-num{display:flex;flex-direction:column;flex-wrap:nowrap;gap:5px}#game .dkg.dk-num{flex-direction:row;flex-wrap:wrap;gap:5px 8px}
#game .dkr{display:flex;gap:4px;align-items:flex-start;padding:3px;background:#0000000d;border-radius:3px}#game .dk-num .dkr{flex-direction:column;align-items:flex-start}
#game .dkh{font-style:normal;font-size:11px;color:var(--hc);font-weight:bold;min-width:58px;line-height:14px;padding-top:2px}#game .dk-num .dkh{min-width:0;font-size:13px}#game .dkh em{font-style:normal;color:#8a6a5a;font-size:9px;margin-left:3px}
#game .dkc{display:flex;flex-wrap:wrap;gap:3px}`;document.head.appendChild(st);
}
