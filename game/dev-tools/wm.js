/* how much each pond work really changes a sale, over many random setups; and how often a shop offers a real choice */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const run=async(seed)=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','ko')`);await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(2000);
const X=c=>p.evaluate(c=>__T.x(c),c);await X("$('title').classList.remove('on');closeModal();newRun40(true);1");await p.waitForTimeout(2500);
return JSON.parse(await X(`(()=>{const T0=performance.now(),D0=G.deck.map(d=>Object.assign({},d)),o={},sh=[];while(performance.now()-T0<40000){G.deck=D0.map(d=>Object.assign({},d));G.jok=[];const n=3+rnd76(6);for(let i=0;i<n;i++){const k=rollJ();if(!jOcc(k))G.jok.push({k})}
 for(let w=0;w<rnd76(4);w++){const L=rollW68().filter(q=>q.k!=='x');if(L.length)G.deck=res68(L[0]).deck}
 for(const k in WK68){const q=mkW68(k);if(okW68(q)){const v=pct68(q);(o[k]=o[k]||[]).push(v)}}
 const S=rollW68().map(q=>q.k==='x'?0:pct68(q)).sort((a,b)=>b-a);sh.push(S)}
return JSON.stringify([o,sh])})()`))};
const R=await Promise.all([1,2,3].map(run)),o={},sh=[];R.forEach(([a,s])=>{for(const k in a)o[k]=(o[k]||[]).concat(a[k]);sh.push(...s)});const q=(L,f)=>L.slice().sort((a,b)=>a-b)[Math.floor(L.length*f)];
for(const k in o)console.log(k.padEnd(6),'n',o[k].length,' 25%/50%/75%:',q(o[k],.25),q(o[k],.5),q(o[k],.75),'  <=3%:',Math.round(100*o[k].filter(v=>v<=3).length/o[k].length)+'%');
console.log('shops',sh.length,'median best/2nd/3rd',[0,1,2].map(i=>q(sh.map(s=>s[i]||0),.5)).join(' / '),' second within 5 points of best:',Math.round(100*sh.filter(s=>s[0]-s[1]<=5).length/sh.length)+'%',' only one useful (others<=3):',Math.round(100*sh.filter(s=>s[1]<=3).length/sh.length)+'%');await b.close()})();
