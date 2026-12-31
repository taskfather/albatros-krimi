# Alle sechs Sichten, alle Seiten und Schritte, viele Fälle: Texte vollständig, Wahrheit und Lüge passen zur Logik, Lesezeit
from playwright.sync_api import sync_playwright as P
import base64,json,subprocess,re
N=['Jürgen','Dr. Sabine','Uwe <b>','Maximiliane','Karl-Heinz','Zoë'];ORT=['in der Stube','in der Küche','im Keller','im Schuppen','im Bad','auf dem Dachboden','in Norberts Kammer'];Z=['22 Uhr','22:30 Uhr','23 Uhr']
def link(N,seed,i,h=0):return 'spiel-'+base64.b32encode(json.dumps([N,'0',seed,i,h],separators=(',',':'),ensure_ascii=False).encode()).decode().lower().rstrip('=')
SE=list(range(1,13))
DD=json.loads(subprocess.check_output(['node','-e',open('logik.js').read()+f";console.log(JSON.stringify({SE}.map(s=>{{const d=deal('0',s);return{{...d,l:ALLE.map(i=>[0,1,2].map(t=>luegt(d,i,t))),sg:ALLE.map(i=>[0,1,2].map(t=>sagt(d,i,t)))}}}})))"]))
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("window.KE_NET={ntfy:[],mqtt:[]}")
    g.route('**/*',lambda q:q.continue_() if 'localhost' in q.request.url else q.abort())
    words=[];rund=[];T=lambda:re.sub(r'\n+','\n',g.inner_text('main'));luegen=0
    def ok(x,w):
        for z in('undefined','NaN','{','}','null','[object','  ,','..','„„','Yacht','Viktor','Hoodie'):assert z not in x.replace('…',''),(z,w,x[max(0,x.find(z)-80):x.find(z)+60])
    for seed,d in zip(SE,DD):
        pub={}
        for i in range(6):
            c=link(N,seed,i,(i+1)%6);g.goto(f'http://localhost:8123/sechs/?{seed}{i}#{c}');n=0
            for t in('ich','leute','fall','karte','geheim'):
                g.click(f'nav [data-tab={t}]');x=T();ok(x,(seed,i,t));n+=len(re.sub(r'<svg.*?</svg>','',g.evaluate("(()=>{const m=document.querySelector('main').cloneNode(true);m.querySelectorAll('svg,.net,button').forEach(e=>e.remove());return m.innerText})()")).split())
                if t=='leute':assert g.locator('.card.man').count()==5
            m,f=i==d['m'],i==d['f'];assert ('Du bist unschuldig' in x)==(not m and not f) and ('Du hast Norbert getötet' in x)==m and ('Lottoschein gestohlen' in x)==f
            for t in range(3):
                seg=x.split('Wo du wirklich warst')[1].split('\n'+Z[t]+'\n')[1].split('Uhr\n')[0] if t<2 else x.split('\n'+Z[2]+'\n')[1].split('Die Tipps')[0]
                assert ('Du warst '+ORT[d['pos'][t][i]]) in seg,(seed,i,t,seg);assert ('Hier lügst du' in seg)==d['l'][i][t] and ('Sag die Wahrheit' in seg)==(not d['l'][i][t]);luegen+=d['l'][i][t]
            words.append(n)
            for st in range(1,10):
                g.evaluate("([c,s])=>{const k='sechs-'+c,o=JSON.parse(localStorage.getItem(k));o.step=s;o.t='runde';localStorage.setItem(k,JSON.stringify(o))}",[c,st]);g.reload();x=T();ok(x,(seed,i,st))
                if st<7:
                    r=(st-1)//2;a=d['sg'][i][r];s=f"Um {Z[r]} war ich {ORT[a['r']]} und habe";assert s in x,(seed,i,st,s)
                    if st%2:
                        assert ('Hier lügst du' in x)==d['l'][i][r];da=[j for j in range(6) if j!=i and d['pos'][r][j]==d['pos'][r][i]]
                        for j in range(6):
                            if j!=i:assert (N[j]+' war auch '+ORT[d['pos'][r][i]] in x)==(j in da and d['pos'][r][i]!=6),(seed,i,j,r)
                        tip=x.split('Tipp: „Um')[1].split('“')[0]
                        for j in range(6):
                            if j!=i:assert (N[j] in tip)==(j in a['w'])
                        rund.append(len(x.split('Ich habe alles')[0].split()))
                    else:
                        q=re.sub(r'\s+',' ',x.split('Die Spur\n')[1].split('Nur für dich')[0].split('Das machst du')[0]);assert pub.setdefault(st,q)==q
                        assert ORT[[d['X'],d['Z'],d['Y']][r]] in q and x.count('Das Duell:')==1 and ('Streit unter Nachbarn' in x)==(r==1)
                        assert ('Ein Fund ist von dir' in x)==(d['s'][i]==r) and ('Du stehst im Kassabuch' in x)==(i in d['buch'][2*r:2*r+2])
                        assert g.locator('#td select').count()==15
                if st==9:assert N[d['m']]+' hat Norbert getötet' in x and N[d['f']]+' hat den Lottoschein gestohlen' in x
    print('Fälle',len(SE),'| Wörter vor dem Start min',min(words),'max',max(words),'Ø',sum(words)//len(words),'| Wörter Hinweise je Runde Ø',sum(rund)//len(rund),'| Lügen über Uhrzeiten je Spiel',luegen/len(SE),er)
