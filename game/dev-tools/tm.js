/* how long a sale takes with full gear. K sets of gear */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`localStorage.setItem('nyangLang','ko')`);await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,200));await X("Object.assign(META,{tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1})");await p.click('#tNew');await p.waitForTimeout(3500);
for(const th of ['royal','low','star','SEC']){
await X(`closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';G.sells=3;G.score=0;G.jok=SLK.map(s=>{const P=JKEYS.filter(k=>jSlot(k)===s);return {k:'${th}'==='SEC'?ENG83.find(k=>jSlot(k)===s):P.find(k=>SET_OF[k]==='${th}')||P[0],v:3}});G.round=2;const D=n=>{const d=G.deck.find(x=>C52I[x.n]&&dcard(x).r===n)||G.deck[0];const c=dcard(d);c.pf=3;return c};G.net=('${th}'==='low'?[2,3,2,4,4]:[11,12,11,13,12]).map(D);G.sel=[0,1,2,3,4];render()`);await p.waitForTimeout(300);
const st=await X("score40(G.sel.map(i=>G.net[i]),true).steps.length");const t=Date.now();await X("sell40()");let c=0;for(;;){await p.waitForTimeout(50);if(await X("!!document.querySelector('.srel.ct63')"))break;if(!c&&await X("!!$('bm69')"))c=Date.now()-t;if(Date.now()-t>40000)break}console.log(th,'steps',st,'show at',c,'done',Date.now()-t);await p.waitForTimeout(800)}
await b.close()})()
