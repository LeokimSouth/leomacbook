const { chromium } = require('playwright');const L=process.env.L||'ko';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`localStorage.setItem('nyangLang','${L}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1}))`);
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,200));
await X("$('title').classList.remove('on');newRun40(true);1");await p.waitForTimeout(2500);
await X("const c=$('cine71');if(c)c.remove();closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';Object.assign(G.hl,{p1:5,k4:4,sf:24,st:2,fl:3});render();TAB78='h';guide40(()=>closeModal(),'h');1");await p.waitForTimeout(700);await p.screenshot({path:`hx0${L}.png`});
await p.hover('.hr78:nth-child(4)');await p.waitForTimeout(300);await p.screenshot({path:`hx1${L}.png`});
await X("closeModal();G.bo=['lv','lv','lv'].map((k,i)=>({k:Object.keys(BOONS).find(q=>!BOONS[q].now)||'x',h:['k4','fh','p1'][i]}));boon74(()=>{});1").then(r=>console.log(r));await p.waitForTimeout(900);await p.screenshot({path:`hx2${L}.png`});
await X("closeModal();packOpen('pH',()=>closeModal());1").then(r=>console.log(r));await p.waitForTimeout(3500);await p.screenshot({path:`hx3${L}.png`});
await b.close()})()
