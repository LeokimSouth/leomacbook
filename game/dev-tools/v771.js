/* V771 no spoken lines any more: everyone mumbles, one short sound per letter, the same in every language */
const WHO71={dadhome:[128,.82],duel:[128,.82],duel2:[128,.82],end:[128,.82],title:[310,1.22],intro:[310,1.22]},GP71=[[250,1.1],[170,.9],[215,1.02],[285,1.18],[145,.85],[235,1.08],[190,.95],[265,1.15]];
const who71=k=>{if(WHO71[k])return WHO71[k];let m=k.match(/^g(?:ok)?(\d)/);if(m)return GP71[+m[1]];if(/^(shop|buy|poor|bye)/.test(k))return [172,.92];if(k[0]==='q'||k==='eotter'||k==='eshady'){let h=0;for(const c of k)h=h*31+c.charCodeAt(0)>>>0;return GP71[h%8]}return [310,1.22]};
const len71=k=>/^(cast|bite|good|boon|extra|chest|fin|perf|sell|lost|buy|shop2|m5)/.test(k)?4:/^(big|last|win|fail|lord|evolve|start|title|poor|bye|shop|gok|depart|g\d)/.test(k)?8:/^(duel|map|intro|end)/.test(k)?17:12;
const VW71=[[760,1250,2600],[480,1950,2600],[300,2300,3000],[500,900,2500],[330,800,2400],[620,1700,2500]];
function babble71(k){const sr=AC.sampleRate,[f0,fm]=who71(k),N=len71(k);let sd=7;for(const c of k)sd=sd*33+c.charCodeAt(0)>>>0;const R=()=>{sd=sd*1664525+1013904223>>>0;return sd/4294967296};
  const sy=[];let t=.01;for(let i=0;i<N;i++){const d=.062+R()*.03;sy.push([t,d,R()*6|0,1+(R()-.5)*.22+.1*Math.sin(i*.9)-(i/N)*.08+(i===N-1&&N>4?.12:0),R()]);t+=d+.012+(i%5===4&&i<N-2?.07:0)}
  const L=Math.ceil((t+.05)*sr),buf=AC.createBuffer(1,L,sr),o=buf.getChannelData(0);
  for(const [t0,d,v,p,c] of sy){const a=t0*sr|0,n=d*sr|0,F=VW71[v].map(f=>f*fm);let ph=0;const st=F.map((f,i)=>{const bw=[90,130,190][i],r=Math.exp(-Math.PI*bw/sr);return {a1:2*r*Math.cos(2*Math.PI*f/sr),a2:-r*r,g:(1-r)*[1,1.3,.8][i]*2.2,y1:0,y2:0}});
    for(let i=0;i<n&&a+i<L;i++){const u=i/n,fq=f0*p*(1+.06*Math.sin(u*3.1));ph+=fq/sr;if(ph>1)ph-=1;const src=(1-2*ph)*.6+(c>.55&&u<.16?(Math.random()*2-1)*.22:0);let y=0;for(const s of st){const z=s.g*src*6+s.a1*s.y1+s.a2*s.y2;s.y2=s.y1;s.y1=z;y+=z}
      const e=Math.min(1,u/.12)*Math.min(1,(1-u)/.3);o[a+i]+=y*e}}
  let m=0;for(const x of o)m=Math.max(m,Math.abs(x));if(m)for(let i=0;i<L;i++)o[i]*=.42/m;return buf}
{const _a=abuf;abuf=function(pk,k){if(pk==='sfx')return _a(pk,k);const id='b_'+k;return ABUF[id]=ABUF[id]||Promise.resolve(babble71(k))}}
vload=function(){if(VLOAD||!AC)return;VLOAD=1;afile('sfx');SFXN.forEach(n=>abuf('sfx',n))};
{const _v=vox;vox=function(n,pr=1,ch=1){return _v(n,pr,pr<2?ch*.5:ch)}}
