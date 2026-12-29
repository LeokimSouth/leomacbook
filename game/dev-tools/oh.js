/* fish that can be several hands: the order decides, then the score; the sale agrees with the preview */
const {chromium}=require('playwright');(async()=>{const L=process.env.L||'ko',b=await chromium.launch(),p=await b.newPage({viewport:{width:1728,height:972}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));await p.addInitScript(`localStorage.setItem('nyangLang','${L}');localStorage.setItem('nyangMeta1',JSON.stringify({tut:9,v40:1,runs:13,od50:1,fd62:1,f72:9}))`);await p.goto('http://localhost:8765/tt.html');const X=c=>p.evaluate(c=>__T.x(c),c),W=t=>p.waitForTimeout(t);await W(2000);await X("$('title').classList.remove('on');newRun40(true);1");await W(3500);
await X("(()=>{const c=$('cine71');if(c)c.remove();closeModal();G.vq=[];G.tdO=null;G.ch={k:'dbl',d:2,c:0,s:0};phase='idle';window.MKF=(r,s,w)=>{const d=dcard({id:'x'+Math.random(),n:C52[s][r-1],fat:0});if(w){d.wild=1}d.pf=2;return d};})();1");
const T=(n,jok,od,net,want)=>X(`(()=>{G.jok=${JSON.stringify(jok)}.map(k=>({k}));G.od=${JSON.stringify(od)};G.net=${JSON.stringify(net)}.map(a=>MKF(...a));G.sel=G.net.map((_,i)=>i);const t0=performance.now(),k=evalHand(G.net),R=score40(G.net,true);return '${n}: '+k+' '+(k==='${want}'?'ok':'WRONG want ${want}')+' order '+(R.od?'missed':'met')+' x'+R.mult+' '+Math.round(performance.now()-t0)+'ms'})()`).then(r=>console.log(L,r));
const O=h=>({L:[{t:'h',h}]}),five=[[1,'small',1],[1,'small',1],[8,'small'],[9,'small'],[8,'big']];
await T('boots, order family',['gSmear'],O('fl'),five,'fl');
await T('no boots, order family',[],O('fl'),five,'k4');
await T('boots, order four',['gSmear'],O('k4'),five,'k4');
await T('boots, no order',['gSmear'],null,five,'k4');
await T('family line, no order',['gSmear','oFam'],null,five,'fl');
await T('gold as two pair',[],O('p2'),[[1,'small',1],[8,'small'],[8,'big'],[9,'small']],'p2');
await T('gold, no order',[],null,[[1,'small',1],[8,'small'],[8,'big'],[9,'small']],'t3');
await T('plain pair',[],O('fl'),[[8,'small'],[8,'big']],'p1');
await T('straight family, order run',[],O('st'),[[3,'small'],[4,'small'],[5,'small'],[6,'small'],[7,'small']],'st');
await T('boots, order family',['gSmear'],O('fl'),five,'fl');
await X("render();1");await W(400);await p.screenshot({path:`/tmp/v40/oh1${L}.png`});
console.log(L,'sale',await X("(()=>{const a=score40(G.net,true).total;window.A0=a;sell40();return a})()"));await W(6000);await p.screenshot({path:`/tmp/v40/oh2${L}.png`});console.log(L,'score',await X("G.score+' vs '+A0"));await b.close()})()
