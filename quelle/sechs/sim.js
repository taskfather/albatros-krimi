const fs=require('fs');(0,eval)(fs.readFileSync(__dirname+'/logik.js','utf8').replace(/^const /gm,'var '));
const T=+process.argv[2]||3000,av=(x,n=1)=>x.toFixed(n);let bad=0,mx=0,t0=Date.now(),who=[0,0,0,0,0,0],whoF=[0,0,0,0,0,0],sus=[[0,0,0],[0,0,0]],lug=[0,0,0,0],krz=[0,0,0],duL=new Set,duN=0,zeug=0,frei=0,leer=0,rollen={},tells=0;const err=m=>{if(bad++<5)console.log('FEHLER',m)};const S={};
for(let q=1;q<=T;q++){const a=performance.now(),d=deal('0',q*7919);mx=Math.max(mx,performance.now()-a);who[d.m]++;whoF[d.f]++;
 if(d.m===d.f)err('gleich');const o=offen(d,3);if(o.length!==1||o[0][0]!==d.m||o[0][1]!==d.f)err('nicht eindeutig');
 for(let r=1;r<4;r++){const z=offen(d,r);if(!z.some(p=>p[0]===d.m&&p[1]===d.f))err('Wahrheit ausgeschlossen');sus[0][r-1]+=versch(z,0);sus[1][r-1]+=versch(z,1)}
 for(const i of ALLE){const l=[0,1,2].filter(t=>luegt(d,i,t));if(unb(d,i)&&(l.length!==1||l[0]!==d.s[i]))err('Unbescholtener lügt falsch');if(unb(d,i)&&[0,1,2].some(t=>d.pos[t][i]===KAM))err('Kammer');if(!unb(d,i)){lug[l.length]++}
  for(const t of l){const r=d.ali[t][i];if(r<0||r===d.pos[t][i]||r===[d.X,d.Z,d.Y][t])err('Alibi');if(ALLE.some(x=>x!==i&&d.pos[t][x]===r&&!luegt(d,x,t)))leer++;frei++}
  if(d.tat[i]>>1!==pos_(d,i))err('Tat im falschen Raum')}
 if(new Set(d.tat).size!==6||new Set(d.buch).size!==6)err('doppelt');
 d.duell.forEach(([x,y],t)=>{if(!luegt(d,x,t)||luegt(d,y,t)||d.pos[t][x]!==d.pos[t][y])err('Duell');krz[t]+=krach(d,t).length});duN+=new Set(d.duell.flat()).size;tells+=d.duell.filter(([x])=>x===d.m||x===d.f).length;
 S[d.s.join()]=1}
console.log(T,'Fälle, Fehler',bad,'| Mörder je Rolle',who.join(' '),'| Dieb',whoF.join(' '),'| längste Berechnung',mx.toFixed(0),'ms, Ø',av((Date.now()-t0)/T),'ms');
console.log('Mörder möglich nach Runde 1/2/3:',sus[0].map(x=>av(x/T)).join(' / '),'| Dieb:',sus[1].map(x=>av(x/T)).join(' / '),'| Mörder und Dieb lügen über 1/2/3 Uhrzeiten:',lug.slice(1).map(x=>av(50*x/T,0)+'%').join(' / '));
console.log('Widersprüche je Runde',krz.map(x=>av(x/T)).join(' / '),'| Leute in Duellen Ø',av(duN/T),'| Duell befragt Mörder oder Dieb',av(100*tells/3/T,0)+'% | falsches Alibi trifft auf ehrliche Leute',av(100*leer/frei,0)+'%');
// Vergessliche Menschen: Jeder merkt sich jede Aussage nur mit Wahrscheinlichkeit p und sucht dann, was am besten passt
const Rn=Math.random;for(const p of [1,.8,.6,.45,.3,.15]){let W=[0,0,0,0,0,0],F=[0,0,0,0,0,0],n=0,rm=0,rf=0;const U=Math.min(T,1500);for(let q=1;q<=U;q++){const d=deal('0',q*7919);let hm=0,hf=0;for(const v of ALLE){const merk=ALLE.map(i=>[0,1,2].map(t=>i===v||Rn()<p));
  let best=[],bs=1e9;for(const [M,Fx] of PAARE){if(M===v||Fx===v)continue;if(v===d.f)0;let f=0;const muss=[[0,M,d.X],[1,M,KAM],[1,Fx,d.Z],[2,Fx,KAM],[2,M,d.Y]];for(const i of ALLE){if(i===M||i===Fx)continue;let l=0;for(const t of [0,1,2])if(merk[i][t]){const a=sagt(d,i,t);for(const [z,x,r] of muss)if(z===t){if(a.w.includes(x))f+=a.r===r?-1:3;else if(a.r===r)f+=.7}
     for(const j of ALLE)if(j!==i&&j!==M&&j!==Fx&&merk[j][t]&&a.w.includes(j)&&sagt(d,j,t).r!==a.r)l++}f+=0*l}
    for(const [z,x,r] of muss)if(r!==KAM&&merk[x][z]){const a=sagt(d,x,z);f+=a.r===r?-.5:.2}if(merk[M][1]&&sagt(d,M,1).w.length)f+=.3;
    if(f<bs-1e-9){bs=f;best=[[M,Fx]]}else if(Math.abs(f-bs)<1e-9)best.push([M,Fx])}
   const w=best[Math.floor(Rn()*best.length)];if(v!==d.m){n++;if(w[0]===d.m){hm++;rm++}}if(v!==d.f&&w[1]===d.f)hf++,rf++}
  for(let k=1;k<6;k++){W[k]+=hm>=k;F[k]+=hf>=k}}
 console.log('Merkfähigkeit',av(p*100,0)+'%: Mörder richtig',av(100*rm/n,0)+'%, Dieb',av(100*rf/n,0)+'% | Mörder überführt bei nötig 2/3/4:',[2,3,4].map(k=>av(100*W[k]/U,0)+'%').join(' / '),'| Dieb:',[2,3,4].map(k=>av(100*F[k]/U,0)+'%').join(' / '))}
