/*deal*/
// Sechs Personen, drei Uhrzeiten (0 = 22 Uhr, 1 = 22:30 Uhr Mord, 2 = 23 Uhr Diebstahl), sechs Räume, dazu Norberts Kammer
const PN=6,ALLE=[0,1,2,3,4,5],RN=3,RAUM=['stu','kue','kel','sch','bad','dac'],KAM=6;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Wer war mit i zur Zeit t im selben Raum?
const mit=(d,t,i)=>ALLE.filter(x=>x!==i&&d.pos[t][x]===d.pos[t][i]);
const unb=(d,i)=>i!==d.m&&i!==d.f;
// Soll i zur Zeit t lügen? Unbescholtene nur bei ihrer Heimlichkeit. Mörder und Dieb auch in der Kammer und dort, wo die Spur auf sie zeigt und kein ehrlicher Zeuge sie gesehen hat
const zeuge=(d,t,i)=>mit(d,t,i).some(x=>unb(d,x)&&d.s[x]!==t);
const luegt=(d,i,t)=>d.s[i]===t||(!unb(d,i)&&(d.pos[t][i]===KAM||((i===d.m?t!==1:t===1)&&!zeuge(d,t,i))));
// Was i laut Tipp sagt: Raum und wen er bemerkt hat
const sagt=(d,i,t)=>luegt(d,i,t)?{r:d.ali[t][i],w:[]}:{r:d.pos[t][i],w:mit(d,t,i)};
// Passt die Annahme "M ist der Mörder, F der Dieb" zu allem, was bis Runde R bekannt ist?
// Streng: Was der echte Mörder und der echte Dieb sagen, zählt hier gar nicht. Sie dürfen also beliebig lügen.
const passt=(d,M,F,R=RN)=>{const A=ALLE.filter(i=>i!==M&&i!==F&&unb(d,i)).map(i=>[0,1,2].map(t=>sagt(d,i,t)));
 const muss=[[0,M,d.X],[1,M,KAM],[1,F,d.Z],[2,F,KAM],[2,M,d.Y]].filter(q=>q[0]<R);
 for(const [t,p,r] of muss)for(const a of A)if(a[t].w.includes(p)&&a[t].r!==r)return false;
 // Höchstens eine eigene Uhrzeit ist gelogen, und nur eine, zu der niemand genannt wurde
 return A.every(a=>[-1,0,1,2].some(l=>(l<0||(l<R&&!a[l].w.length))&&muss.every(([t,p,r])=>t===l||a[t].r!==r||a[t].w.includes(p))))};
const PAARE=ALLE.flatMap(M=>ALLE.filter(F=>F!==M).map(F=>[M,F]));
const offen=(d,R)=>PAARE.filter(([M,F])=>passt(d,M,F,R));
const versch=(l,k)=>new Set(l.map(p=>p[k])).size;
// Direkter Widerspruch zur Zeit t: x lügt, y war im selben Raum und sagt die Wahrheit
const krach=(d,t)=>ALLE.flatMap(x=>luegt(d,x,t)?mit(d,t,x).filter(y=>!luegt(d,y,t)).map(y=>[x,y]):[]);
const deal=(c,seed)=>{const R=rng(seed),n=k=>Math.floor(R()*k),mix=l=>{const a=[...l];for(let i=a.length;i-->1;){const j=n(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const [m,f]=mix(ALLE);let d,K;
 for(;;){const pos=[0,1,2].map(()=>ALLE.map(()=>n(6)));pos[1][m]=KAM;pos[2][f]=KAM;
  // Jeder wechselt jedes Mal den Raum. Die drei Spuren zeigen auf drei verschiedene Räume, und nie steht dort nur eine Person
  if(ALLE.some(i=>pos[0][i]===pos[1][i]||pos[1][i]===pos[2][i]))continue;
  d={m,f,pos,X:pos[0][m],Z:pos[1][f],Y:pos[2][m]};if(new Set([d.X,d.Y,d.Z]).size<3||!mit(d,0,m).length||!mit(d,1,f).length||!mit(d,2,m).length)continue;
  if([0,1,2].some(t=>RAUM.some((_,r)=>ALLE.filter(i=>pos[t][i]===r).length>3)))continue;
  // Jeder macht genau eine Heimlichkeit, zwei pro Uhrzeit. In jedem Raum höchstens zwei
  do d.s=mix([0,0,1,1,2,2]);while(d.s[m]===1||d.s[f]===2);
  const orte=ALLE.map(i=>pos[d.s[i]][i]);if(RAUM.some((_,r)=>orte.filter(o=>o===r).length>2))continue;
  // Falsches Alibi: möglichst ein leerer Raum, den sonst keiner nennt, nie der Raum einer Spur
  const sp=[d.X,d.Z,d.Y];d.ali=[0,1,2].map(()=>Array(6).fill(-1));
  [0,1,2].forEach(t=>{const g=[];for(const i of mix(ALLE))if(luegt(d,i,t)){const kost=r=>(r===sp[t]?9:0)+4*ALLE.filter(x=>pos[t][x]===r).length+3*g.filter(x=>x===r).length;const r=mix([0,1,2,3,4,5]).filter(r=>r!==pos[t][i]).sort((a,b)=>kost(a)-kost(b))[0];d.ali[t][i]=r;g.push(r)}});
  K=[0,1,2].map(t=>krach(d,t));if(K.some(k=>!k.length)||new Set(K.flat(2)).size<6)continue;
  const o=offen(d,3);if(o.length!==1)continue;const o2=offen(d,2);if(versch(o2,0)<3||versch(o2,1)<3)continue;break}
 // Duell je Runde: ein echter Widerspruch, möglichst jedes Mal andere Leute
 const da=new Set();d.duell=K.map(k=>{const x=mix(k).sort((a,b)=>a.filter(q=>da.has(q)).length-b.filter(q=>da.has(q)).length)[0];x.forEach(q=>da.add(q));return x});
 // Heimlichkeiten: zwei Texte je Raum, Tätigkeiten: zwei Texte je Raum
 const wahl=RAUM.map(()=>mix([0,1])),nr=RAUM.map(()=>0);d.tat=ALLE.map(i=>{const r=pos_(d,i);return r*2+wahl[r][nr[r]++]});
 d.akt=[0,1,2].map(()=>ALLE.map(()=>n(2)));[0,1,2].forEach(t=>RAUM.forEach((_,r)=>{const da=ALLE.filter(i=>d.pos[t][i]===r);if(da.length>1){d.akt[t][da[0]]=0;d.akt[t][da[1]]=1}}));
 d.buch=mix(ALLE);d.auf=mix([...Array(12).keys()]);return d};
const pos_=(d,i)=>d.pos[d.s[i]][i];
/*end*/
