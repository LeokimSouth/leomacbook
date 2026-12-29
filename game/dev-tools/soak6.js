/* plays whole runs through the real screen: random choices, errors, freezes, save and continue */
const {chromium}=require('playwright');const ID=process.env.I||'0',LG=process.env.L||'ko';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:540}});const p=await ctx.newPage();const er=new Set();const T0=Date.now(),MAX=+(process.env.T||500000);
p.on('pageerror',e=>{const s=e.stack.slice(0,260);if(!er.has(s)){er.add(s);console.log(ID,'ERR',s)}});
await p.addInitScript(`(()=>{const S=${+(process.env.S||1)};if(S===1)return;const t=window.setTimeout,i=window.setInterval,n=performance.now.bind(performance),r=window.requestAnimationFrame,d=Date.now;window.setTimeout=(f,ms,...a)=>t(f,(ms||0)/S,...a);window.setInterval=(f,ms,...a)=>i(f,Math.max(4,(ms||0)/S),...a);performance.now=()=>n()*S;const d0=d();Date.now=()=>d0+(d()-d0)*S;window.requestAnimationFrame=f=>r(q=>f(q*S))})()`);
await p.addInitScript(`if(!localStorage.getItem('nyangLang')){localStorage.setItem('nyangLang','${LG}');${process.env.M?`localStorage.setItem('nyangMeta1',JSON.stringify(${process.env.M}))`:''}}`);
const X=c=>p.evaluate(c=>__T.x(c),c).catch(e=>'XERR '+e.message.slice(0,150)),SP=+(process.env.S||1),W=t=>p.waitForTimeout(t/Math.min(SP,3));
await p.goto('http://localhost:8765/tt.html');await W(3500);
let last='',since=Date.now(),seen={},n=0,casts=0,rel=0,log=[],nextRel=8;const shot=async t=>{await p.screenshot({path:`/tmp/v40/sk${ID}_${String(n).padStart(3,'0')}.png`});console.log(ID,'#'+n++,t)};
while(Date.now()-T0<MAX){await W(130);
 const s=await X(`(()=>{const P=$('panel');const ti=$('title').classList.contains('on');if(ti&&!modalOn())return 'title';if($('end51'))return 'E|'+$('end51').className;if($('cine71'))return 'cine';if(modalOn()){const bad=[],R=P.getBoundingClientRect();P.querySelectorAll('*').forEach(e=>{if(!e.offsetWidth||e.closest('.fc')||e.closest('.g78i')||e.children.length||!e.textContent.trim())return;const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+2&&c.overflow==='hidden')bad.push('clip:'+e.textContent.slice(0,20));if(r.right>R.right+1||r.left<R.left-1)bad.push('out:'+e.textContent.slice(0,20))});if(P.scrollHeight>P.clientHeight+3)bad.push('SCROLL'+(P.scrollHeight-P.clientHeight));return 'M|'+((P.querySelector('h2,b')||P).textContent.slice(0,20))+'|'+P.className+'|'+[...new Set(bad)].slice(0,4).join(';')}
  return G?'P|'+phase+'|'+G.round+G.day+(G.final?'F':'')+'|c'+G.casts+' s'+G.sells+' n'+G.net.length+(G.tdO?' td':''):'none'})()`);
 if(s!==last){last=s;since=Date.now()}else if(Date.now()-since>14000){await shot('STUCK '+s+' '+await X("JSON.stringify([phase,G&&G.score,target(),G&&G.vq,G&&G.goOn,document.activeElement.id])"));log.push(s);since=Date.now();await X("phase='idle';if(modalOn())closeModal();render();1")}
 if(s==='title'){await p.evaluate(()=>{const c=document.getElementById('tCont'),n=document.getElementById('tNew');(c&&c.offsetWidth&&!c.disabled?c:n).click()});await W(700);continue}
 if(s.startsWith('E|')){if(!seen[s]){seen[s]=1;await W(2600);await shot(s)}await p.evaluate(()=>{const e=document.getElementById('end51');if(e)(e.querySelector('button')||e).click()});await W(200);continue}
 if(s==='cine'){await p.mouse.click(480,300);continue}
 if(s[0]==='M'){const k=s.replace(/[0-9]/g,'').replace(/\|(clip|out).*/,'');if(!seen[k]){seen[k]=1;await W(900);await shot(s)}
   await p.evaluate(()=>{const P=document.getElementById('modal');const td=[...P.querySelectorAll('[data-td]')];if(td.length)return td[Math.random()*td.length|0].click();
     const L=[...P.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.disabled&&!/title|quit|tLang|reset|giveup|처음 화면|포기|Give up|English|한국어/i.test(b.id+b.textContent));
     const pc=[...P.querySelectorAll('[data-pc],[data-dk],[data-dp]')].filter(b=>b.offsetWidth);if(pc.length&&Math.random()<.5)return pc[Math.random()*pc.length|0].click();
     const g=L.filter(b=>b.classList.contains('go')||/nxt|dwOk/.test(b.id));if(g.length&&Math.random()<.4)return g[Math.random()*g.length|0].click();if(L.length)L[Math.random()*L.length|0].click();else P.querySelector('#panel').click()});await W(120);continue}
 if(s==='none')continue;
 const ph=s.split('|')[1];if(process.env.JUMP&&!W.j&&ph==='idle'){W.j=1;await X(process.env.JUMP+';1');continue}
 if(ph==='bite'){if(Math.random()<.93)await X("hook();1");continue}if(ph==='reel'){await W(250);await X(Math.random()<.93?"F.perf=Math.random()*4|0;F.prog=101;1":"F.ten=101;1");continue}
 if(ph!=='idle'||/ td/.test(s))continue;
 const [c,sl,nn]=await X("[G.casts,G.sells,G.net.length]");
 if(casts>nextRel){nextRel=casts+10+Math.random()*10|0;const q="JSON.stringify([G.round,G.day,G.casts,G.sells,G.coins,G.score,target(),G.net.map(c=>[c.n,c.r,c.fat||0,c.m||'']),(G.shc||[]).map(c=>[c.n||0,c.r,c.ev||'',c.evn||0,c.wp||'',c.up85||0]),G.hb,G.cons,G.jok.map(j=>j.k),G.pr84,G.td,G.mk])";await W(700);const ph2=await X("phase+modalOn()");if(ph2==='idlefalse'){await X("saveRun();1");const a=await X(q);await p.reload();await W(2800);await p.evaluate(()=>document.getElementById('tCont').click());await W(1200);const z=await X(q);rel++;if(a!==z)console.log(ID,'SAVE DIFF\n  '+a+'\n  '+z);continue}}
 if(Math.random()<.12&&await X("G.cons.length")){await X("const i0=Math.random()*G.cons.length|0;useCons(i0);1");continue}
 if(c>0&&nn<8&&!(nn>=(process.env.Q?2:5)&&Math.random()<.5&&sl>0)){await X("(()=>{const L=[...document.querySelectorAll('#shl40 [data-s]')];if(L.length)L[Math.random()*L.length|0].click()})();1");casts++;await W(150);continue}
 if(nn&&sl>0){if(process.env.Q||(sl===1||c===0)&&Math.random()<.97)await X("G.score=Math.max(G.score,target()-1);1");await X("(()=>{const h=$('hpre');if(h)h.click();if(!G.sel.length)G.sel=[0];render()})();1");await W(150);await X("sell40();1");await W(400);continue}
 if(nn&&await X("G.rels>0")){await X("G.sel=[0];render();const rb=[...document.querySelectorAll('#hbtn40 button')].find(b=>/놓|Rel/.test(b.textContent));rb&&rb.click();1");continue}
 await X("if(Math.random()<.97)G.score=Math.max(G.score,target());checkDay40();1");await W(400)}
console.log(ID,'END deep',await X('JSON.stringify([G&&G.deep,G&&G.deepW,META.deepB,G&&G.rt,G&&G.kp,META.dadWin])'),'casts',casts,'reloads',rel,await X("JSON.stringify([G&&G.round,G&&G.day,META.runs,META.spotWin])"),'errs',er.size,'stuck',log.length);await b.close()})()
