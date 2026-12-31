/* V794: the first trip stays simple for its whole first spot: no tide choice, no water events, one hint line; the day card swallows clicks so no line is cast behind it */
{let end=-1e9;const _c=cine71;cine71=function(h,c,ms,done){return _c.call(this,h,c,ms,function(){end=performance.now();if(done)return done.apply(this,arguments)})};
 const _l=castLine40;castLine40=function(){if($('cine71')||performance.now()-end<500)return;return _l.apply(this,arguments)};castLine=castLine40}
/* the shop tile already shows name and effect: no second box with the same words over its neighbours */
{const _t=tidy64;tidy64=function(){_t.apply(this,arguments);$('panel').querySelectorAll('.tl64.j [data-tip],.tl64.j[data-tip]').forEach(e=>{const p=e.dataset.tip.split('|');if(!p[2]&&!p[3])e.removeAttribute('data-tip')})}}
/* the line under the pond already says it: no second line */
{const _a=act40;act40=function(){const q=$('hpre');if(phase==='idle'&&G&&G.casts>0&&!G.net.length&&q&&q.offsetHeight){const L=$('shl40');if(L){L.classList.remove('nudge');void L.offsetWidth;L.classList.add('nudge')}return}return _a.apply(this,arguments)}}
/* no extra order while the player is still learning the goal */
{const _d=dayOpt50;dayOpt50=function(){if(nv85()<2){G.ox=null;return dayWin40.apply(this,arguments)}return _d.apply(this,arguments)}}
/* guests start visiting from the second spot of the first trip */
{const _c=checkDay40;checkDay40=function(){if(G&&nv85()<3&&G.vq&&G.vq.length)G.vq=[];return _c.apply(this,arguments)}}
/* the water event card sits between the pond and the net, so the goal, the counts and the order stay readable */
{const st=document.createElement('style');st.textContent=`#game #en85#en85#en85{top:250px;left:122px;transform:none;width:344px;max-width:none;height:54px;padding:2px 8px;gap:8px;border-width:2px}#game #en85#en85 b{font-size:12px;line-height:15px}#game #en85#en85 p{font-size:10px;line-height:12px}#game #en85 .pk79{zoom:.82}
#game:has(#en85) :is(#say71,#hpre){visibility:hidden}#game#game:has(#en85) #lb77{opacity:1}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`#game:is(:has(#banner.on),:has(#bcut.on)) #say71{visibility:hidden}`;document.head.appendChild(st)}
