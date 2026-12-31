from playwright.sync_api import sync_playwright as P
import urllib.parse as u,re,time,json,subprocess,base64
names=['Jürgen','Dr. Sabine','Uwe','Maximiliane','Karl-Heinz','Zoë'];O='http://localhost:8123/';S=O+'sechs/';BR=[390,360,320,430]
def fall(code,g=0):
    k=code.split('spiel-')[1].upper();o=json.loads(base64.b32decode(k+'='*(-len(k)%8)))
    return json.loads(subprocess.check_output(['node','-e',open('/home/claude/sechs/logik.js').read()+f";const d=deal('0',({o[2]}+{g}*1000003)%2147483647);console.log(JSON.stringify(d))"]))
def play(b,mode,hi,wahl,shots=False):
    er=[];net={'beide':"{ntfy:['%sbad','%snt'],mqtt:['ws://localhost:8124']}"%(O,O),'nur ntfy':"{ntfy:['%sbad','%snt','http://localhost:9'],mqtt:['ws://localhost:9']}"%(O,O),'nur mqtt':"{ntfy:['http://localhost:9'],mqtt:['ws://localhost:8124']}"}[mode]
    def pg():
        c=b.new_context(viewport={'width':BR[len(b.contexts)%4],'height':740},has_touch=True,is_mobile=True,device_scale_factor=2);c.add_init_script('window.KE_NET='+net);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));return g
    h=pg();h.goto(O);h.click('a.sechs');h.wait_for_selector('#n0')
    h.click('[data-make]');assert 'Heimwerker' in h.inner_text('#msg')
    for i,n in enumerate(names):h.locator(f'#n{i}').type(n);h.keyboard.press('Enter')
    h.fill('#n2','norbert');h.click('[data-make]');assert 'Opfer' in h.inner_text('#msg')
    h.fill('#n2',names[0]);h.click('[data-make]');assert 'zweimal' in h.inner_text('#msg');h.fill('#n2',names[2])
    h.reload();assert h.input_value('#n5')==names[5];h.click('[data-make]');assert 'wer du selbst' in h.inner_text('#msg')
    h.select_option('#hi',str(hi))
    if shots:h.screenshot(path='h1.png',full_page=True)
    h.click('[data-make]');L=[u.unquote(a.get_attribute('href')).split('text=')[1] for a in h.query_selector_all('a.btn')];assert len(L)==5 and all('/albatros-krimi/sechs/#spiel-' in z for z in L)
    if shots:h.screenshot(path='h2.png',full_page=True)
    h.click('[data-open]');Q=[None]*6;Q[hi]=h;rest=[i for i in range(6) if i!=hi];links=dict(zip(rest,L));late=rest[-1]
    url=lambda i:S+'#'+links[i].split('#')[1]
    for i in rest[:-1]:Q[i]=pg();Q[i].goto(url(i) if i%2 else O+'#'+links[i].split('#')[1])   # auch über die Auswahlseite
    A=lambda:[x for x in Q if x];T=lambda x:x.inner_text('main')
    for x in A():x.wait_for_selector('.net.on',timeout=15000);assert '/sechs/' in x.url;x.click('nav [data-tab=runde]')
    def bad(x):
        for z in('undefined','NaN','{','}','null','[object'):assert z not in T(x),z
    def allsee(txt,who=None):
        for x in who or A():x.wait_for_function('t=>document.querySelector("main").innerText.includes(t)',arg=txt,timeout=9000);bad(x)
    def lead():h.click('[data-lead]');assert 'ochmal tippen' in h.inner_text('[data-lead]');h.click('[data-lead]');h.wait_for_timeout(650);h.click('[data-lead]')
    for i in rest[:-1]:assert Q[i].locator('[data-lead],[data-back],[data-fresh]').count()==0
    allsee('0 von 6 sind fertig');Q[rest[0]].click('[data-ready]');allsee('1 von 6 sind fertig');Q[rest[1]].click('nav [data-tab=karte]');Q[rest[1]].click('[data-room=kel]');assert 'Rotwein' in T(Q[rest[1]])
    lead();allsee('Runde 1 von 3');Q[late]=pg();Q[late].goto(url(late));allsee('Runde 1 von 3',[Q[late]])
    lead();allsee('Die Spur vor dem Bett');h.click('[data-back]');allsee('Deine neuen Hinweise');lead();allsee('Die Spur vor dem Bett')
    d=fall(links[rest[0]]);x=Q[rest[2]];o=[i for i in range(6) if i!=rest[2]]
    x.fill('#note','Sehr verdächtig');x.select_option(f'#t{o[0]}0',str(d['X']));assert 'rot' in x.get_attribute(f'#t{o[0]}0','class')
    Q[rest[3]].click('[data-ready]');time.sleep(.4);assert x.input_value('#note')=='Sehr verdächtig';x.reload();assert x.input_value('#note')=='Sehr verdächtig' and x.input_value(f'#t{o[0]}0')==str(d['X'])
    for r in(2,3):
        if r==3:Q[rest[3]].goto('about:blank')
        w=[y for y in A() if y.url!='about:blank'];lead();allsee(f'Runde {r} von 3',w);allsee('Deine neuen',w);lead()
        if r==3:Q[rest[3]].goto(url(rest[3]))
        allsee('Das sehen jetzt alle.');assert len({re.sub(r'\s+',' ',T(y).split('Das sehen jetzt alle.')[1].split('Das machst du')[0].split('Nur für dich')[0]) for y in A()})==1
    lead();allsee('Die Abstimmung');m,f=d['m'],d['f'];nm=nf=0
    for i,x in enumerate(Q):
        x.click('[data-cast]');assert 'Es fehlt noch' in x.inner_text('#msg')
        frei=[j for j in range(6) if j not in(i,m,f)]
        a=m if (i!=m and 'm' in wahl) else frei[0];c=f if (i!=f and 'f' in wahl) else frei[1]
        x.click(f'[data-v="0{a}"]');x.click(f'[data-v="1{a}"]');assert x.locator('.sus.on').count()==1;x.click(f'[data-v="1{c}"]');x.click(f'[data-v="0{a}"]');assert x.locator('.sus.on').count()==2
        x.click('[data-cast]');assert 'Begründung' in x.inner_text('#msg');x.fill('#why',f'Grund von {names[i]} <i>')
        if shots and i==rest[0]:x.screenshot(path='v1.png',full_page=True)
        x.click('[data-cast]')
    allsee('Alle sechs sind fertig.');Q[rest[0]].click('[data-recast]');allsee('5 von 6 sind fertig');Q[rest[0]].click('[data-cast]');allsee('Alle sechs sind fertig.')
    lead();allsee('So habt ihr abgestimmt')
    for n in names:allsee(f'Grund von {n} <i>')
    lead();allsee('Was wirklich geschah');soll={'mf':'Die Nachbarn gewinnen','m':'Die Nachbarn fangen den Mörder','f':names[m]+' gewinnt','':names[m]+' und '+names[f]+' gewinnen'}[wahl];allsee(soll);allsee(names[m]+' hat Norbert getötet')
    if shots:Q[rest[0]].screenshot(path='v2.png',full_page=True)
    # Neustart, Namen ändern, Links bleiben
    h.click('#hp summary');h.click('[data-fresh]');assert 'ochmal' in h.inner_text('[data-fresh]');h.wait_for_timeout(650);h.click('[data-fresh]');allsee('Es geht von vorne los');allsee('0 von 6 sind fertig')
    h.click('#hp summary');h.fill('#r4','');h.click('[data-names]');assert 'Finanzbeamter' in h.inner_text('#rm');h.fill('#r4','Neuer Gast');h.click('[data-names]');allsee('Neuer Gast')
    L2=[u.unquote(a.get_attribute('href')).split('#')[1] for a in h.query_selector_all('#hp a.btn')];assert L2==[z.split('#')[1] for z in L]
    d2=fall(links[rest[0]],1);assert d2!=d
    for i,x in enumerate(Q):x.click('nav [data-tab=geheim]');z=T(x);assert ('Du hast Norbert getötet' in z)==(i==d2['m']) and ('Lottoschein gestohlen' in z)==(i==d2['f']);x.click('nav [data-tab=runde]')
    lead();allsee('Runde 1 von 3');lead();allsee('Die Spur vor dem Bett');assert all(x.input_value('#note')=='' for x in A())
    h.click('#hp summary');h.click('[data-home]');assert 'Eure sechs Links' in T(h) and 'Neuer Gast' in T(h);h.click('[data-edit]');h.click('[data-cancel]');h.click('[data-open]');allsee('Die Spur vor dem Bett',[h])
    h.go_back();h.wait_for_selector('text=Eure sechs Links');h.go_forward();allsee('Die Spur vor dem Bett',[h]);h.reload();allsee('Die Spur vor dem Bett',[h]);h.wait_for_selector('.net.on',timeout=15000);lead();allsee('Runde 2 von 3')
    h.goto(O);assert 'laufenden' in h.inner_text('.sechs span')
    print(mode,'| Stimmen richtig:',wahl or 'keine','| ok',er);assert not er
    for x in A():x.context.close()
