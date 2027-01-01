/* V798: from the third difficulty on, goals assume secret gear. columns: first, second, third spot, sea and dad. A trip already under way keeps its old goals */
const H98=[null,null,[2,2.4,7,14],[3,4,9,25],[3,3.4,6.5,22]];
const O98=[null,null,[2,2.2,5,8],[3,3.5,6.2,15],[3,2.8,4.2,13]];
let HN98=0;
const rk98=(k,r)=>rkM56(k,Math.min(2,r))*(H98[k]?(G&&G.h98===1&&!HN98&&!G.ended?O98:H98)[k][Math.min(3,r)]:1);
{const _n=newRun40;newRun40=function(){if(G)G.h98=0;HN98=1;let r;try{r=_n.apply(this,arguments)}finally{HN98=0}if(G){G.h98=2;render();saveRun&&!arguments[0]&&saveRun()}return r}}
