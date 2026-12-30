/* ov.js = soak6.js + a check of every screen for texts that overlap, are cut, or leave the screen */
const fs=require('fs');let s=fs.readFileSync('soak6.js','utf8');
const det=`const OV={},ov=async tag=>{const r=await p.evaluate(()=>{const out=[],T=[],md=document.getElementById('modal'),open=md&&md.classList.contains('on')||false,root=document.getElementById('game');const Q=root.getBoundingClientRect();
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(!t.textContent.trim())continue;const e=t.parentElement;if(/STYLE|SCRIPT/.test(e.tagName))continue;if(e.checkVisibility&&!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;let o=1,a=e,skip=0,cl=null;while(a&&a!==root){const c=getComputedStyle(a);o*=+c.opacity;if(c.animationName!=='none'&&!/infinite/.test(c.animationIterationCount))skip++;if(!cl&&/hidden|clip|auto|scroll/.test(c.overflow+c.overflowX+c.overflowY))cl=a;a=a.parentElement}if(o<.5)continue;
  const g=document.createRange();g.selectNodeContents(t);for(const r of g.getClientRects()){if(r.width<3||r.height<4)continue;const sh=r.height*.18,b={l:r.left,r:r.right,t:r.top+sh,b:r.bottom-sh};let cut=0,sc=0;if(cl){const c=cl.getBoundingClientRect(),cs=getComputedStyle(cl);sc=/auto|scroll/.test(cs.overflowY+cs.overflowX)&&(cl.scrollHeight>cl.clientHeight+2||cl.scrollWidth>cl.clientWidth+2);if(b.b<=c.top||b.t>=c.bottom||b.r<=c.left||b.l>=c.right)continue;if(!sc&&(b.r>c.right+1.5||b.l<c.left-1.5||b.b>c.bottom+1||b.t<c.top-1))cut=1}
   const x=(b.l+b.r)/2,y=(b.t+b.b)/2,h=document.elementsFromPoint(x,y),i=h.findIndex(q=>q===e||q.contains(e)&&q!==root||e.contains(q));const cov=h.slice(0,i<0?0:i).find(q=>{const c=getComputedStyle(q);return !q.contains(e)&&c.backgroundColor!=='rgba(0, 0, 0, 0)'&&!/, 0?\\.[0-9]+\\)/.test(c.backgroundColor)&&+c.opacity>.6});
   T.push({e,b,cut,cov,inM:md&&md.contains(e),x:t.textContent.trim().slice(0,22),off:b.r>Q.right+1||b.l<Q.left-1||b.b>Q.bottom+1||b.t<Q.top-1})}}
 const vis=T.filter(q=>!q.cov),N=e=>{const c=e.className&&e.className.baseVal===undefined?e.className:'';return e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(c?'.'+c.split(' ')[0]:'')},P=e=>{const a=[];while(e&&e.id!=='game'&&a.length<4){a.push(N(e));e=e.parentElement}return a.join('<')};
 const box=q=>[q.b.l,q.b.t,q.b.r-q.b.l,q.b.b-q.b.t];
 const any=T.some(q=>q.inM);for(const q of vis){if(any&&!q.inM)continue;if(q.cut)out.push(['CUT',P(q.e),q.x,box(q)]);if(q.off)out.push(['OFF',P(q.e),q.x,box(q)])}
 const V=vis.filter(q=>!any||q.inM);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j];const w=Math.min(a.b.r,b.b.r)-Math.max(a.b.l,b.b.l),h=Math.min(a.b.b,b.b.b)-Math.max(a.b.t,b.b.t);if(w>1.5&&h>1.5)out.push(['OVER',P(a.e)+' / '+P(b.e),a.x+' / '+b.x,box(a)])}
 return out}).catch(e=>[['XE',e.message.slice(0,200),'',[]]]);
 const nw=r.filter(q=>{const k=q[0]+q[1].replace(/[0-9]+/g,'#');if(OV[k])return 0;return OV[k]=1});if(nw.length){const f='ov'+ID+'_'+(ov.n=(ov.n||0)+1)+'.png';await p.screenshot({path:'/tmp/v40/'+f});nw.slice(0,8).forEach(q=>console.log(ID,f,tag,'|',q[0],'|',q[1],'|',q[2],'|',q[3].map(v=>Math.round(v)).join()))}};
`;
s=s.replace("let last=''",det+"let last=''");
s=s.replace("await W(900);await shot(s)}","await W(1500);await ov(s.slice(0,40));}else if(Math.random()<.25){await W(500);await ov(s.slice(0,40))}");
s=s.replace("const [c,sl,nn]=","if(Math.random()<.15){await W(500);await ov('HUD')}const [c,sl,nn]=");
fs.writeFileSync('ov.js',s)