with P() as p:
    b=p.chromium.launch();play(b,'beide',0,'mf',True);play(b,'nur ntfy',3,'m');play(b,'nur mqtt',5,'f');play(b,'beide',2,'')
    # Umzug des Zehners: alter Link an der alten Adresse, mit gespeichertem Spielstand
    N=['Test '+c for c in 'ABCDEFGHIJ'];c=b.new_context(viewport={'width':390,'height':800});c.add_init_script("window.KE_NET={ntfy:[],mqtt:[]}");g=c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)))
    code='spiel-'+base64.b32encode(json.dumps([N,'1',771203,3,0],separators=(',',':')).encode()).decode().lower().rstrip('=')
    g.goto(O+'?v=1#'+code);g.wait_for_selector('text=Hallo Test D!');assert '/zehn/' in g.url and code in g.url;g.click('nav [data-tab=runde]');g.goto(O+'#'+code);g.wait_for_selector('text=Gleich geht es los')
    g.goto(O+'#spiel-abc');g.wait_for_selector('text=unvollständig');g.fill('#paste','Hallo '+O+'#'+code);g.click('#auf');g.wait_for_selector('text=Gleich geht es los');g.goto(O+'sechs/#'+code);g.wait_for_selector('text=gehört zu einem anderen Krimi')
    g.goto(O+'zehn/');g.wait_for_selector('#n9');assert g.evaluate("!!window.mqtt&&!!window.qrcode");print('Umzug Zehner ok',e)
