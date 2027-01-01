/* V801: a long sale speeds up as it runs, its notes climb to the end and the two boxes heat up; the full big-number show is for a new record, other big sales get a short one */
const tp801=(n,N)=>{const k=Math.max(.4,1-.045*n);return n===N-1?1.15:k};
const nt801=(n,N,m)=>N>m?Math.floor(n*(m+1)/N):n;
function ht801(n,N){const e=document.querySelector('#panel .cxm');if(e&&N>10)e.style.setProperty('--ht',(n/N).toFixed(2))}
{const st=document.createElement('style');st.textContent=`#game .cxm{filter:drop-shadow(0 0 calc(var(--ht,0)*9px) #ff9a3a)}`;document.head.appendChild(st)}
