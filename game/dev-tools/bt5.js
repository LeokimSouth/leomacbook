/* every bait on real buttons, the shop row and the lesson window */
const { chromium } = require('playwright');const L=process.env.L||'ko';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));
await p.addInitScript(`localStorage.setItem('nyangLang','${L}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9,t84:1}))`);
await p.goto('http://127.0.0.1:8765/tt.html');await p.waitForTimeout(2500);const X=c=>p.evaluate(q=>window.__T.x(q),c).catch(e=>'XE '+e.message.slice(0,300));
await X("$('title').classList.remove('on');newRun40(true);1");await p.waitForTimeout(2500);
await X("const c=$('cine71');if(c)c.remove();closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';1");
const net="G.net.map(c=>(c.wild?'W':c.suit[0]+c.r)+(c.m?'/'+c.m:'')+(c.pf?'*'+c.pf:'')+(c.did&&dget(c.did)&&dget(c.did).n!==c.n?' DIFF':'')).join(' ')";
for(const [k,n] of [['cSmall',3],['cBig',3],['cLong',3],['cHard',3],['cScent',2],['cLure',3],['cGlow',5],['cGold',1],['cTwin',1],['cSpice',2],['cMill',2],['cHoney',2],['cWeed',4],['cAll',0]]){
 await X(`G.cons=['${k}'];G.net=Array.from({length:6},(_,i)=>{const d=G.deck[(i*7+G.net.length)%G.deck.length];return dcard(d)});G.net=G.net.filter(c=>!c.wild);G.sel=[];G.jok=['royal'].flatMap(s=>SLK.slice(0,3).map(q=>({k:JKEYS.find(j=>jSlot(j)===q&&JOK[j].f)})));render();1`);
 if(n){await p.click('#items .is[data-i="0"]');const kept=await X("G.cons.length");for(let i=1;i<=n;i++){await p.click(`#hcards [data-h="${i}"]`);await p.waitForTimeout(40)}
  const a=await X(net),lit=await X("document.querySelector('#items .is').className"),D=await X("G.deck.length"),c0=await X("G.casts");if(k==='cSmall'){await p.hover('#items .is[data-i="0"]');await p.waitForTimeout(400);await p.screenshot({path:`bt5a${L}.png`})}
  await p.click('#items .is[data-i="0"]');await p.waitForTimeout(700);console.log(k,'kept',kept,lit,'\n  ',a,'\n  ',await X(net),'deck',D,await X("G.deck.length"),'casts',c0,await X("G.casts"),'cons',await X("G.cons.length"))}
 else{await p.click('#hcards [data-h="1"]');const t=await X("score40([G.net[1]],true).total");await p.click('#items .is[data-i="0"]');await p.waitForTimeout(400);await p.screenshot({path:`bt5b${L}.png`});console.log(k,t,'->',await X("score40([G.net[1]],true).total"));await X("sell40();1");await p.waitForTimeout(300);console.log('al5 after',await X("G.al5"))}}
await p.waitForTimeout(9000);console.log(await X("closeModal();phase='chest';G.coins=60;G.round=1;G.cons=['cWeed'];G.shop=null;shop40();G.shop.c=G.shop.c.map((k,i)=>['cGold','cTwin','cWeed','cAll'][i]);shop40();1"));await p.waitForTimeout(900);p.setDefaultTimeout(4000);await p.screenshot({path:`bt5c${L}.png`});
console.log('shop c',await X("G.shop.c+''"));await p.click('.tl64.c .b68:not([disabled])');await p.waitForTimeout(900);console.log('bought',await X("G.cons+' '+G.coins"));
await p.click('.tl64.w:nth-child(3) .b68');await p.waitForTimeout(500);await p.click('[data-xh]:nth-child(2)');await p.waitForTimeout(400);await p.screenshot({path:`bt5d${L}.png`});await p.click('[data-sp="1"]');await p.waitForTimeout(1800);await p.screenshot({path:`bt5e${L}.png`});console.log('lesson',await X("JSON.stringify([G.jok,G.coins,G.shop.xh])"));
await b.close()})()
