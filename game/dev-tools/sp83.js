/* expert gear through real clicks: two hands in the queue, save, reload, gear swap keeps it */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(`if(!localStorage.getItem('nyangLang')){localStorage.setItem('nyangLang','ko');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1}))}`);
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,300));
await X("$('title').classList.remove('on');newRun40(true);1");await p.waitForTimeout(2500);
await X("const c=$('cine71');if(c)c.remove();closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';const q=s=>({k:JKEYS.find(k=>jSlot(k)===s&&JOK[k].f)});G.jok=[q('shoes'),q('rod')];jSortS();G.spq=['p1','fl'];render();checkDay40();1");
const st="JSON.stringify([G.jok.map(j=>[j.k,j.sp]),G.spq,modalOn()])";await p.waitForTimeout(500);await p.click('[data-sp="0"]');await p.waitForTimeout(1600);console.log('first',await X(st));await p.click('[data-sp="1"]');await p.waitForTimeout(1600);console.log('second',await X(st));
await X("saveRun();1");await p.reload();await p.waitForTimeout(2800);await p.click('#tCont');await p.waitForTimeout(1200);console.log('reload',await X(st));
console.log('swap',await X("(()=>{const o=G.jok[0],s=jSlot(o.k),n=JKEYS.find(k=>jSlot(k)===s&&k!==o.k);G.jok.splice(0,1);G.her63=o;G.jok.push({k:n});jSortS();return "+st+"})()"));
console.log('lost day',await X("(()=>{G.spq=['t3'];G.sells=0;G.score=0;const f=fail40;let h=0;fail40=()=>{h=1};phase='idle';checkDay40();fail40=f;return h+' '+modalOn()})()"));await b.close()})()
