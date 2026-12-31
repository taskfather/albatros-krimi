from playwright.sync_api import sync_playwright as P
import base64,json,subprocess,re
LN=['Maximilian W','Dr. Wilhelma','WWWWWWWWWWWW','Anna-Lena Mü','Karl-Heinz M','Zoë']
JS=re.search(r"JS='''(.*?)'''",open('/home/claude/neu/t3.py').read(),re.S).group(1)
def link(N,seed,i,h=0):return 'spiel-'+base64.b32encode(json.dumps([N,'0',seed,i,h],separators=(',',':'),ensure_ascii=False).encode()).decode().lower().rstrip('=')
with P() as p:
    b=p.chromium.launch();er=[];bad={}
    for w,hh in((320,568),(360,640),(390,844),(430,932),(740,360)):
        g=b.new_context(viewport={'width':w,'height':hh},has_touch=True,is_mobile=True,device_scale_factor=2).new_page();g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("window.KE_NET={ntfy:[],mqtt:[]}")
        g.route('**/*',lambda q:q.continue_() if 'localhost' in q.request.url else q.abort())
        def look(n):
            for z in g.evaluate(JS):bad.setdefault(z,[]).append((w,n))
        g.goto('http://localhost:8123/');look('Auswahl');assert g.evaluate('document.documentElement.scrollWidth')<=w
        if w==390:g.screenshot(path='auswahl.png',full_page=True)
        g.tap('a.sechs');g.wait_for_selector('#n0');look('Start')
        for i,n in enumerate(LN):g.fill(f'#n{i}',n)
        g.select_option('#hi','2');g.tap('[data-make]');look('Links');g.add_script_tag(path='/home/claude/npm/node_modules/jsqr/dist/jsQR.js')
        for n in (0,1,3,4,5):
            g.tap(f'main [data-qr="{n}"]') if n==0 else g.tap(f'#qr [data-qr="{n}"]')
            u=g.evaluate("()=>{const c=document.querySelector('#qr canvas');return jsQR(c.getContext('2d').getImageData(0,0,c.width,c.height).data,c.width,c.height)?.data}");assert u.startswith('https://taskfather.github.io/albatros-krimi/sechs/#spiel-'),u
            k=u.split('#spiel-')[1].upper();d=json.loads(base64.b32decode(k+'='*(-len(k)%8)));assert d[3]==n and d[0]==LN and d[4]==2
            look('QR');assert g.evaluate("()=>{const r=document.querySelector('#qr canvas').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}")
        with g.expect_download() as dl:g.tap('[data-qrbild]')
        assert dl.value.suggested_filename=='Sechs-Richtige-6.png';g.tap('[data-qrzu]');g.tap('[data-edit]');look('Bearbeiten')
        for seed,i in((77,0),(78,2)):
            c=link(LN,seed,i,i);g.goto(f'http://localhost:8123/sechs/?{w}{i}#{c}')
            for t in('ich','leute','fall','karte','geheim','runde'):
                g.tap(f'nav [data-tab={t}]');look(t)
                if w==390 and i==2:g.evaluate("nav.style.position='static'");g.screenshot(path=f'l_{t}.png',full_page=True);g.evaluate("nav.style.position=''")
            for st in range(1,10):
                g.evaluate("([c,s])=>{const k='sechs-'+c,o=JSON.parse(localStorage.getItem(k));o.step=s;o.t='runde';o.ho=1;o.to=1;for(let i=0;i<6;i++){o.pl[i]={g:0,n:1,ready:s,v:[(i+1)%6,(i+2)%6],why:'Weil W'+'w'.repeat(60)};o.tab[i]=['0','5','3']}localStorage.setItem(k,JSON.stringify(o))}",[c,st]);g.reload();look(st)
                if w==390 and i==2:g.evaluate("document.getElementById('hp')&&(document.getElementById('hp').open=false);nav.style.display='none'");g.screenshot(path=f'l_s{st}.png',full_page=True)
        g.context.close()
    for k,v in bad.items():print(k,v[:4],len(v))
    print('Auffälligkeiten',len(bad),er)
