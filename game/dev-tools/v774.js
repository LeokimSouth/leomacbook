/* V774: every water fights differently, and the further the trip goes the harder the fish pull.
   Moves come faster, and some follow each other at once. */
const SP74=[null,
 {m:['dive','dash','dive','zig'],t:T('깊은 호수예요. 물고기가 자주 깊이 파고들어요!')},
 {m:['zig','dash','jump'],t:T('물살이 고리를 밀어요. 물살을 거슬러 움직여요!')},
 {m:['ink','rock','dive'],t:T('안개가 껴서 물고기가 가끔 안 보여요!')},
 {m:['rock','shock','jump','dash'],t:T('항구 물고기는 쉬지 않고 이어서 움직여요!')},
 {m:['jump','dash','dive','zig'],t:T('파도가 칠 때마다 고리가 밀려나요!')}];
const leg74=()=>G&&G.vy?Math.min(3,G.round||0):0,CH74=[0,.3,.42,.55];
{const _p=pick72;pick72=function(){const S=SP74[G.area];if(!leg74()||!S||Q72.n%2===0)return _p();let k=S.m[rnd76(S.m.length)];if(k===Q72.lk)k=S.m[(S.m.indexOf(k)+1)%S.m.length];return Q72.lk=k}}
/* a mistake lowers how many stars this fish can still give: 3, then 2, then 1. the second spot forgives one */
{const _l=lose72;lose72=function(t){const q=Q72,L=leg74(),h=F.hookG===2?1:0;let x='';if(L){q.ms=(q.ms||0)+1;const c=Math.max(1,3-Math.max(0,q.ms-(L<2?1:0)));if(c<(q.cap||3)){q.cap=c;x=' '+T`이제 ${'★'.repeat(c)}까지`;F.perf=Math.max(0,Math.min(F.perf,c-h))}}return _l((t||T('아차!'))+x)}}
{const _w=win72;win72=function(){const q=Q72,h=F.hookG===2?1:0;if(q.cap&&h+F.perf>=q.cap&&F.perf>0)F.perf--;return _w.apply(this,arguments)}}
/* sideways push on the ring: a steady current in the river, a wave now and then at sea */
function push74(q,now){const a=leg74()?G.area:0,t=(now-q.t74)/1000;if(a===2){const n=Math.floor(t/3.4),u=t/3.4-n;return (n%2?-1:1)*Math.min(1,u*5,(1-u)*5)}if(a===5){const n=Math.floor(t/3),u=(t/3-n-.55)/.45;q.wv=u>0?u:0;q.wd=n%2?-1:1;return u>0?q.wd*Math.sin(Math.PI*u)*2.1:0}return 0}
{const _s=start72;start72=function(now){_s.apply(this,arguments);const a=G.area;Q72.t74=now;Q72.g74=ST.add.graphics().setDepth(8.3);if(leg74()&&SP74[a]){META.f74=META.f74||{};if((META.f74[a]||0)<2){META.f74[a]=(META.f74[a]||0)+1;saveMeta();say(SP74[a].t)}}}}
/* a soft bank of fog, painted once in chunky pixels */
function fog74(){if(ST.textures.exists('fog74'))return 'fog74';const W=59,H=36,c=ST.textures.createCanvas('fog74',W,H),x=c.getContext(),P=[[30,18,17],[17,20,13],[43,20,13],[25,12,11],[37,12,10],[10,22,8],[50,22,8]];for(let j=0;j<H;j++)for(let i=0;i<W;i++){let a=0;P.forEach(([u,v,R])=>{a=Math.max(a,1-Math.hypot(i-u,(j-v)*1.15)/R)});a=a>.42?1:a>.26?.82:a>.13?.52:a>.04?.24:0;if(!a)continue;const l=(j<14?1:j<22?.95:.88)*(a<1?1.02:1);x.fillStyle=`rgba(${196*l|0},${210*l|0},${200*l|0},${a})`;x.fillRect(i,j,1,1)}c.refresh();return 'fog74'}
{const _e=end72;end72=function(){if(Q72&&Q72.fg)Q72.fg.forEach(i=>i.destroy());if(Q72&&Q72.g74)Q72.g74.destroy();return _e.apply(this,arguments)}}
{const _f=fight72;fight72=function(dt,now){const q=Q72,L=leg74();if(!q||!L)return _f.apply(this,arguments);if(modalOn())return;
  const v=push74(q,now),e0=q.ev;q.pu=v;if(v&&!q.fin&&!(q.stop>0)){q.rx+=v*190*dt;if(!q.air&&!(e0&&e0.ph==='act'&&e0.k==='rock'))q.x+=v*16*dt}
  _f.apply(this,arguments);if(Q72!==q)return;const e=q.ev;
  if(e&&!e.s74){e.s74=1;e.m=Object.assign({},e.m,{warn:e.m.warn*(1-.09*L),len:e.k==='shock'?e.m.len*(1+.12*L):e.k==='dash'||e.k==='ink'?e.m.len:e.m.len*(1-.07*L)})}
  /* an answered move may be followed by the next one straight away */
  if(!e&&e0&&e0.ok&&!e0.c74&&F.prog<92&&Math.random()<CH74[L]+(G.area===4?.2:0)){q.nextEv=now+60;q.ch74=1;pop72(q.x,q.y-58,T('또 온다!'),'#8fe3ff')}
  if(e&&q.ch74){e.c74=1;q.ch74=0}}}
{const _d=draw72;draw72=function(now,dt){_d.apply(this,arguments);const q=Q72;if(!q||!q.g74)return;const g=q.g74,z=1/ZM;g.clear();if(q.fg)q.fg.forEach(i=>i.setVisible(!q.fin));if(!leg74()||q.fin)return;const a=G.area,A=A72,t=now/1000;
  if(a===2&&q.pu){for(let i=0;i<18;i++){const y=A.y0+8+(i*37)%(A.y1-A.y0-10),w=A.x1-A.x0,x=A.x0+((((i*61+t*150*Math.sign(q.pu))%w)+w)%w),l=16+i%3*8,p=s2w(x,y);g.lineStyle(2,0xf2fdff,.85*Math.abs(q.pu)*Math.min(1,(x-A.x0)/30,(A.x1-x)/30));g.lineBetween(p.x-l*z/2,p.y,p.x+l*z/2,p.y)}}
  if(a===5&&q.wv>0){const x=q.wd>0?A.x0+(A.x1-A.x0)*q.wv:A.x1-(A.x1-A.x0)*q.wv,k=Math.sin(Math.PI*q.wv);for(let j=0;j<3;j++){g.lineStyle(4-j,j?0x9fe4f5:0xffffff,k*(.8-j*.22));g.beginPath();for(let y=A.y0-4;y<=A.y1+4;y+=6){const p=s2w(x-q.wd*j*9+Math.sin(y/11+t*5)*5,y);y===A.y0-4?g.moveTo(p.x,p.y):g.lineTo(p.x,p.y)}g.strokePath()}}
  if(a===3)for(let c=0;c<2;c++){const cx=A.x0+45+(A.x1-A.x0-90)*(.5+.5*Math.sin(t*.42+c*2.6)),cy=A.y0+30+(A.y1-A.y0-50)*(.5+.5*Math.sin(t*.63+c*1.7));const p=s2w(cx,cy),im=(q.fg=q.fg||[])[c]||(q.fg[c]=ST.add.image(0,0,fog74()).setDepth(8.3));im.setPosition(p.x,p.y).setDisplaySize(118*z,72*z).setAngle(Math.sin(t*.5+c)*8).setAlpha(.96*Math.min(1,(now-q.t74)/600))}}}
