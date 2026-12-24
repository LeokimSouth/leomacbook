const {chromium}=require('playwright');(async()=>{const l=process.env.L||'ko',b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','${l}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,runs:3}))`);await p.goto('http://localhost:8765/tt.html');await p.waitForTimeout(2300);
const X=c=>p.evaluate(c=>__T.x(c),c),W=n=>p.waitForTimeout(n),S=n=>p.screenshot({path:`/tmp/v40/pl${l}_${n}.png`});
await X("$('title').classList.remove('on');newRun40(true);G.jok=[{k:'jPair'},{k:'gStarR'}];TK79.forEach((k,i)=>{G.deck[i*5].m=k});closeModal();render();1");await W(3200);
await X("closeModal();phase='chest';deckView(()=>{});1");await W(400);await S('deck');
await X("closeModal();phase='chest';deckPick(2,'x',()=>{},()=>{});1");await W(400);await S('pick');
await X("closeModal();G.net=[];G.tdO=['small','star','trade'];phase='idle';G.t80=0;1");await W(900);await S('tide');await X("META.dkv='num';closeModal();phase='chest';deckView(()=>{});1");await W(300);await S('num');await X("META.dkv='suit';closeModal();G.tdO=null;G.td='fog';G.net=[];phase='idle';render();1");await W(500);await S('fog');
await X("closeModal();phase='idle';render();1");await p.mouse.click(930,34);await W(500);await S('set');
await X("closeModal();phase='idle';G.score=9999;G.dl={n:9,s:3,b:4210,h:'fh'};dayWin40();1");await W(4600);await S('win');
await X("closeModal();document.querySelectorAll('#cine71').forEach(e=>e.remove());phase='idle';G.td=null;jokList();1");await W(500);await S('jok');
await X("closeModal();phase='chest';jokView(0,()=>{});1");await W(400);await S('jv');
console.log('errs',errs.join('\n'));await b.close()})()
