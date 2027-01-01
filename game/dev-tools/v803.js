/* V803: goals by day on the first spot, and the second spot of the two hardest difficulties. New trips only (G.h98 = 3) */
const D803=[null,null,[.6,1.2,1.6],[1.2,3,4],[.8,2.5,3]],L803=[1,1,1,2.3,2];
function dx803(){const k=META.rank||0;if(!G||G.final||G.deep||!D803[k]||!(G.h98===3||HN98))return 1;const r=G.round||0;return r===0?D803[k][Math.min(2,G.day)]:r===1?L803[k]:1}
{const _n=newRun40;newRun40=function(){const r=_n.apply(this,arguments);if(G){G.h98=3;render();saveRun&&!arguments[0]&&saveRun()}return r}}
