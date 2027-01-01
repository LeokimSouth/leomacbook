/* goals by difficulty: new trip, reload, old save, home tooltip, big numbers on the board */
const { chromium } = require('playwright');const L=process.env.L||'ko';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`if(!localStorage.getItem('zz')){localStorage.setItem('zz',1);localStorage.setItem('nyangLang','${L}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1,maxRank:4,rank:2,eng:{xMix:1}}))}`);
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,200));
await X("$('title').classList.remove('on');newRun40();1");await p.waitForTimeout(4000);
const T="(()=>{const s=[G.round,G.day,G.final],o=[];for(let r=0;r<3;r++)for(let d=0;d<3;d++){G.round=r;G.day=d;o.push(target())}G.round=3;G.final=true;o.push(target());[G.round,G.day,G.final]=s;return o.join()})()";
console.log('new',await X(T));await X("G.tdO=null;G.vq=[];saveRun()");await p.reload();await p.waitForTimeout(2500);const c=await p.$('#tCont');if(c)await c.click();await p.waitForTimeout(1500);console.log('reload',await X("G.h98"),await X(T));
await X("G.h98=1");console.log('old save',await X(T));await X("G.h98=2;closeModal();META.rank=4;G.round=3;G.final=true;G.score=987654321;const c=$('cine71');if(c)c.remove();render()");await p.waitForTimeout(6000);await p.screenshot({path:`rk98a${L}.png`});
await X("G.final=false;G.round=0;META.rank=3;TAB75='map';prep40()");await p.waitForTimeout(600);await p.hover('.rk72').catch(()=>console.log('no rk72'));await p.waitForTimeout(300);await p.screenshot({path:`rk98b${L}.png`});await b.close()})()
