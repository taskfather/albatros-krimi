/* KERN: gemeinsame Technik aller neuen Versionen. Braucht vorher: GAME, ROLES, W(i), PN, ALLE, RN, deal(c,seed).
   Braucht nachher: V (Seiten), TABS, WAHL (Fragen der Abstimmung), hostText, LEER (eigene Felder je Spieler). */
const BASIS='https://taskfather.github.io/albatros-krimi/',HOME=BASIS+GAME.id+'/',URL0=location.hostname.endsWith('github.io')?location.origin+location.pathname:HOME;
const VO=RN*2+1,VS=VO+1,FE=VO+2; // Schritte: 0 Warteraum, 1 bis 2*RN Runden, dann Abstimmung, Stimmen, Auflösung
const B='abcdefghijklmnopqrstuvwxyz234567';
const enc=o=>{let v=0,b=0,r='';for(const c of new TextEncoder().encode(JSON.stringify(o))){v=v<<8|c;b+=8;while(b>4){r+=B[v>>b-5&31];b-=5}v&=255}if(b)r+=B[v<<5-b&31];return'spiel-'+r};
const roh=s=>{try{const m=/spiel-([a-z2-7]+)/.exec(s);let v=0,b=0,a=[];for(const c of m[1]){v=v<<5|B.indexOf(c);b+=5;if(b>7){a.push(v>>b-8&255);b-=8}v&=255}const o=JSON.parse(new TextDecoder().decode(new Uint8Array(a)));return Array.isArray(o)&&o.length===5&&Array.isArray(o[0])?o:null}catch(e){return null}};
const dec=s=>{const o=roh(s);return o&&o[0].length===PN&&o[0].every(x=>typeof x==='string')&&ALLE.includes(o[3])&&ALLE.includes(o[4])&&o[2]>0?o:null};
const app=document.getElementById('app'),nav=document.getElementById('nav'),pic=document.getElementById('pic'),$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mem={},get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},put=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const HK='host-'+GAME.id,SK=GAME.id+'-',leer=()=>Array(PN).fill('');
// H: Eingaben des Gastgebers. H.q = laufendes Spiel: n Namen im Link (fest), s Namen zum Anzeigen, c, seed, hi
let H=Object.assign({n:leer(),c:'0',hi:'',q:null,edit:0},get(HK)),bad='',code='',LK,N,D,me,hi,P,room='',spaet=0;
const PRO={er:'sie',Er:'Sie',ihm:'ihr',ihn:'sie',sein:'ihr',seine:'ihre',seinen:'ihren'};
const nm=i=>esc(N[i]),fn=i=>`<b>${nm(i)}</b>`,und=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' und '+l[l.length-1];
const fill=(t,x)=>t.replace(/\{(er|Er|ihm|ihn|sein|seine|seinen)\}/g,(_,p)=>W(x)?PRO[p]:p).replace(/\{(\d)\}/g,(_,i)=>fn(+i)).replace(/\{x\}/g,x===undefined?'':fn(x));
const box=(h,t,k='')=>`<div class="card ${k}"><h3>${h}</h3><p>${t}</p></div>`;
const others=()=>ALLE.filter(i=>i!==me);
const bd=(k,t)=>`<p class="bd ${k}">${t}</p>`,TRUE=bd('w','Sag die Wahrheit'),LIE=bd('l','Hier lügst du'),FREI=bd('f','Deine Wahl');
const tip=(why,say)=>`${why?`<p>${why}</p>`:''}${say?`<p><b>Tipp:</b> „${say}“</p>`:''}`;
const weiter=(t,x)=>`<button class="go" data-tab="${t}">${x}</button>`;
/* Gemeinsame Bausteine der Seiten */
const pl=i=>P.pl[i]?.g===P.g?P.pl[i]:undefined,isReady=i=>P.step===VO?!!pl(i)?.v?.length:pl(i)?.ready===P.step;
const waitTxt=()=>{const m=ALLE.filter(i=>!isReady(i));return m.length?`${PN-m.length} von ${PN} sind fertig. Es fehlen noch: ${m.map(nm).join(', ')}.`:`Alle ${GAME.zahl} sind fertig.`};
const done=t=>`${isReady(me)?'<p class="ok">Du bist fertig.</p>':`<button class="${me===hi?'wide':'go'}" data-ready="1">${t}</button>`}<p class="st" data-st="1" role="status">${waitTxt()}</p>`;
const lead=t=>me===hi?`<button class="go" data-lead="1">${t}</button>${P.step?'<button class="q" data-back="1">Alle einen Schritt zurück</button>':''}`:`<p class="soft">${nm(hi)} schaltet für alle weiter. Dein Handy springt dann von selbst um.</p>`;
const onTxt=()=>`<b>Schon verbunden:</b> ${ALLE.filter(i=>here[i]||i===me).map(nm).join(', ')}`;
const lobby=()=>`${P.g?`<h2>Es geht von vorne los</h2><p>Das Spiel wurde neu gestartet und neu gemischt. Deine Rolle bleibt gleich. <b>Lies die Seite „Geheim“ noch einmal, dort steht jetzt etwas anderes.</b></p><button class="wide" data-tab="geheim">Mein Geheimnis lesen</button>`:`<h2>Gleich geht es los</h2><p>Lies zuerst alle Seiten von „Ich“ bis „Geheim“. Das dauert etwa fünf Minuten.</p>`}<p data-on="1" role="status">${onTxt()}</p>${done('Ich bin bereit')}${lead('Spiel für alle starten')}${chef()}`;
const steps=r=>`<div class="steps" aria-hidden="true">${[...Array(RN).keys()].map(i=>`<i class="${i<=r?'on':''}"></i>`).join('')}</div>`;
// Abstimmung: WAHL = [{h:'Frage', k:'Kurzwort für die Anzeige'}], je Frage genau eine Person
const vote=()=>{const p=pl(me);return `<h2>Die Abstimmung</h2>${p?.v?.length?`<div class="card"><h3>Deine Stimme ist abgegeben</h3>${WAHL.map((q,k)=>`<p>${q.k}: ${fn(P.v[k])}</p>`).join('')}</div><button class="q" data-recast="1">Stimme ändern</button>`:`<p>Wähle leise und ohne zu reden. Schreib dann auf, warum.</p>${WAHL.map((q,k)=>`<h3 id="w${k}">${q.h}</h3><div role="group" aria-labelledby="w${k}">${others().map(i=>`<button class="sus ${P.v[k]===i?'on':''}" aria-pressed="${P.v[k]===i}" data-v="${k}${i}">${face(i)}<span><b>${nm(i)}</b>${ROLES[i].t}</span></button>`).join('')}</div>`).join('')}<label><span>Deine Begründung</span><textarea id="why" rows="4" maxlength="400" placeholder="Ich glaube das, weil …">${esc(P.why)}</textarea></label><p class="msg" id="msg" role="status"></p><button class="go" data-cast="1">Stimme abgeben</button>`}<p class="st" data-st="1" role="status">${waitTxt()}</p>${lead('Stimmen für alle zeigen')}${extra()}${chef()}`};
const votes=()=>`<h2>So habt ihr abgestimmt</h2><p>Jeder liest jetzt reihum seine Begründung laut vor.</p>${ALLE.map(i=>{const p=pl(i);return `<div class="card man">${face(i)}<div><h3>${nm(i)}</h3>${p?.v?.length?WAHL.map((q,k)=>`<p>${q.k}: ${fn(p.v[k])}</p>`).join('')+`<p>„${esc(p.why)}“</p>`:'<p>Hat noch nicht abgestimmt.</p>'}</div></div>`}).join('')}${lead('Auflösung für alle zeigen')}${chef()}`;
/* Gastgeber */
const nameIn=(id,v,i)=>`<label><span><b>${ROLES[i].t}</b> (${W(i)?'Frau':'Mann'}), ${ROLES[i].job}</span><input id="${id}${i}" maxlength="12" placeholder="Name" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="${i<PN-1?'next':'done'}" value="${esc(v)}"></label>`;
const roleOpt=()=>`<option value="">Bitte wählen</option>${ALLE.map(i=>`<option value="${i}" ${H.hi===String(i)?'selected':''}>${esc(H.n[i].trim()||'?')}, ${ROLES[i].t}</option>`).join('')}`;
// Prüft die Namen. Ergebnis: [Meldung, betroffenes Feld] oder null
const check=a=>{const t=a.map(x=>x.trim().toLowerCase()),i=t.indexOf('');if(i>=0)return[`Es fehlt noch ein Name: ${ROLES[i].t}.`,i];const j=t.findIndex((x,k)=>t.indexOf(x)<k);if(j>=0)return[`„${a[j].trim()}“ gibt es zweimal. Schreib zum Beispiel „Anna K.“`,j];const o=t.indexOf(GAME.opfer.toLowerCase());return o>=0?[`So heißt schon das Opfer. Schreib zum Beispiel „${GAME.opfer} K.“`,o]:null};
const linkCode=(Q,i)=>enc([Q.n,Q.c,Q.seed,i,+Q.hi]),link=(Q,i)=>URL0+'#'+linkCode(Q,i);
const msg=(Q,i)=>`Hallo ${Q.s[i]}! Du bist beim Krimi „${GAME.titel}“ dabei. Das ist dein geheimer Link, bitte niemandem zeigen: ${link(Q,i)}`;
const cur=()=>code?{n:LK[0],c:LK[1],seed:LK[2],hi:String(hi),s:N}:H.q;
const cards=(Q,mit)=>ALLE.filter(i=>mit||i!==+Q.hi).map(i=>`<div class="card man">${face(i)}<div><h3>${esc(Q.s[i])}, ${ROLES[i].t}</h3>${i===+Q.hi?`<button class="mine" data-open="${i}">Mein Spiel öffnen</button>`:`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg(Q,i))}">Mit WhatsApp senden</a><button data-copy="${i}">Nachricht kopieren</button><button data-qr="${i}">QR-Code zeigen</button>`}</div></div>`).join('')+'<p class="msg" id="cm" role="status"></p>';
// QR-Code: Der weiße Rand gehört dazu, sonst erkennen ihn manche Kameras nicht
const paint=(Q,i,px)=>{const q=qrcode(0,'L');q.addData(link(Q,i));q.make();const n=q.getModuleCount(),z=Math.max(4,Math.floor(px/(n+8))),w=z*(n+8),c=document.createElement('canvas');c.width=c.height=w;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,w);x.fillStyle='#000';for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(q.isDark(r,s))x.fillRect((s+4)*z,(r+4)*z,z,z);c.setAttribute('role','img');c.setAttribute('aria-label','QR-Code mit dem Link für '+Q.s[i]);return c};
const qrZu=()=>{const d=$('qr');if(d.open)d.close()};
const qrAuf=i=>{const Q=cur(),d=$('qr'),o=ALLE.filter(x=>x!==+Q.hi),k=o.indexOf(i);d.innerHTML=`<h2>${esc(Q.s[i])}</h2><div id="qc"></div><p>Nur ${esc(Q.s[i])} darf das scannen: Kamera öffnen, auf den Code halten und den Link antippen.</p><p class="soft">Code ${k+1} von ${o.length}</p>${k<o.length-1?`<button class="go" data-qr="${o[k+1]}">Weiter: ${esc(Q.s[o[k+1]])}</button>`:''}<button class="wide" data-qrbild="${i}">Als Bild senden</button><button class="wide" data-qrzu="1">Schließen</button><p class="msg" id="qm" role="status"></p>`;if(window.qrcode)$('qc').append(paint(Q,i,1000));else $('qm').textContent='Der QR-Code konnte nicht geladen werden. Lade die Seite bitte neu.';if(!d.open)d.showModal();d.scrollTop=0};
const qrBild=async i=>{const Q=cur(),b=await new Promise(q=>paint(Q,i,1000).toBlob(q,'image/png')),f=new File([b],GAME.datei+'-'+(i+1)+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);$('qm').textContent='Das Bild ist gespeichert.'};
const chef=()=>me!==hi?'':`<details id="hp" ${P.ho?'open':''}><summary>Für den Gastgeber</summary><h3>Neu starten</h3><p>Zum Beispiel nach einem Probelauf. Alle Handys springen an den Anfang, und alles wird neu gemischt. Die Links bleiben gleich.</p><button class="go" data-fresh="1">Von vorne beginnen</button>
<h3>Namen ändern</h3><p>Das geht jederzeit. Die Links bleiben gleich.</p>${ALLE.map(i=>nameIn('r',(P.dn||N)[i],i)).join('')}<button class="wide" data-names="1">Namen für alle ändern</button><p class="msg" id="rm" role="status"></p>
<h3>Links noch einmal senden</h3>${cards(cur())}<button class="wide" data-home="1">Zur Startseite</button></details>`;
const host=()=>`<h1>${GAME.titel}</h1><p>${hostText}</p>${bad?`<div class="card"><b>${bad}</b></div>`:''}${H.q&&!H.edit?`<h2>Eure ${GAME.zahl} Links</h2><p>Schick jedem seinen eigenen Link oder lass ihn den QR-Code von deinem Handy scannen. Deinen öffnest du hier. Dort startest du auch neu oder änderst Namen, ganz ohne neue Links.</p>${cards(H.q,1)}<button class="wide" data-edit="1">Namen neu eingeben, mit neuen Links</button>`:
`<h3>Wer spielt wen?</h3><p>Du bist der Gastgeber. Trag alle ${GAME.zahl} Namen ein, auch deinen eigenen.</p>${ALLE.map(i=>nameIn('n',H.n[i],i)).join('')}<button class="q" data-clear="1">Alle Namen löschen</button><label><span>Und wer davon bist du?</span><select id="hi">${roleOpt()}</select></label>${H.q?'<p class="soft">Danach gelten nur noch die neuen Links. Schick sie wieder allen.</p>':''}<button class="go" data-make="1">Links erstellen</button><p class="msg" id="msg" role="status"></p>${H.q?'<button class="q" data-cancel="1">Abbrechen und zurück zu den Links</button>':''}`}
<details ${bad?'open':''}><summary>Ich habe einen Link bekommen, sehe aber diese Seite</summary><label><span>Füge die ganze Nachricht hier ein.</span><input id="paste" autocomplete="off"></label><button data-paste="1">Mein Spiel öffnen</button><p class="msg" id="pm" role="status"></p></details><p><a class="zur" href="../">Andere Krimis für andere Spielerzahlen</a></p>`;
/* Zustand */
const keep=()=>put(SK+code,P);
const draw=y=>{spaet=0;pic.classList.toggle('small',!!code);nav.hidden=!code;if(code){app.innerHTML=`<p id="net" class="net" role="status"></p>`+V[P.t]();netTxt();nav.innerHTML=TABS.map(t=>`<button data-tab="${t[0]}" ${P.t===t[0]?'aria-current="page"':''}>${t[1]}</button>`).join('');keep()}else{app.innerHTML=host();put(HK,H)}scrollTo(0,y||0)};
// Der Link legt Raum, Rolle und ersten Fall fest. Fallnummer g und Namen n kommen später vom Gastgeber
const setup=()=>{N=P.n;D=deal(P.c,(LK[2]+P.g*1000003)%2147483647);if(me===hi&&H.q?.seed===LK[2]){H.q.s=N;H.n=[...N];put(HK,H)}};
const frisch=()=>({v:[],why:'',note:'',ho:0,...LEER()});
const open=s=>{const o=dec(s);if(!o)return false;LK=o;code=/spiel-[a-z2-7]+/.exec(s)[0];[,,,me,hi]=o;bad='';P=Object.assign({t:'ich',step:0,ver:0,g:0,c:o[1],n:o[0],pl:{},...frisch()},get(SK+code));setup();if(location.hash!=='#'+code)history.pushState(null,'','#'+code);draw();connect(JSON.stringify(o.slice(0,3)));return true};
const heim=()=>{hangup();qrZu();code='';if(location.hash)history.pushState(null,'',location.pathname+location.search);draw()};
