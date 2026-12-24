const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','${process.env.L||'ko'}')`);await p.goto('http://localhost:8765/tt.html');const X=c=>p.evaluate(c=>__T.x(c),c),W=t=>p.waitForTimeout(t);await W(2300);
await X("$('title').classList.remove('on');newRun40(true);closeModal();render();1");await W(800);console.log('first run tdO',await X("JSON.stringify(G.tdO)"));
await X("G.net=[1,1,1,12,12].map((r,i)=>dcard({id:'q'+i,n:C52[SK[i%4]][r-1],fat:0}));G.sel=[0,1,2,3,4];1");
for(const k of ['','small','big','storm'])console.log(k,await X(`(()=>{G.td='${k}';const s=score40(G.net);return JSON.stringify([s.chips,s.mult,s.total])})()`));
await X("G.net=[];G.td=null;1");
for(let d=0;d<2;d++){await X("closeModal();document.querySelectorAll('#cine71').forEach(e=>e.remove());phase='idle';nextDay40();1");for(let i=0;i<20;i++){await W(500);const s=await X("JSON.stringify([G.day,phase,modalOn(),modalOn()?$('panel').className:'',$('panel').textContent.slice(0,24)])");if(i%2)console.log(d,i,s);if(/p80t/.test(s)){await W(500);await p.screenshot({path:'/tmp/v40/nd'+d+'.png'});break}if(i>7)await X("const b=$('panel').querySelector('button.go');b?b.click():$('panel').click();1")}
 await X("const b=document.querySelector('[data-td]');b&&b.click();1");await W(3000);await p.screenshot({path:'/tmp/v40/ne'+d+'.png'})}
console.log('ERR',er.slice(0,3).join('\n'));await b.close()})()
