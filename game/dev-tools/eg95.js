/* 1: opening a second piece by shells is worn next trip; 2: storage piece in the same slot gives way; 3: reload keeps it; 4: how much the three first pieces add */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,200));
await X("Object.assign(META,{tut:9,v40:1,runs:3,od50:1,fd62:1,f72:9,t84:1,shells:40,eng:{xMix:1}});saveMeta();TAB75='eng';prep40()");await p.waitForTimeout(500);
await p.click('[data-e83=xAll]');await p.waitForTimeout(300);await p.click('#buy83');await p.waitForTimeout(700);await p.screenshot({path:'eg95a.png'});
console.log(await X("JSON.stringify([META.shells,META.engN,META.eng])"));
await p.click('#goRun');await p.waitForTimeout(3500);for(let i=0;i<14;i++){await p.waitForTimeout(500);if(await X("$('banner').classList.contains('on')&&/비법|secret/.test($('banner').textContent)")){await p.screenshot({path:'eg95b.png'});break}}
console.log(await X("JSON.stringify([G.jok.map(j=>j.k),G.casts,META.engN,$('banner').textContent])"));
await p.reload();await p.waitForTimeout(2500);const c=await p.$('#tCont');if(c)await c.click();await p.waitForTimeout(2000);console.log(await X("JSON.stringify([G.jok.map(j=>j.k),G.casts])"));
console.log(await X(`(()=>{const o={};G.round=0;G.day=0;for(const k of ['none','xEcho','xMix','xHeld','xAll','xLast','xSolo','xBase']){G.jok=k==='none'?[]:[{k}];let s=0,n=60;let sd=7;const R=Math.random;Math.random=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let t=0;t<n;t++){const D=G.deck.slice().sort(()=>Math.random()-.5).slice(0,7);G.net=D.map(d=>dcard(d));G.sel=[];const b=best40();s+=b?b.R.total:0}Math.random=R;o[k]=Math.round(s/n)}G.net=[];G.sel=[];return JSON.stringify(o)})()`));
await b.close()})()
