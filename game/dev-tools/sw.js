/* the "Swift!" label on the landing blow: middle, right edge, top */
const {chromium}=require('playwright');(async()=>{const L=process.env.L||'ko',b=await chromium.launch();const p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','${L}')`);await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(c=>__T.x(c),c);await X("$('title').classList.remove('on');closeModal();newRun40(true);1");await p.waitForTimeout(3500);
await X("G.casts=10;G.rodLv=5;castLine40(0);1");let t=Date.now();while(await X("phase")!=='bite'&&Date.now()-t<6000)await p.waitForTimeout(20);await X("hook();1");while(await X("phase")!=='reel'&&Date.now()-t<12000)await p.waitForTimeout(20);await p.waitForTimeout(150);
const xs=[[440,290],[600,230]];for(let i=0;i<2;i++){await X(`F.tier=0;F.hookG=2;F.perf=0;Q72.bad=0;Q72.fin=null;Q72.lab='';Q72.x=${xs[i][0]};Q72.y=${xs[i][1]};F.prog=101;fight72(1/60,performance.now());1`);await p.waitForTimeout(260);
console.log(L,await X("JSON.stringify([F.perf,Q72&&Q72.fin&&Q72.fin.sw,$('lab72').textContent])"));await p.screenshot({path:`sw_${L}${i}.png`,clip:{x:760,y:380,width:968,height:592}})}
await b.close()})();
