/* V732: the fight is played with the hand - chase the fish with the net ring, answer its moves with taps and swipes */
let Q72=null;const P72={x:320,y:270,on:false,touch:false,keys:{}};
const A72={x0:296,x1:602,y0:226,y1:330};
{const mv=e=>{const p=evScreen(e);if(!p)return;P72.touch=e.pointerType==='touch';P72.x=p.x;P72.y=p.y-(P72.touch?24:0);P72.on=true};
window.addEventListener('pointermove',mv,true);window.addEventListener('pointerdown',e=>{mv(e);if(phase==='reel'&&Q72&&!modalOn())tap72()},true);
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
document.addEventListener('keydown',e=>{if(phase!=='reel'||!Q72||modalOn())return;if(KM[e.code]){P72.keys[KM[e.code]]=1;e.preventDefault()}else if(e.code==='Space'&&!e.repeat)tap72()});
document.addEventListener('keyup',e=>{if(KM[e.code])P72.keys[KM[e.code]]=0})}
/* each move: warning time, length, what the player has to do */
const MV72={
  jump:{warn:380,len:980,l:T('탭!'),c:'#ffe14d'},
  zig:{warn:330,len:1000,l:T('반대로 휙!'),c:'#8fe3ff'},
  dive:{warn:330,len:1050,l:T('위로 휙!'),c:'#8fe3ff'},
  dash:{warn:300,len:1500,l:T('따라가!'),c:'#ffffff'},
  rock:{warn:300,len:1900,l:T('마구 두드려!'),c:'#ffb45c'},
  shock:{warn:560,len:620,l:T('떨어져!'),c:'#fff27a'},
  ink:{warn:260,len:1700,l:T('놓치지 마!'),c:'#d9c2ff'}
};
function start72(now){
  const p=w2s(F.bx,F.by),t=F.tier;p.x=Math.max(A72.x0+10,Math.min(A72.x1-10,p.x));
  Q72={x:p.x,y:p.y,vx:0,vy:0,rx:P72.on?P72.x:p.x,ry:P72.on?P72.y:p.y,ten:0,ev:null,nextEv:now+900+Math.random()*500,wpT:0,wx:p.x,wy:p.y,n:0,stop:0,in:0,fin:null,
    R:Math.max(25,31-1.6*t+Math.min(6,U4('rpow')*.8))+(P72.touch?6:0),lab:'',burst:[]};
  P72.keys={};F.hold=false;
  const i=sprIdx(F.fish[0]),im=i!=null?ST.add.image(0,0,SHT(i).k,SHT(i).i):ST.add.image(0,0,'fishS',0);
  im.setDepth(8).setScale(.42+.05*t);Q72.im=im;Q72.g=ST.add.graphics().setDepth(8.5);Q72.gb=ST.add.graphics().setDepth(7.5);
  shadowShow(false);$('game').classList.add('fight');
  if(!$('lab72'))$('stage').insertAdjacentHTML('beforeend','<div id="lab72"></div>');
  META.f72=(META.f72||0)+1;saveMeta&&saveMeta();
  if(META.f72<=3)say(T('고리를 움직여 물고기를 따라가요!'));
}
function end72(){if(!Q72)return;Q72.im.destroy();Q72.g.destroy();Q72.gb.destroy();Q72=null;$('game').classList.remove('fight');const l=$('lab72');if(l)l.className=''}
const pop72=(x,y,t,c)=>{const p=s2w(Math.max(300,Math.min(590,x)),Math.max(80,y));popText(p.x,p.y,t,c)};
const spl72=(x,y,t)=>{const p=s2w(x,y);splash(p.x,p.y,t);sfx.splash(t||0)};
function pick72(){
  const sig={norm:'zig',jump:'jump',zig:'zig',rock:'rock',ink:'ink',shock:'shock',dive:'dive',dash:'dash'}[F.pat]||'zig';
  const all=['jump','zig','dash','dive'];let k=Q72.n%2===0?(F.pat==='norm'?all[Math.random()*3|0]:sig):all[Math.random()*4|0];
  if(k===Q72.lk&&k!==sig)k=all[(all.indexOf(k)+1)%4];return Q72.lk=k;
}
function win72(){const q=Q72,e=q.ev;if(e)e.ok=true;F.perf++;F.prog+=16;q.ten=Math.max(0,q.ten-35);q.stop=.11;q.burst.push({x:q.x,y:q.y,t:0,c:0xffe14d});
  pop72(q.x,q.y-40,'★'.repeat(Math.min(3,(F.hookG===2?1:0)+F.perf)),F.rv?'#ff8a5c':'#ffe14d');const p=s2w(q.x,q.y);sparkles(p.x,p.y,'#fff6c8',12);shake();sfx.star(Math.min(4,F.perf));sfx.mul(F.perf)}
