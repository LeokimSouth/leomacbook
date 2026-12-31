/* setc.js: best sale when at least MINS (6) pieces come from one set, with a pond that suits the set. env SETK = set, MS */
const fs=require('fs');let s=fs.readFileSync('ceil.js','utf8');
s=s.replace("((N,SD,MS,TR)=>{","((N,SD,MS,TR,SK9,MN)=>{").replace("f=ri(3),s=SK[ri(4)]","f=SK9==='low'?0:SK9==='royal'?2:ri(3),s=SK[ri(4)],pr=[1+ri(13),1+ri(13),1+ri(13)],b0=1+ri(6)");
s=s.replace("let r=rnd()<.65?[1+ri(4),5+ri(5),10+ri(4)][f]:1+ri(13),u=rnd()<.45?s:SK[ri(4)]","let r=rnd()<.65?(SK9==='pair'?pr[ri(3)]:SK9==='run'?b0+ri(7):[1+ri(4),5+ri(5),10+ri(4)][f]):1+ri(13),u=rnd()<(SK9==='shape'?.75:.45)?s:SK[ri(4)]");
s=s.replace("G.jok=J.map","if(SK9&&J.filter(k=>SET_OF[k]===SK9).length<MN)return -1;G.jok=J.map");
s=s.replace("SLK.forEach(s=>J[s]=by[s][ri(by[s].length)])","const fr=SLK.slice().sort(()=>rnd()-.5).slice(0,8-MN);SLK.forEach(s=>{const c=SK9&&!fr.includes(s)?by[s].filter(k=>SET_OF[k]===SK9):by[s];J[s]=c[ri(c.length)]})");
s=s.replace("process.env.TR||0})`","process.env.TR||0},'${process.env.SETK||''}',${process.env.MINS||6})`").replace("'N'+N+","SK9+' '+");
s=s.replace('G.coins=15;G.rels=2;','G.coins=40;G.rels=2;G.relDay=4;G.relAll=10;if(SK9==="order"){G.od={L:[]}}').replace('G.od=null;','');
fs.writeFileSync('setc.js',s)
