const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','ko');if(!localStorage.nyangMeta1)localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,runs:3}))`);await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(2300);
const X=c=>p.evaluate(c=>__T.x(c),c),W=n=>p.waitForTimeout(n);
await X("$('title').classList.remove('on');newRun40(true);closeModal();render();1");await W(3200);await X("closeModal();phase='idle';render();1");await W(600);
// every bait: use, land fish via land40 directly
for(const k of ['cSmall','cHard','cMill','cHoney','cGold','cLure','cWeed','cScent','cGlow','cAll','cSpice','cTwin']){
 await X(`G.vq=[];G.bxp=0;G.casts=9;G.net=G.net.slice(0,2);G.cons=['${k}'];G.hb=null;G.lb=null;phase='idle';closeModal();useCons(0);1`);await W(700);
 const w=await X("JSON.stringify((G.shc||[]).map(c=>c.wild?'*':c.suit[0]+c.r).join(' '))");
 await X("G.bxp=-9;closeModal();phase='idle';fillW();1");await W(200);await X("G.hb&&G.hb.n--;F.next=G.shc.splice(0,1)[0];F.perf=1;F.hookG=0;phase='wait';F.biteAt=1e15;F.nibbles=[];1");await W(30);
 await X("clearTimeout(0);land40();1").catch(e=>errs.push(''+e));await W(1900);
 console.log(k,w,await X("JSON.stringify({hb:G.hb,c:(c=>c&&[c.suit[0]+c.r,c.fat,c.pf,c.m,c.wild])(G.net[G.net.length-1]),n:G.net.length,rels:G.rels,coins:G.coins,ph:phase})"));}
// save & reload keeps bait/trait
await X("G.hb={k:'cLure',n:2};G.deck[0].m='hot';phase='idle';closeModal();render();saveRun40();1");await p.reload();await W(2300);await X("$('title').classList.remove('on');loadRun40();1");await W(1200);console.log('reload',await X("JSON.stringify([G.hb,G.deck.filter(d=>d.m).length,phase])"));
// lord day with baits
await X("closeModal();phase='idle';G.day=2;startDay40();render();1");await W(1500);await X("closeModal();phase='idle';G.cons=['cGlow'];useCons(0);1");await W(500);await p.screenshot({path:'t9_lord.png'});
await X("G.net=G.shc.slice(0,5).map(c=>Object.assign({},c,{pf:3}));G.sel=[0,1,2,3,4];render();sell40();1");await W(5200);await p.screenshot({path:'t9_sell.png'});
await X("closeModal();phase='idle';guide40(null,'d');1");await W(300);await p.screenshot({path:'t9_duo.png'});
await X("closeModal();G.hb=null;G.coins=30;G.shop={j:['jFhG','gTiny','gFaceA','jPair'],c:['cGlow','cAll'],rr:2,f:0,p:['pRoy','pSuit','pH']};G.jok=[{k:'gFull'},{k:'gStarR'}];shop40();1");await W(600);await p.screenshot({path:'t9_shop.png'});
console.log('errs',errs.join('\n'));await b.close()})()