function lose72(t){const q=Q72;if(q.ev)q.ev.bad=true;q.ten+=16+3*F.tier;F.prog=Math.max(5,F.prog-6);q.burst.push({x:q.x,y:q.y,t:0,c:0xff5a4a});pop72(q.x,q.y-34,t||T('아차!'),'#ff9a8a');sfx.bad()}
function tap72(){
  const q=Q72;if(!q)return;const near=Math.hypot(P72.x-q.x,P72.y-q.y)<78||P72.keyTap;
  q.taps=(q.taps||0)+1;q.burst.push({x:q.rx,y:q.ry,t:0,c:0xffffff,s:1});sfx.chip&&sfx.chip(1);
  if(q.fin){const f=q.fin;if(f.done)return;f.done=1;const k=f.k;f.ok=k>.6&&k<.93;if(f.ok){F.perf++;q.stop=.16;q.burst.push({x:q.x,y:q.y,t:0,c:0xffe14d},{x:q.x,y:q.y,t:-.12,c:0xffffff});
      pop72(q.x,q.y-44,T('한 방에!')+' '+'★'.repeat(Math.min(3,(F.hookG===2?1:0)+F.perf)),'#ffe14d');shake();flash('#fff6c8');sfx.xm()}else pop72(q.x,q.y-40,k<=.6?T('빨랐다!'):T('늦었다!'),'#cfe6ff');f.end=performance.now()+(f.ok?260:120);return}
  const e=q.ev;if(!e||e.ph!=='act'||e.ok||e.bad)return;
  if(e.k==='jump'){if(!e.used){e.used=1;(P72.on?Math.hypot(P72.x-q.x,P72.y-q.y)<78:true)?win72():lose72(T('빗나갔다!'))}}
  else if(e.k==='rock'){e.n=(e.n||0)+1;shake();const p=s2w(q.x,q.y);sparkles(p.x,p.y,'#c9b08a',5);tone(150+40*e.n,.08,'square',.06);if(e.n>=4){win72();e.t0=-1e9}}
}
function startMv72(now){
  const q=Q72,e=q.ev,cx=(A72.x0+A72.x1)/2;e.ph='act';e.t0=now;e.in=0;e.tot=0;e.px=P72.x;e.py=P72.y;
  if(e.k==='jump'){e.x0=q.x;e.y0=q.y;e.x1=e.lx;e.y1=e.ly;spl72(q.x,q.y,1);sfx.whoosh()}
  if(e.k==='zig'){sfx.whoosh();tone(300,.12,'sawtooth',.04)}
  if(e.k==='dive'){spl72(q.x,q.y,0);tone(200,.3,'sine',.08,-120)}
  if(e.k==='rock'){tone(140,.2,'square',.05);q.vx=q.vy=0}
  if(e.k==='shock'){q.burst.push({x:q.x,y:q.y,t:0,c:0xfff27a});tone(1400,.15,'sawtooth',.05,-900)}
  if(e.k==='ink')tone(120,.3,'sine',.08,-40);
}
function fight72(dt0,now){
  if(modalOn())return;const q=Q72;let dt=dt0;if(q.stop>0){q.stop-=dt0;dt=dt0*.08;if(q.ev)q.ev.t0+=dt0*920;if(q.fin)q.fin.t0+=dt0*920}
  const t=F.tier,r=rodPow()*(1+.05*U4('rpow'))/F.str,L=LINE[G.gear.line],spd=(74+15*t)*(1+.05*((G.area||0)+(G.round||0)));
  /* the hand */
  const K=P72.keys;if(K.l||K.r||K.u||K.d){P72.on=true;P72.x=Math.max(A72.x0,Math.min(A72.x1,P72.x+((K.r?1:0)-(K.l?1:0))*330*dt0));P72.y=Math.max(A72.y0-40,Math.min(A72.y1,P72.y+((K.d?1:0)-(K.u?1:0))*330*dt0))}
  const e=q.ev,act=e&&e.ph==='act';
  if(P72.on){const dx=P72.x-q.rx,dy=P72.y-q.ry,d=Math.hypot(dx,dy)||1,s=Math.min(d*(1-Math.exp(-15*dt0)),700*dt0);q.rx+=dx/d*s;q.ry+=dy/d*s}
  const inside=Math.hypot(q.rx-q.x,q.ry-q.y)<q.R+3;
  /* landing blow */
  if(q.fin){const f=q.fin;f.k=Math.min(1.1,(now-f.t0)/900);q.x+=(q.fx-q.x)*Math.min(1,dt*6);q.y+=(q.fy-q.y)*Math.min(1,dt*6)+Math.sin(now/40)*.5;
    if(!f.done&&f.k>=1.08){f.done=1;f.end=now}
    draw72(now,dt,inside);if(f.done&&now>=f.end){const p=s2w(q.x,q.y);F.lx=p.x;F.ly=p.y;end72();return leap(land)}return}
  /* its moves */
  if(!e&&now>q.nextEv&&F.prog<92){const k=pick72(),m=MV72[k],ev=q.ev={k,ph:'warn',t0:now,m};q.n++;
    ev.dir=q.x>(A72.x0+A72.x1)/2?-1:1;ev.lx=Math.max(A72.x0+16,Math.min(A72.x1-16,q.x+ev.dir*(80+Math.random()*70)));ev.ly=A72.y0+26+Math.random()*70;tone(880,.06,'square',.05)}
  if(e&&e.ph==='warn'&&now-e.t0>e.m.warn)startMv72(now);
  let free=!(e&&e.ph==='act');
  if(act){const f=Math.min(1,(now-e.t0)/e.m.len);e.f=f;e.tot+=dt;if(inside)e.in+=dt;
    if(e.k==='jump'){q.x=e.x0+(e.x1-e.x0)*f;q.y=e.y0+(e.y1-e.y0)*f;q.air=Math.sin(Math.PI*f)*58;q.y-=q.air;if(f>=1&&!e.end){spl72(e.x1,e.y1,1);q.y=e.y1;q.air=0;if(!e.ok&&!e.bad)lose72(T('놓쳤다!'))}}
    else if(e.k==='zig'||e.k==='dive'){const run=e.ok?-.25:(e.k==='dive'?.4:1),dx=P72.x-e.px,dy=P72.y-e.py;if(e.k==='zig'){q.x+=e.dir*spd*1.9*run*dt;q.y+=Math.sin(f*9)*30*dt;if(!e.ok&&-dx*e.dir>44)win72()}else{q.y+=spd*1.2*run*dt;if(!e.ok&&-dy>38)win72()}
      if(!e.ok&&f<1)q.ten+=14*dt;if(f>=1&&!e.ok&&!e.bad)lose72(T('끌려갔다!'))}
    else if(e.k==='dash'){const s=Math.floor(f*3);if(s!==e.s&&s<3){e.s=s;const a=Math.random()*6.28;let tx=q.x+Math.cos(a)*78,ty=q.y+Math.sin(a)*44;if(tx<A72.x0+20||tx>A72.x1-20)tx=q.x-Math.cos(a)*78;if(ty<A72.y0+10||ty>A72.y1-10)ty=q.y-Math.sin(a)*44;e.tx=tx;e.ty=ty;tone(260+60*s,.08,'sawtooth',.045)}
      q.x+=(e.tx-q.x)*Math.min(1,dt*7);q.y+=(e.ty-q.y)*Math.min(1,dt*7);if(f>=1&&!e.ok)e.in/e.tot>.5?win72():lose72()}
    else if(e.k==='rock'){q.x+=Math.sin(now/30)*.4;if(f>=1&&!e.ok&&!e.bad)lose72(T('안 나와!'))}
    else if(e.k==='shock'){if(f>.2&&inside&&!e.bad&&!e.ok){lose72(T('찌릿!'));shake()}if(f>=1&&!e.bad&&!e.ok)win72()}
    else if(e.k==='ink'){free=true;if(f>=1&&!e.ok)e.in/e.tot>.5?win72():lose72()}
    if(now-e.t0>=e.m.len){q.ev=null;q.air=0;q.nextEv=now+700+Math.random()*700;q.wpT=0}
  }
  if(free){q.wpT-=dt;if(q.wpT<=0||Math.hypot(q.wx-q.x,q.wy-q.y)<8){q.wpT=.6+Math.random()*.7;const a=Math.random()*6.28,d=55+Math.random()*75;q.wx=q.x+Math.cos(a)*d;q.wy=q.y+Math.sin(a)*d*.55;
      if(q.wx<A72.x0+14||q.wx>A72.x1-14)q.wx=q.x-Math.cos(a)*d;if(q.wy<A72.y0+8||q.wy>A72.y1-6)q.wy=q.y-Math.sin(a)*d*.55}
    const dx=q.wx-q.x,dy=q.wy-q.y,d=Math.hypot(dx,dy)||1,k=1-Math.exp(-5*dt),sp=spd*(inside?1:.8);q.vx+=(dx/d*sp-q.vx)*k;q.vy+=(dy/d*sp-q.vy)*k;q.x+=q.vx*dt;q.y+=q.vy*dt}
  if(!q.air){q.x=Math.max(A72.x0,Math.min(A72.x1,q.x));q.y=Math.max(A72.y0,Math.min(A72.y1,q.y))}
  /* line */
  const calm=act&&(e.k==='jump'||e.k==='rock'||e.k==='shock'||e.k==='zig'||e.k==='dive');
  if(!calm){if(inside){F.prog+=29*Math.max(.85,Math.min(1.9,r))/(1+.2*t)*dt;q.ten=Math.max(0,q.ten-46*dt)}else{q.ten+=(22+4*t)*(1-.12*PK('band'))/L*dt;F.prog=Math.max(3,F.prog-3*dt)}}
  q.in=inside;F.ten=Math.min(100,q.ten);F.hold=inside||q.ten>72;
  if(q.ten>=100){const p=s2w(q.x,q.y);F.lx=p.x;F.ly=p.y;end72();return miss(T('줄이 끊어졌어요! 물고기가 도망갔어요.'))}
  if(F.prog>=100){F.prog=100;const st=(F.hookG===2?1:0)+F.perf;
    if((t>=2||st===2)&&st<3){q.ev=null;q.air=0;q.fin={t0:now,k:0};q.fx=q.x;q.fy=q.y;sfx.whoosh();spl72(q.x,q.y,1)}
    else{const p=s2w(q.x,q.y);F.lx=p.x;F.ly=p.y;end72();return leap(land)}}
  draw72(now,dt,inside);
}
function draw72(now,dt,inside){
  const q=Q72;if(!q)return;const g=q.g,b=q.gb,e=q.ev,act=e&&e.ph==='act',p=s2w(q.x,q.y),im=q.im,z=1/ZM,air=q.air>4;g.clear();b.clear();
  const vx=act&&e.k==='jump'?e.x1-e.x0:act&&e.k==='zig'?e.dir*(e.ok?-1:1):q.vx;im.setPosition(p.x,p.y).setFlipX(vx>0);
  const hide=act&&e.k==='rock'||act&&e.k==='ink';
  if(air||q.fin)im.clearTint().setAlpha(1).setAngle(air?(vx>0?1:-1)*(e.f-.5)*90:Math.sin(now/45)*9);else im.setTint(inside?0x9fd6e6:0x4f8ea6).setAlpha(hide?.12:inside?.95:.72).setAngle(Math.sin(now/90)*5);
  /* wake */
  if(!air&&Math.random()<dt*(hide?9:5)){q.tr=q.tr||[];q.tr.push({x:q.x+(Math.random()*10-5),y:q.y,t:0})}
  (q.tr||[]).forEach(o=>{o.t+=dt;o.y-=dt*14;b.lineStyle(1,0xe8fbff,.7*(1-o.t/.7));b.strokeCircle(s2w(o.x,o.y).x,s2w(o.x,o.y).y,(1.5+o.t*4)*z)});q.tr=(q.tr||[]).filter(o=>o.t<.7);
  if(act&&e.k==='jump'){const l=s2w(e.x1,e.y1);b.lineStyle(1.5,0xffffff,.6);b.strokeEllipse(l.x,l.y,26*z,11*z)}
  if(act&&e.k==='rock'){const X=p.x,Y=p.y;[[-13,5,13,9],[10,6,14,9],[-2,-3,17,13]].forEach(([a,c,w,h],i)=>{g.fillStyle(0x3b3f4a,1);g.fillEllipse(X+a,Y+c,w*2+3,h*2+3);g.fillStyle([0x6f7684,0x646b78,0x8a92a0][i],1);g.fillEllipse(X+a,Y+c-1,w*2,h*2-2);g.fillStyle(0xb4bcc8,.7);g.fillEllipse(X+a-3,Y+c-h*.55,w*.8,h*.5)});
    for(let i=0;i<(e.n||0);i++){g.lineStyle(1.5,0x2a2d36,1);g.lineBetween(X-10+i*8,Y-12+i*2,X-6+i*7,Y+6)}}
  if(act&&e.k==='ink'){for(let i=0;i<9;i++){const a=i*2.4+now/900,d=(10+i*4)*Math.min(1,e.f*5);b.fillStyle(0x170f2b,.62*(1-Math.max(0,e.f-.8)*5));b.fillCircle(p.x+Math.cos(a)*d*1.3,p.y+Math.sin(a)*d*.7,(13+i%3*4)*z)}}
  if(e&&e.k==='shock'){const on=act;for(let i=0;i<(on?7:3);i++){const a=Math.random()*6.28,R=(on?q.R+12:14)*z;let x=p.x,y=p.y;g.lineStyle(on?2:1,on?0xfff27a:0xffffff,.95);for(let j=1;j<=3;j++){const nx=p.x+Math.cos(a+(Math.random()-.5)*.7)*R*j/3,ny=p.y+Math.sin(a+(Math.random()-.5)*.7)*R*j/3;g.lineBetween(x,y,nx,ny);x=nx;y=ny}}}
  /* the ring: wooden hoop, gold arc = landed so far, red fill = line strain */
  const k=q.ten/100,sh=k>.6?(Math.random()-.5)*4*k:0,c=s2w(q.rx+sh,q.ry+sh),R=q.R*z;
  if(k>.02){g.fillStyle(0xff3b2a,.38*k+(k>.7?.12*Math.sin(now/45):0));g.fillCircle(c.x,c.y,R)}
  g.lineStyle(5,0x2a140a,1);g.strokeCircle(c.x,c.y,R);g.lineStyle(3,inside?0xffe9b8:0xb9793f,1);g.strokeCircle(c.x,c.y,R);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;g.fillStyle(0x6b3a1c,1);g.fillCircle(c.x+Math.cos(a)*R,c.y+Math.sin(a)*R,2.6)}
  const R2=R+5.5,a0=-Math.PI/2;g.lineStyle(4.5,0x10212b,.75);g.strokeCircle(c.x,c.y,R2);
  if(F.prog>1){g.lineStyle(3,F.prog>85?0xfff27a:0xffc93c,1);g.beginPath();g.arc(c.x,c.y,R2,a0,a0+Math.PI*2*Math.min(.9999,F.prog/100));g.strokePath()}
  /* swipe arrow */
  if(e&&(e.k==='zig'||e.k==='dive')&&!e.ok&&!e.bad){const ux=e.k==='zig'?-e.dir:0,uy=e.k==='dive'?-1:0,o=(now/7)%22,X=c.x+ux*(R+16+o*.5),Y=c.y+uy*(R+16+o*.5);
    for(let i=0;i<2;i++){const x=X+ux*i*9,y=Y+uy*i*9;[[7,0x10212b],[4,0x8fe3ff]].forEach(([w,col])=>{g.lineStyle(w,col,1);g.beginPath();g.moveTo(x-ux*6-uy*8,y-uy*6-ux*8);g.lineTo(x,y);g.lineTo(x-ux*6+uy*8,y-uy*6+ux*8);g.strokePath()})}}
  /* closing ring of the last blow */
  if(q.fin){const f=q.fin,S=q.R*(3.1-2.4*f.k)*z,good=f.k>.6&&f.k<.93;g.lineStyle(9,0xffd23f,.35);g.strokeCircle(p.x,p.y,q.R*1.26*z);if(!f.done){g.lineStyle(5,0x10212b,.8);g.strokeCircle(p.x,p.y,Math.max(2,S));g.lineStyle(3,good?0xffe14d:0xffffff,1);g.strokeCircle(p.x,p.y,Math.max(2,S))}}
  q.burst=q.burst.filter(o=>{o.t+=dt;if(o.t<0)return true;const f=o.t/(o.s?.18:.4);if(f>=1)return false;const w=s2w(o.x,o.y);g.lineStyle((o.s?2:5)*(1-f),o.c,1-f);g.strokeCircle(w.x,w.y,(o.s?10+14*f:16+62*f)*z);return true});
  /* line, rod, label */
  setBob(p.x+(vx>0?7:-7),p.y-1);setRod(Math.min(1,.25+k*.75));const w=s2w(q.x,q.y);F.lx=w.x;F.ly=w.y;
  const l=$('lab72');let s='',cl='';if(q.fin){if(!q.fin.done){s=T('딱 맞을 때 탭!');cl='#ffe14d'}}else if(e&&!e.ok&&!e.bad){s=e.m.l;cl=e.m.c}else if(k>.7){s=T('줄이 끊어져요!');cl='#ff8a7a'}
  if(s!==q.lab){q.lab=s;l.textContent=s;l.style.color=cl;l.className='';if(s){void l.offsetWidth;l.className='on'}}
  if(s){const dn=e&&e.k==='dive'&&!q.fin,up=q.fin?q.y-q.R*2-26:Math.min(q.y-52,Math.hypot(q.rx-q.x,q.ry-q.y)<90?q.ry-q.R-32:999);l.style.left=Math.max(310,Math.min(572,q.x))+'px';l.style.top=(dn?Math.min(336,Math.max(q.y,q.ry)+q.R+11):Math.max(158,up))+'px'}
}
{const _r=reelTick;reelTick=function(dt,now){if(!G||!G.v71||F.boss||F.harpWin||!ST)return _r.apply(this,arguments);if(!Q72)start72(now);fight72(dt,now)}}
{const _s=stopReel;stopReel=function(){end72();return _s.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`
#game.v71 .meters{display:none!important}
#game.fight .stage{cursor:none}#game.fight #stage *{cursor:none}
#game.fight #act,#game.fight .items,#game.fight #adj40,#game.fight #fo40{visibility:hidden!important}
#game.fight #act *,#game.fight .items *,#game.fight #adj40 *{visibility:hidden!important}
#game.fight #shelf,#game.fight .hbtns{opacity:.45;pointer-events:none}
#game.fight #say71{top:138px;left:185px;width:270px;box-sizing:border-box}
#lab72{position:absolute;z-index:21;pointer-events:none;opacity:0;transform:translateX(-50%);white-space:nowrap;font:400 15px/18px 'Galmuri14',sans-serif;text-shadow:1px 0 #10212b,-1px 0 #10212b,0 1px #10212b,0 -1px #10212b,1px 1px #10212b,-1px -1px #10212b,1px -1px #10212b,-1px 1px #10212b,2px 1px #10212b,-2px 1px #10212b,1px 2px #10212b,1px -2px #10212b,2px 0 #10212b,-2px 0 #10212b,0 2px #10212b,0 -2px #10212b,2px 2px #10212b,-2px -2px #10212b,2px -2px #10212b,-2px 2px #10212b}
#lab72.on{opacity:1;animation:lb72 .22s cubic-bezier(.3,1.8,.5,1)}@keyframes lb72{from{scale:.4}}`;document.head.appendChild(st)}
