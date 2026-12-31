/* every water event card, order plate on: does its text fit, does it touch anything */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const L of ['ko','en']){const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`localStorage.setItem('nyangLang','${L}')`);await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(q=>window.__T.x(q),c);
await X("Object.assign(META,{tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1})");await p.click('#tNew');await p.waitForTimeout(3000);
await X("closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';render()");
const K=await X("Object.keys(EV85)");
for(const k of K){await X(`evNew85('${k}')`);await p.waitForTimeout(400);
console.log(L,k,await X("(()=>{const e=$('en85');return [e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth,e.querySelector('div').offsetHeight].join()})()"));
if(k==='otter'||k==='weed')await p.screenshot({path:`ev94_${L}_${k}.png`})}
await p.close()}await b.close()})()
