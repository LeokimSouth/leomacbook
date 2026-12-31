/* distinct species met after n catches at each spot */
const { chromium } = require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2000);
console.log(await p.evaluate(q=>window.__T.x(q),"JSON.stringify([0,1,2,3,4,5].map(s=>{const D=spotBuild(s);const f=n=>{let t=0;for(let k=0;k<200;k++){const S=new Set();for(let i=0;i<n;i++)S.add(D[Math.random()*D.length|0].n);t+=S.size}return Math.round(t/200)};return [new Set(D.map(d=>d.n)).size,f(8),f(16),f(26)]}))"));await b.close()})()
