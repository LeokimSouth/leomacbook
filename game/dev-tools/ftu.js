/* a brand-new save, clicking what a new player would click; one picture per step */
const {chromium}=require('playwright');const L=process.env.L||'ko',N=+process.env.N||16;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`localStorage.setItem('nyangLang','${L}')`);
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(3000);let n=0;const shot=async()=>p.screenshot({path:'/tmp/v40/ft'+L+String(n++).padStart(2,'0')+'.png'});
await p.click('#tNew');for(let i=0;i<N;i++){await p.waitForTimeout(2300);await shot();
const t=await p.evaluate(()=>{const v=[...document.querySelectorAll('button,.fc40,.sc71')].filter(x=>{const r=x.getBoundingClientRect();if(r.width<20||x.disabled)return 0;const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e&&(e===x||x.contains(e))});return v.map(x=>(x.id||x.className)+':'+x.textContent.trim().slice(0,14)).slice(0,9).join(' | ')+' cn='+(document.getElementById('cine71')?1:0)});console.log(i,t);
if(/cn=1/.test(t))await p.mouse.click(640,360);else if(/act:/.test(t))await p.keyboard.press('Space');else if(await p.isVisible('#stOk'))await p.click('#stOk');else if(await p.isVisible('#gOk'))await p.click('#gOk')}
const X=c=>p.evaluate(q=>window.__T.x(q),c);const sh=async(d,f)=>{await X(`(()=>{const c=$('cine71');if(c)c.remove();closeModal();G.day=${d};G.coins=12;G.vq=[];G.tdO=null;G.ch=null;phase='chest';G.shop=null;shop40()})();1`);await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/v40/'+f+L+'.png'})};
await X("closeModal();G.net=G.shc.slice(0,3);G.sel=[0,1];phase='idle';render();1");await p.waitForTimeout(700);await p.screenshot({path:'/tmp/v40/hd'+L+'.png'});for(const d of [0,1,2])await sh(d,'sh'+d);
await b.close()})()
