/* V804: facilities are gone from the shop (a trip under way keeps what it built). Their tile is a lesson: pay to make one worn piece an expert in one of three hands */
const hnd804=()=>{const S=G.shop;if(!S.xh){const K=['p1','p2','t3','st','fl','fh','k4'],v=k=>hlv(k)*10+((G.ht&&G.ht[k])||0)*3+((G.hx&&G.hx[k])||0),top=K.slice().sort((a,b)=>v(b)-v(a))[0],o=v(top)>10?[top]:[],r=K.filter(k=>!o.includes(k));while(o.length<3)o.push(r.splice(rnd76(r.length),1)[0]);S.xh=o}return S.xh};
const pr804=()=>10+6*(G.xpn||0);
function les804(k){const S=G.shop,H=hnd804();k=k||H[0];if(!S||S.xp||G.coins<pr804())return;sfx.page();
 pick802(k,()=>shop40(),{H,p:pr804(),go:()=>{G.coins-=pr804();G.xpn=(G.xpn||0)+1;S.xp=1;sfx.buy()},sw:les804})}
Object.assign(JOK.gWorkP,{n:T('장인 바지'),d:T('전문 장비 하나마다 배율 +6'),cur:()=>T`지금 배율 +${6*xn804()}`,f:()=>xn804()?['m',6*xn804()]:0});GN78.gWorkP=JOK.gWorkP.n;
function xn804(){return G&&G.jok?G.jok.filter(j=>j.sp).length:0}
Object.assign(EK75.stone,{w:n=>T`전문 장비를 ${n}번 정해요`,f:n=>{const K=['p1','p2','t3','st','fl','fh'],v=k=>hlv(k)*10+((G.ht&&G.ht[k])||0),L=K.slice().sort((a,b)=>v(b)-v(a));G.spq=(G.spq||[]).concat(Array.from({length:n},(_,i)=>L[i]));return T`비석에 적힌 비법으로 전문 장비를 ${n}번 정해요!`}});
