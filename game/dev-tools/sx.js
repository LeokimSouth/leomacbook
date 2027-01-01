/* a sale with secret gear on: frames while the steps run. K=pieces */
const { chromium } = require('playwright');const L=process.env.L||'ko',K=process.env.K||'xMix';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`localStorage.setItem('nyangLang','${L}')`);await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,200));
await X("Object.assign(META,{tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1})");await p.click('#tNew');await p.waitForTimeout(3500);
await X(`closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';G.jok='${K}'.split(',').map(k=>({k,v:2}));G.round=1;${process.env.X||''};const D=n=>{const d=G.deck.find(x=>C52I[x.n]&&dcard(x).r===n)||G.deck[0];return dcard(d)};G.net=[2,3,7,7,11,12,5].map(D);G.sel=[0,1,2,3,4];render()`);await p.waitForTimeout(400);
console.log(await X("JSON.stringify([G.net.map(c=>c.r),score40(G.sel.map(i=>G.net[i])).steps.map(s=>[s.k,s.n,s.o,s.v,s.C,s.M])])"));
await X("sell40()");const n=+(process.env.N||24);for(let i=0;i<n;i++){await p.waitForTimeout(+process.env.W||170);await p.screenshot({path:`sx${String(i).padStart(2,'0')}.png`})}
await b.close()})()
