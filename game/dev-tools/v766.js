/* V766: the corner box says what it does: spend a feel star to change one fish's number */
{const lb=r=>r===1?1:r>10?'JQK'[r-11]:r;
adjUI=function(){if(!G||!G.v71)return;let a=$('adj40');if(!a){$('stage').insertAdjacentHTML('beforeend','<div id="adj40"></div>');a=$('adj40')}
  if(!a.classList.contains('v66')){a.className='v66';a.innerHTML=`<div class="ah66"><b>${T('숫자 바꾸기')}</b><span class="tv"></span></div><p></p><div class="ab66"><button class="ab" id="adjM"></button><button class="ab" id="adjP"></button></div>`;$('adjM').onclick=()=>adjDo(-1);$('adjP').onclick=()=>adjDo(1)}
  const c=adjSel(),n=G.tas||0,idle=phase==='idle'&&!modalOn(),M=c&&(n>0||c.r0)&&adjOk(c,-1),Q=c&&(n>0||c.r0)&&adjOk(c,1);a.style.display=(idle&&G.casts!=null)?'flex':'none';a.querySelector('.tv').innerHTML=`${T('손맛')} <i>✦${n}</i>/${tasMax()}`;
  a.querySelector('p').textContent=M||Q?'':!G.net.length?T('물고기를 낚으면 쓸 수 있어요'):!n&&!(c&&c.r0)?T('완벽하게 낚으면 손맛 ✦가 모여요'):!c?T('어망에서 물고기 1마리를 눌러요'):T('이 물고기는 더 바꿀 수 없어요');a.classList.toggle('rd66',!!(M||Q));
  for(const [id,o,d] of [['adjM',M,-1],['adjP',Q,1]]){const b=$(id);b.disabled=!o;b.innerHTML=c&&o?`${lb(c.r)} → <b>${lb(c.r+d)}</b>`:d<0?'−1':'+1'}
  a.dataset.tip=T('숫자 바꾸기')+'|'+qa(T('어망 물고기 1마리를 고르고 손맛 ✦ 1개를 쓰면 숫자가 1 바뀌어요. 물고기마다 한 번만 돼요.'))+'||'}}
{const st=document.createElement('style');st.textContent=`#game #act.pick{visibility:hidden!important}
#game #adj40.v66{position:absolute;right:6px;bottom:5px;left:auto;top:auto;width:146px;height:44px;box-sizing:border-box;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:3px;padding:3px 6px 4px;background:#2a1c14ee;border:2px solid #7a5535;color:#ffe9c0;transform:none;z-index:6}
#game .ah66{display:flex;align-items:center;justify-content:space-between;white-space:nowrap}#game .ah66 b{font:400 11px/14px 'Galmuri11',sans-serif;color:#fff4df}#game .ah66 .tv{font:9px/12px 'Galmuri9',sans-serif;color:#cbb594;margin:0}#game .ah66 .tv i{font-style:normal;color:#ffe14d;font-size:11px}
#game #adj40 p{margin:0!important;font:9px/16px 'Galmuri9',sans-serif;color:#d8c3a0;text-align:center;white-space:nowrap}#game #adj40.rd66 p{display:none}#game .ab66{display:none;gap:5px}#game #adj40.rd66 .ab66{display:flex}
#game #adj40 .ab66 button{flex:1;width:auto!important;height:18px!important;min-height:0!important;margin:0!important;padding:0!important;font:11px/14px 'Galmuri11',sans-serif!important;background:#ffd05a!important;color:#4a2c1a!important;border:1px solid #fff0b8!important;border-radius:0!important;box-shadow:none!important}#game #adj40 .ab66 button:disabled{opacity:.3}#game #adj40 .ab66 b{font-weight:400;color:#b0381c}`;document.head.appendChild(st)}
{const _o=offer63;offer63=function(L,next){G.chR=(G.round||0)+1;return _o.apply(this,arguments)}}

