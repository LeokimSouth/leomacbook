const {chromium}=require('playwright');(async()=>{const l=process.env.L||'ko',b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','${l}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,runs:3}))`);await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(2300);
const X=c=>p.evaluate(c=>__T.x(c),c),W=n=>p.waitForTimeout(n),S=n=>p.screenshot({path:`/tmp/v40/t9${l}_${n}.png`});
await X("$('title').classList.remove('on');newRun40(true);G.coins=40;G.jok=[{k:'jPair'},{k:'gStarR'},{k:'gStackH'},{k:'gPairP'},{k:'gFull'}];G.cons=['cSmall','cLure','cSpice'];TK79.forEach((k,i)=>{G.deck[i*5].m=k});closeModal();render();1");await W(3200);
await X("closeModal();phase='idle';G.pile=null;G.shc=null;ST.shOk=false;useCons(0);1");await W(900);await S('hook');
console.log(await X("JSON.stringify([G.hb,G.shc.map(c=>c.suit[0]+c.r).join(' ')])"));
await X("G.net=TK79.slice(0,8).map(k=>{const d=G.deck.find(d=>d.m===k);const c=dcard(d);c.pf=1;return c});G.sel=[0,1,2,3,4];render();1");await W(400);await S('net');
console.log(await X("JSON.stringify(score40([0,1,2,3,4].map(i=>G.net[i]),true).steps.map(s=>(s.n||s.t)))"));
await X("sell40();1");await W(3800);await S('sell');console.log('coins',await X("G.coins+' deck '+G.deck.length"));
await X("closeModal();phase='idle';G.shop=null;G.shop={j:['gSmear','jFhG','jBank','gMidR'],c:['cHoney','mp_p1'],rr:2,f:0,p:['pM','pLow','pB']};shop40();1");await W(700);await S('shop');await W(2600);
for(const k of ['pM','pB','pH','pPair']){await X(`packOpen('${k}',()=>shop40());1`);await W(500);await S(k)}
await X("closeModal();guide40(null,'d');1");await W(300);await S('duo');await X("guide40(null,'s');1");await W(300);await S('set');
await X("closeModal();phase='idle';deckView(()=>{});1");await W(400);await S('deck');
console.log(l,'errs',errs.join('\n'));await b.close()})()
