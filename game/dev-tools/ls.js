/* brand-new save, first loss: every screen from the lost day to the second departure */
const { chromium } = require('playwright');const L=process.env.L||'ko',J=process.env.JUMP||"G.day=2;G.round=0;G.casts=1;G.sells=1;";
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+(process.env.VW||1280),height:+(process.env.VH||720)}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`if(!localStorage.getItem('zz')){localStorage.setItem('nyangLang','${L}');localStorage.setItem('zz',1)}`);await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,120));let n=0;
const cl=()=>p.evaluate(()=>{const v=x=>{const r=x.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return x.offsetWidth&&!x.disabled&&t&&(x.contains(t))};const a=[...document.querySelectorAll('#game button,#game [data-go]')].filter(v);const g=a.filter(x=>x.classList.contains('go'));return JSON.stringify([a.map(x=>(x.id||'')+':'+x.textContent.trim().slice(0,16)).slice(0,22),g[0]&&g[0].id])});
await p.click('#tNew');await p.waitForTimeout(2500);await X("closeModal()");await p.waitForTimeout(800);
console.log(await X("phase+'/'+modalOn()"));
if(process.env.PRE)await X(process.env.PRE);
await X(J+"render()");await p.waitForTimeout(500);await X("G.casts=0;G.sells=0;G.net=[];render();checkDay40()");
for(let i=0;i<(+process.env.N||16);i++){await p.waitForTimeout(+process.env.W||2600);await p.screenshot({path:`/tmp/v40/ls${L}${String(i).padStart(2,'0')}.png`});
const s=await cl();console.log(i,await X("phase+'/'+(META.shells||0)+'/runs'+META.runs+'/r'+(G&&G.round)+'d'+(G&&G.day)"),s);
const steps=(process.env.STEPS||'').split(',');const want=steps[i];
if(want&&want!=='-')await p.click(want).catch(e=>console.log('NO',want));else{const id=JSON.parse(s)[1];if(id)await p.click('#'+id,{timeout:1500}).catch(()=>0);else await p.mouse.click(640,360)}}
await b.close()})()
