/* V790: while fish are picked, the shelf shows which gear reacts to them: value plate on those, the rest fade */
const LT90={};let UP90=0;
function lit90(sel){const R=score40(sel,true),m={};(R.steps||[]).forEach(s=>{let j,o,v;if(s.k==='j'){j=G.jok[s.ji];o=s.o;v=s.v}
  else if(s.k==='r'&&s.n){j=G.jok.find(j=>JOK[j.k]&&(s.n.startsWith(JOK[j.k].n+' ')||forms62(j).some(f=>{const e=(EV62[fam62(j)]||[])[f];return e&&s.n.startsWith(e[0]+' ')})));const q=j&&/([x+])([\d.]+)$/.exec(s.n);if(!q)return;o=q[1]==='x'?'x':s.n.includes(T('값'))?'c':'m';v=+q[2]}
  if(!j)return;const a=m[j.k]||(m[j.k]={c:0,m:0,x:1});if(o==='x')a.x*=v;else a[o]+=v});return m}
{const _r=render40,n=v=>v>=1000?fmt90(v):String(+v.toFixed(v<10?1:0)),fmt90=v=>v>=1e4?Math.round(v/1000)+'k':String(Math.round(v));
 render=render40=function(){_r.apply(this,arguments);if(!G||!G.v71||!G.jok)return;const on=G.sel&&G.sel.length&&(phase==='idle'||phase==='dad')&&G.net,L=on?G.sel.map(i=>G.net[i]).filter(Boolean):[];let m=null;if(L.length)try{m=lit90(L)}catch(e){}
  let up=0;const seen={};document.querySelectorAll('#shelf .g8c').forEach((e,i)=>{const j=G.jok.find(x=>jSlot(x.k)===SLK[i]);if(!j)return;if(!m){return}const a=m[j.k];
   if(!a){if(JOK[j.k].f&&!forms62(j).length&&!(j.aw&&j.aw.length))e.classList.add('off90');return}
   const k=a.x!==1?'x':a.m?'m':a.c?'c':'';if(!k)return;const t=(k==='x'?'x':'+')+(k==='x'?String(+a.x.toFixed(a.x<10?2:0)):n(a[k]));seen[j.k]=t;e.insertAdjacentHTML('beforeend',`<b class="v90 ${k}${t.length>4?' l':''}${LT90[j.k]===t?'':' p'}">${t}</b>`);if(LT90[j.k]!==t)up++});
  for(const k in LT90)if(!seen[k])delete LT90[k];Object.assign(LT90,seen);UP90=up}
 const _h=handTap;handTap=function(){UP90=0;const r=_h.apply(this,arguments);if(UP90&&ac())seq([784,988,1175,1319,1568].slice(0,Math.min(5,UP90)),.05,'triangle',.05,.1);return r}}
{const s=document.createElement('style');s.textContent=`#game .g8c.off90>.pic{opacity:.38;filter:grayscale(.7)}#game .g8c .v90{position:absolute;left:50%;top:-8px;transform:translateX(-50%);height:10px;padding:0 2px;font:8px/10px 'Galmuri7',sans-serif;color:#fff;background:#b8412f;box-shadow:0 0 0 1px #3a1f0c;white-space:nowrap;z-index:3;pointer-events:none}#game .g8c .v90.l{padding:0 1px;letter-spacing:-.5px}#game .g8c .v90.c{background:#2f6fb8}#game .g8c .v90.x{background:#ffd34a;color:#3a1f0c}#game .g8c .v90.p{animation:p90 .22s steps(4)}@keyframes p90{0%{transform:translateX(-50%) translateY(6px)}60%{transform:translateX(-50%) translateY(-2px)}}`;document.head.appendChild(s)}
