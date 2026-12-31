/* Verbindung: GitHub Pages liefert nur die Seite. Die Handys sprechen verschlüsselt über freie Nachrichtendienste.
   Mehrere unabhängige Wege gleichzeitig, jede Nachricht trägt eine Nummer, die neueste gilt.
   Verbunden heißt: Hören und Senden hat auf mindestens einem Weg wirklich geklappt. */
const NET=window.KE_NET||{ntfy:['https://ntfy.adminforge.de','https://ntfy.hostux.net','https://ntfy.envs.net','https://ntfy.sh'],mqtt:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt']};
let secret='',ln=null,here={};
const b64=u=>btoa(String.fromCharCode(...u)),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hangup=()=>{if(!ln)return;ln.dead=1;ln.nt.forEach(n=>{n.es?.close();clearTimeout(n.tm)});ln.mq.forEach(m=>{try{m.end(true)}catch(e){}});ln=null};
const netTxt=()=>{const e=$('net');if(!e)return;const on=ln&&ln.up.size;e.className='net'+(on?' on':'');if(on)e.textContent='Mit den anderen verbunden';else e.innerHTML='Verbindung wird aufgebaut … <button class="q" data-redo="1">Neu versuchen</button>'};
const pack=async(L,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},L.key,new TextEncoder().encode(JSON.stringify(o)))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);return b64(u)};
const take=async(L,t)=>{try{const u=un(t),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},L.key,u.slice(12))));if(!L.dead&&L===ln)merge(o)}catch(e){}};
const merge=o=>{if(o.i!==undefined&&ALLE.includes(o.i)&&!here[o.i]){here[o.i]=1;document.querySelectorAll('[data-on]').forEach(e=>e.innerHTML=onTxt())}if(o.k==='s'){if(o.ver>P.ver&&o.step>=0&&o.step<=9)apply(o)}
 else if(o.k==='p'&&ALLE.includes(o.i)&&o.n>(P.pl[o.i]?.n||0)){P.pl[o.i]={g:o.g||0,n:o.n,ready:o.ready,v:(o.v||[]).filter(x=>ALLE.includes(x)),why:String(o.why||'')};if(o.i===me&&pl(me)?.v.length){P.v=P.pl[me].v;P.why=P.pl[me].why}keep();if(P.t==='runde'&&P.step>7)sacht();else document.querySelectorAll('[data-st]').forEach(e=>e.innerHTML=waitTxt())}};
// Neuer Stand vom Gastgeber: Schritt, Fallnummer, Täterzahl, Namen
const apply=o=>{const g=o.g||0,neuF=g!==P.g,n=Array.isArray(o.n)&&o.n.length===PN?o.n.map(x=>String(x).slice(0,12)):P.n,um=n.join('|')!==P.n.join('|'),ch=neuF||o.step!==P.step;if(neuF)Object.assign(P,frisch());Object.assign(P,{ver:o.ver,step:o.step,g,c:NO_.includes(o.c)?o.c:P.c,n});if(neuF||um)setup();if(ch)arrive();else if(um)sacht();else keep()};
// Neu zeichnen, aber niemandem beim Tippen das Feld wegnehmen
const tippt=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||''),sacht=()=>{if(tippt()){spaet=1;keep()}else draw(scrollY)};
const arrive=()=>{P.t='runde';P.ho=0;draw();try{navigator.vibrate?.(200)}catch(e){}};
const state=()=>({k:'s',ver:P.ver,step:P.step,g:P.g,c:P.c,n:P.n}),self=()=>({k:'p',i:me,...P.pl[me]});
const out=async(o,only)=>{const L=ln;if(!L?.key)return;const t=await pack(L,o),sub=o.k==='s'?'s':o.k==='h'?'h'+o.i:'p'+o.i;L.nt.forEach(n=>{if(!only||only===n)post(L,n,t,0)});L.mq.forEach(m=>{if(!only||only===m)m.publish(L.id+'/'+sub,t,{qos:1,retain:true},e=>{if(!e&&m.connected){L.up.add(m);netTxt()}})})};
const post=(L,n,t,k)=>fetch(n.u+'/'+L.id,{method:'POST',body:t}).then(q=>{if(!q.ok)throw 0;n.ok=1;mark(L,n)}).catch(()=>{n.ok=0;mark(L,n);if(k<4&&!L.dead)setTimeout(()=>post(L,n,t,k+1),2000*(k+1))});
const mark=(L,n)=>{n.open&&n.ok?L.up.add(n):L.up.delete(n);if(!L.dead)netTxt()};
const resend=only=>{out({k:'h',i:me},only);if(me===hi&&P.ver)out(state(),only);if(P.pl[me]?.n)out(self(),only)};
const go=o=>{apply({...state(),...o,ver:Math.max(P.ver+1,Date.now())});out(state())};
const mine=o=>{const p=pl(me)||{};P.pl[me]={ready:-1,v:[],why:'',...p,...o,g:P.g,n:Math.max((P.pl[me]?.n||0)+1,Date.now())};keep();out(self())};
const listen=(L,n)=>{if(L.dead||!L.id)return;n.es?.close();const es=n.es=new EventSource(n.u+'/'+L.id+'/sse?since=all');es.onopen=()=>{n.open=1;mark(L,n);if(!n.sent||!n.ok){n.sent=1;resend(n)}};es.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.message)take(L,m.message)}catch(x){}};es.onerror=()=>{es.close();if(n.es!==es)return;n.open=0;mark(L,n);clearTimeout(n.tm);n.w=Math.min(30000,(n.w||2000)*2);n.tm=setTimeout(()=>listen(L,n),n.w)}};
const wake=()=>ln?.nt.forEach(n=>{n.w=0;listen(ln,n)});
const connect=async sec=>{hangup();secret=sec;const L=ln={up:new Set,mq:[],nt:NET.ntfy.map(u=>({u})),dead:0};here={};netTxt();if(!window.crypto?.subtle)return;
 const h=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t+sec)));L.id='offline3r'+[...await h('raum')].slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join('');L.key=await crypto.subtle.importKey('raw',await h('schluessel'),'AES-GCM',false,['encrypt','decrypt']);if(L.dead)return;
 L.nt.forEach(n=>listen(L,n));if(document.readyState!=='complete')await new Promise(q=>addEventListener('load',q,{once:true}));if(L.dead||!window.mqtt)return;
 L.mq=NET.mqtt.map(u=>{const m=mqtt.connect(u,{clientId:'ke'+Math.random().toString(36).slice(2,12),clean:true,reconnectPeriod:4000,connectTimeout:12000,keepalive:30});m.on('connect',()=>{m.subscribe(L.id+'/#',{qos:1},()=>resend(m))});m.on('close',()=>{L.up.delete(m);if(!L.dead)netTxt()});m.on('error',()=>{});m.on('message',(_,p)=>take(L,p.toString()));return m})};
// Nach dem Aufwecken des Handys sofort den neuesten Stand holen
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ln){wake();ln.mq.forEach(m=>{if(!m.connected)try{m.reconnect()}catch(e){}});awake()}});
addEventListener('online',()=>{wake()});
let lock=null;const awake=()=>{if(lock||!navigator.wakeLock)return;navigator.wakeLock.request('screen').then(l=>{lock=l;l.addEventListener('release',()=>lock=null)},()=>{})};
