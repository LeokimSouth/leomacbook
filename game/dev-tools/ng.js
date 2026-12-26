/* new game: full reset, vault, swapping back, the choice after dad */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async(l,v)=>{const n=l+v.width,c=await b.newContext({viewport:v}),p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.stack.slice(0,500)));
 await p.goto('http://localhost:8765/tt.html');await p.evaluate(l=>{localStorage.clear();localStorage.setItem('nyangLang',l);localStorage.setItem('nyangMeta1',JSON.stringify({tut:{cast:1},v40:1,od50:1,runs:14,shells:32,maxRank:2,rank:1,ach:{win:1},tree:{r:1},spotWin:{0:1,1:1,2:1,3:1,4:1,5:1},rkW:{0:{0:1,1:1,2:1,3:1,4:1,5:1}},dadR:{0:1,1:1},dadWin:2,tr:{p1:2},dia:[{n:14,sp:5,rk:1,k:'dad',d:1,r:0,dy:0,b:100,h:'p2',f:7,s:32,g:[]}]}))},l);await p.reload();
 const X=c=>p.evaluate(c=>__T.x(c),c),W=t=>p.waitForTimeout(t),S=k=>p.screenshot({path:`/tmp/v40/ng_${k}${n}.png`}),st=()=>X("JSON.stringify([META.runs,META.shells,nPieces(),META.rank,Object.keys(META.up4),META.tr||0,(META.dia||[]).length,Object.keys(META.ach),hasSave(),vault61().length,$('title').classList.contains('on')])");
 const spill=k=>p.evaluate(k=>{const o=[],P=document.getElementById('panel'),R=P.getBoundingClientRect();if(P.scrollHeight>P.clientHeight+2)o.push('SCROLL'+(P.scrollHeight-P.clientHeight));document.querySelectorAll('#panel button,#panel b,#title button,.fin61 .ng').forEach(e=>{if(e.offsetParent&&(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'))o.push('wide:'+e.textContent.slice(0,30))});return k+' '+o.join('|')},k);
 await W(3500);console.log(n,'start',await st());await S('0');console.log(n,await spill('title'));
 await p.click('#tNew');await W(500);await S('1');console.log(n,await spill('win'));
 await p.click('#ngA');await W(1500);await S('2');console.log(n,'after new',await st(),await p.evaluate(()=>document.getElementById('modal').innerText.slice(0,40)));
 await X("$('stSk').click();1");await W(1300);await S('3a');await W(4200);await S('3');console.log(n,'playing',await st(),await X("[G.round,G.day,G.coins,G.area,Object.keys(G.hl).length].join()"));
 await X("closeModal();render();1");await W(300);await p.reload();await W(3500);console.log(n,'reload',await st());await S('4');
 await X("$('tVlt')&&$('tVlt').click();1");await W(400);await S('5');console.log(n,await spill('vault'));await p.click('[data-v61="0"]');await W(1200);console.log(n,'back',await st());await S('6');
 await X("$('tCont').click();1");await W(900);await S('7');console.log(n,'prep',await p.evaluate(()=>document.getElementById('goRun')&&document.getElementById('goRun').textContent));
 await X("closeModal();newRun40(true);G.final=true;G.rem=1;endRun40(true);1");await W(1700);await X("$('end51').click();1");await W(5500);await X("$('e51Home').click();1");await W(4200);await S('8');console.log(n,await spill('fin'));
 await p.click('#fnB');await W(900);console.log(n,'keep',await st(),await p.evaluate(()=>!!document.getElementById('goRun')));
 await X("settings();1");await W(300);await S('9');console.log(n,'settings btn',await p.evaluate(()=>!!document.getElementById('setNg')));await c.close()};
await Promise.all([run('ko',{width:1728,height:972}),run('en',{width:960,height:540})]);await b.close()})()
