/* V742: a line of their own for every deal, sounds for the small games and the tide */
Object.keys(DL76).concat('hiloL','digL','tide').forEach(k=>VOXN.push('q'+k));SFXN.push('dig','cave','flip','tide','thunder','spice');
{const _t=tide80;tide80=function(){const r=_t.apply(this,arguments);if(G&&G.tdO&&modalOn()){rec('tide',.55);setTimeout(()=>vox('qtide',2),350)}return r};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-td]');if(b&&G&&G.tdO&&G.tdO[+b.dataset.td]==='storm')setTimeout(()=>rec('thunder',.6),150)},true)}

/* shop: two different offers, names and notes that always fit */
function roll2C(){const a=rollC();let b=rollC();for(let i=0;i<20&&b===a;i++)b=rollC();return [a,b]}
{const _s=shop40;shop40=function(){const r=_s.apply(this,arguments);if(!G||!G.v71||!G.shop)return r;const P=$('panel');
  P.querySelectorAll('.sh4:not(.forge) b').forEach(e=>{const t=[...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(t&&!e.closest('.j'))t.textContent=t.textContent.replace(/ (지도|Map)\s*$/,'');e.style.letterSpacing='';e.style.fontSize='';for(const [f,l] of [[10,0],[10,-.5],[9,0],[9,-.5],[9,-.9],[8,-.3],[8,-.8],[7,-.5]]){e.style.fontSize=f+'px';e.style.letterSpacing=l+'px';const R=document.createRange();R.selectNodeContents(e);if(R.getBoundingClientRect().width<=e.getBoundingClientRect().width-1)break}});
  P.querySelectorAll('h3.sg small').forEach(e=>{if(e.scrollWidth>e.clientWidth+1){const p=e.textContent.split(' · ');while(p.length>1&&e.scrollWidth>e.clientWidth+1){p.pop();e.textContent=p.join(' · ')}if(e.scrollWidth>e.clientWidth+1)e.textContent=''}});return r}}
{const st=document.createElement('style');st.textContent=`#panel.shopC .sh4:not(.forge)>div>p{margin:0 0 3px!important;-webkit-line-clamp:6!important}#panel.shopC .sh4.forge p{-webkit-line-clamp:5!important}`;document.head.appendChild(st)}
