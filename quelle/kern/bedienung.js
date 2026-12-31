const boot=()=>{if(code&&location.hash==='#'+code)return true;if(open(location.hash))return true;if(location.hash.startsWith('#spiel-')){hangup();code='';bad=roh(location.hash)?'Dieser Link gehört zu einem anderen Krimi. Öffne ihn bitte noch einmal aus der Nachricht.':'Dieser Link ist unvollständig. Lass dir bitte einen neuen schicken.';draw();return true}return false};
document.addEventListener('input',e=>{const t=e.target;if(code&&eigen(t))return keep();const m=/^([nr])(\d)$/.exec(t.id);if(m&&m[1]==='r'){(P.dn??=[...N])[m[2]]=t.value;return keep()}if(m){H.n[m[2]]=t.value;$('hi').innerHTML=roleOpt()}else if(t.id==='hi')H[t.id]=t.value;else if(t.id==='note'||t.id==='why'){P[t.id]=t.value;return keep()}else return;put(HK,H)});
// Enter springt ins nächste Namensfeld
document.addEventListener('keydown',e=>{const m=/^([nr])(\d)$/.exec(e.target.id||'');if(m&&e.key==='Enter'){e.preventDefault();const f=$(m[1]+(+m[2]+1));f?f.focus():e.target.blur()}});
document.addEventListener('focusout',()=>setTimeout(()=>{if(spaet&&code&&!tippt())draw(scrollY)},450));
document.addEventListener('toggle',e=>{const k={hp:'ho',td:'to'}[e.target.id];if(k&&P&&code){P[k]=e.target.open?1:0;keep()}},true);
const tapRoom=k=>{if(P.t==='karte'){room=k;draw(scrollY)}};
document.addEventListener('keydown',e=>{const r=e.target.closest?.('[data-room]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tapRoom(r.dataset.room)}});
document.addEventListener('click',e=>{const g=e.target.closest('[data-room]');if(g&&P)return tapRoom(g.dataset.room);const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(code)awake();
// Weiterschalten gilt für alle, darum braucht es zwei getrennte Tipps
if(d.lead&&d.ok&&Date.now()-d.ok<600)return;
if(d.lead&&!d.ok){d.ok=Date.now();const f=ALLE.filter(i=>!isReady(i)).length;b.textContent=P.step===VS?'Haben alle vorgelesen? Dann nochmal tippen':f?`Es ${f>1?'fehlen':'fehlt'} noch ${f}. Trotzdem weiter? Nochmal tippen`:'Alle Handys springen weiter. Nochmal tippen';return}
if(d.fresh&&d.ok&&Date.now()-d.ok<600)return;
if(d.fresh&&!d.ok){d.ok=Date.now();b.textContent='Wirklich alles neu? Nochmal tippen';return}
if(d.tab){P.t=d.tab;draw()}
else if(d.lead||d.back){if(me===hi)go({step:Math.max(0,Math.min(FE,P.step+(d.lead?1:-1)))})}
else if(d.fresh){if(me===hi)go({step:0,g:P.g+1})}
else if(d.names){if(me!==hi)return;const a=(P.dn||N).map(x=>x.trim()),f=check(a);if(f){$('rm').textContent=f[0];$('r'+f[1]).focus();return}P.dn=null;go({n:a});draw(scrollY);$('rm').textContent='Die Namen sind bei allen geändert.'}
else if(d.ready){mine({ready:P.step});draw(scrollY)}
else if(d.redo){connect(secret);draw(scrollY)}
else if(d.v){const k=+d.v[0],i=+d.v[1];P.v=WAHL.map((_,q)=>q===k?i:P.v[q]===i?-1:P.v[q]??-1);draw(scrollY)}
else if(d.cast){const k=WAHL.findIndex((_,q)=>!ALLE.includes(P.v[q]));if(k>=0){$('msg').textContent='Es fehlt noch eine Antwort: '+WAHL[k].h;$('w'+k).scrollIntoView({block:'start'});return}if(!P.why.trim())return $('msg').textContent='Bitte schreib noch eine kurze Begründung.';mine({v:P.v,why:P.why.trim().slice(0,400),ready:VO});draw()}
else if(d.recast){mine({v:[],why:'',ready:-1});draw()}
else if(d.make){const f=check(H.n);if(f){$('msg').textContent=f[0];$('n'+f[1]).focus();return}if(H.hi===''){$('msg').textContent='Bitte wähle aus, wer du selbst bist.';$('hi').focus();return}H.n=H.n.map(x=>x.trim());H.q={n:[...H.n],s:[...H.n],c:'0',hi:H.hi,seed:1+Math.floor(Math.random()*2e9)};H.edit=0;draw()}
else if(d.edit){H.edit=1;draw()}
else if(d.cancel){H.edit=0;H.n=[...H.q.s];H.hi=H.q.hi;draw()}
else if(d.clear){if(!d.ok){d.ok=1;b.textContent='Wirklich alle löschen? Nochmal tippen';return}H.n=leer();H.hi='';draw(scrollY)}
else if(d.open)open(linkCode(H.q,+d.open));
else if(d.home)heim();
else if(d.qr)qrAuf(+d.qr);
else if(d.qrzu)qrZu();
else if(d.qrbild)qrBild(+d.qrbild);
else if(d.copy){const Q=cur(),i=+d.copy,t=msg(Q,i),f=()=>$('cm').textContent='Kopieren hat nicht geklappt. Nimm bitte die WhatsApp-Taste.';try{navigator.clipboard.writeText(t).then(()=>{$('cm').textContent='Nachricht für '+Q.s[i]+' ist kopiert.';b.textContent='Kopiert'},f)}catch(x){f()}}
else if(d.paste){if(!open($('paste').value))$('pm').textContent='Darin steckt kein Link für diesen Krimi.'}
});
// Zurück-Taste des Handys: vom Spiel zur Startseite und wieder hin
addEventListener('popstate',()=>{if(!boot()&&code)heim()});
if(!boot())draw();
