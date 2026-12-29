/* V779: long fish names fit their card: a little narrower, or on two lines */
{const W=28.5,cx=document.createElement('canvas').getContext('2d'),mem={};
 const wd=t=>{if(mem[t])return mem[t];cx.font="7px 'Galmuri7'";const w=cx.measureText(t).width;if(document.fonts.check("7px 'Galmuri7'"))mem[t]=w;return w};
 const ln=t=>{const w=wd(t);return w>W?`<s style="transform:translateX(-50%) scaleX(${(W/w).toFixed(3)})">${t}</s>`:`<s>${t}</s>`};
 const _h=cardHTML;cardHTML=function(){return _h.apply(this,arguments).replace(/<em>([^<?]+)<\/em>/,(m,t)=>{const w=wd(t),p=t.split(' ');if(w<=W)return m;return w>W*1.3&&p.length>1?`<em class="nm79 l2">${ln(p.slice(0,-1).join(' '))}${ln(p[p.length-1])}</em>`:`<em class="nm79">${ln(t)}</em>`})}}
{const st=document.createElement('style');st.textContent=`.fc em.nm79 s{position:absolute;left:50%;top:0;transform:translateX(-50%);text-decoration:none;white-space:nowrap}.fc em.nm79.l2{height:15px!important}.fc em.nm79.l2 s+s{top:7px}.fc:has(em.l2) .fim{margin-top:-1px}.fc:has(em.l2) .pf{bottom:18px}.fc:has(em.l2) .m79{margin-bottom:7px}`;document.head.appendChild(st)}
