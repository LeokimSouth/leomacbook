/* V799: hand levels multiply at the end of a sale, and harder hands grow faster, so hunting four of a kind stays worth it with full gear */
const HX99={hi:.05,p1:.08,p2:.12,t3:.2,st:.3,fl:.25,fh:.3,k4:.5,sf:.8,k5:.8};
function hx99(k,l){return +(1+HX99[k]*((l||hlv(k))-1)).toFixed(2)}
const up99=k=>`<br><u class="u99">${T('마지막 배율')} x${hx99(k)} → x${hx99(k,hlv(k)+1)}</u>`;
{const st=document.createElement('style');st.textContent=`#game .u99{text-decoration:none;color:#c0391f;white-space:nowrap}#game :is(.hh78,.hr78){grid-template-columns:114px 100px 104px 1fr 72px}#game .bnc .u99{font-size:10px}#game .cm78{white-space:nowrap}#game .cm78 .x99{font:10px/14px 'Galmuri11B',sans-serif;color:#fff;background:#c0392b;padding:0 3px;margin-left:4px;font-style:normal}`;document.head.appendChild(st)}
