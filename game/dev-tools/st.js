/* stars per fish size and rod level: a human-like hand (250 ms reaction, some slips) plays the fight on a fake clock */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.addInitScript(`localStorage.setItem('nyangLang','ko')`);await p.goto('http://localhost:8765/'+(process.env.H||'tt')+'.html');await p.waitForTimeout(2500);
const X=c=>p.evaluate(c=>__T.x(c),c);
await X("$('title').classList.remove('on');closeModal();newRun40(true);1");await p.waitForTimeout(3500);
console.log(await X(`(()=>{let ck=performance.now()+1e5;const on=performance.now.bind(performance),of=[fight72,leap,miss,popText,flash,sparkles,splash];performance.now=()=>ck;let done=null;
leap=()=>{done='land'};miss=()=>{done='miss'};try{popText=()=>{}}catch(e){}try{flash=()=>{}}catch(e){}try{sparkles=()=>{}}catch(e){}try{splash=()=>{}}catch(e){}try{draw72=()=>{}}catch(e){}try{loot74=()=>{}}catch(e){}try{saveMeta=()=>{}}catch(e){}try{say=()=>{}}catch(e){}try{setBob=()=>{}}catch(e){}try{setRod=()=>{}}catch(e){}try{shake=()=>{}}catch(e){}try{tone=()=>{}}catch(e){}for(const k in sfx)sfx[k]=()=>{};
const out=[],N=${process.env.N||80},S=${process.env.SK||.88};
for(const area of [${process.env.A||'0,3'}])for(const lv of [${process.env.V||'0,5,10'}])for(const tier of [0,1,2,3]){G.vy=1;G.area=area;G.round=area?area<3?1:area<5?2:3:0;G.rodLv=lv;const c=[0,0,0,0];let T=0,ms=0;
 for(let i=0;i<N;i++){F.tier=tier;F.str=(1+tier*.3)*1.15**area;F.fish=pickFish();F.tier=tier;F.boss=null;F.harpWin=false;F.prog=20;F.perf=0;F.ten=0;F.pat=['norm','jump','zig','dive','dash','rock','ink','shock'][i%8];F.hookG=i%5<2?2:i%5<4?1:0;if(F.hookG===2)F.prog+=12;F.bx=200;F.by=170;done=null;P72.on=false;start72(ck);P72.on=true;P72.x=Q72.x;P72.y=Q72.y;const H=[],t0=ck;let ek=null,ok=true,ft=null;
  while(!done&&ck-t0<40000){ck+=1000/60;const q=Q72;H.push([q.x,q.y]);const h=H[Math.max(0,H.length-13)];let mx=h[0],my=h[1];const e=q.ev;
   if(e!==ek){ek=e;ok=Math.random()<S}
   if(e&&e.ph==='act'&&!e.ok&&!e.bad&&ok){if(e.k==='zig'&&e.f>.3)mx=e.px-e.dir*60;if(e.k==='dive'&&e.f>.3)my=e.py-52;if(e.k==='shock')mx+=110*(q.x>440?-1:1);if(e.k==='jump'&&e.f>.45&&!e.used){P72.x=q.x;P72.y=q.y;tap72()}if(e.k==='rock'&&H.length%8===0)tap72()}
   if(q.fin&&!q.fin.done){if(ft===null)ft=.77+(Math.random()+Math.random()-1)*.25;if(q.fin.k>ft)tap72()}
   P72.x=mx-(q.pu||0)*9;P72.y=my;fight72(1/60,ck)}
  if(Q72)end72();if(done==='land')c[Math.min(3,(F.hookG===2?1:0)+F.perf)]++;else ms++;T+=ck-t0}
 out.push('area'+area+' rod'+lv+' size'+tier+'  stars 0-3: '+c.map(n=>String(Math.round(n/N*100)).padStart(3)).join(' ')+'%  lost '+Math.round(ms/N*100)+'%  '+(T/N/1000).toFixed(1)+'s')}
return out.join('\\n')})()`));await b.close()})();
