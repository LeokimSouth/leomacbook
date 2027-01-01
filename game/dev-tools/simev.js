const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.stack));
await p.addInitScript(`localStorage.setItem('nyangLang','ko');localStorage.setItem('nyangMeta1',JSON.stringify({runs:5,v30:1,v40:1,tut:{cast:1,bite:1,reel:1,net:1}}))`);
await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(1500);
const f=fs.readFileSync('/tmp/v40/simev.txt','utf8').replace(/\n/g,' ');
if(process.env.KP)await p.evaluate('window.KP='+process.env.KP);if(process.env.DEEP)await p.evaluate('window.DEEP='+process.env.DEEP);if(process.env.LES)await p.evaluate('window.LES=1');if(process.env.XPT)await p.evaluate('window.XPT=1');if(process.env.ENG)await p.evaluate('window.ENG='+process.env.ENG);if(process.env.SM)await p.evaluate('window.SM=1');if(process.env.WKS)await p.evaluate('window.WKS=1');if(process.env.HALF)await p.evaluate('window.HALF=1');if(process.env.FAC)await p.evaluate('window.FAC=1');if(process.env.EVO)await p.evaluate('window.EVO=1');for(const c of JSON.parse(process.env.C)){const r=await p.evaluate(`__T.x(${JSON.stringify(f)})(${c.map(x=>JSON.stringify(x)).join(",")})`);console.log(JSON.stringify(r))}
console.log('errs',errs.slice(0,2));await b.close()})();
