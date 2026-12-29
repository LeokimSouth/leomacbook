/* V782: when the same fish can be several hands (gold fish, bent rules), sell them as the hand that fits the order, then as the one worth most */
{const SU=['small','big','long','hard'],C=new Map(),W0=new Map();let force=null,D=null;
 const id=s=>s.map(x=>[x.id,x.r,x.suit,x.wild?1:0,x.m||'',x.pf||0].join()).join(';'),
 all=sel=>{const out=new Set(),W=sel.filter(x=>x.wild),N=sel.filter(x=>!x.wild);let top='hi';
  const see=L=>{const k=ev70(L);out.add(k);if(HR40.indexOf(k)>HR40.indexOf(top))top=k;
   /* the top name hides a family or a run in the same fish: give every fish its own look for one of the two */
   if(k!=='hi'&&k!=='p1'&&k!=='p2'&&k!=='t3'){if(k==='sf'){out.add('fl');out.add('st');return}
    if(k!=='fl'&&fam(L))out.add('fl');if(k!=='st'&&run(L))out.add('st')}};
  const go=(i,acc)=>{if(i>=W.length||i>=2)return see(N.concat(acc,W.slice(2).map(()=>({r:acc[0].r,suit:acc[0].suit}))));
   for(let r=1;r<=13;r++)for(const s of SU)go(i+1,acc.concat([{r,suit:s}]))};go(0,[]);return {top,out}},
 /* same tests as ev70 */
 fam=L=>{const su={};let rn=0;L.forEach(x=>{if(x.m==='rain'){rn++;return}const s=suit72(x.suit);su[s]=(su[s]||0)+1});return rn+Math.max(0,...Object.values(su))>=(G&&G.jok&&setN('shape')>=3?4:5)},
 run=L=>{const gap=G&&G.jok&&hasJ('gSkip')?2:1,rs=[...new Set(L.map(x=>x.r))].sort((a,b)=>a-b);let n=rs.length?1:0,mx=n;for(let i=1;i<rs.length;i++){n=rs[i]-rs[i-1]<=gap?n+1:1;mx=Math.max(mx,n)}return mx>=(G&&G.jok&&setN('run')>=3?4:5)};
 evalHand=function(sel){if(!sel.length)return 'hi';const s=id(sel);if(force&&force.s===s)return force.k;
  if(!G||!G.jok)return all(sel).top;
  let A;if(sel.some(x=>x.wild)){const q=sel.map(x=>[x.r,x.suit,x.wild?1:0,x.m==='rain'?1:0].join()).join(';')+rule78();A=W0.get(q);if(!A){A=all(sel);if(W0.size>4000)W0.clear();W0.set(q,A)}}
  else{const t=ev70(sel);if(sel.length<4||!'k5 k4 fh fl sf'.includes(t))return t;A=all(sel)}
  const {top,out}=A;let best=top;if(out.size<2)return top;
  const cand=[...out].filter(k=>k===top||k==='fl'||k==='st'||(G.od&&odOk(G.od,sel,k)));
  if(cand.length<2||D)return top;
  const key=s+'|'+G.jok.map(j=>j.k+(j.v||0)+(j.e||'')+JSON.stringify(j.im||0)).join()+'|'+JSON.stringify([G.od&&G.od.L,G.odH,G.hl,G.casts,G.rels,G.coins,G.sells]),h=C.get(key);if(h)return h;
  {D=1;const f0=force;try{let bv=null;cand.forEach(k=>{force={s,k};const o=G.od&&odOk(G.od,sel,k)?1:0,v=score40(sel,true).total;if(!bv||o>bv[0]||(o===bv[0]&&(v>bv[1]||(v===bv[1]&&k===top))))bv=[o,v],best=k})}finally{force=f0;D=null}}
  if(C.size>4000)C.clear();C.set(key,best);return best};
 {const _s=sell40;sell40=function(){const r=_s.apply(this,arguments);C.clear();return r}}}
