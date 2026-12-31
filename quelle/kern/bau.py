#!/usr/bin/env python3
"""Baut eine Version: python3 bau.py sechs   ->  site/sechs/index.html (alles in einer Datei)"""
import sys,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));v=sys.argv[1];ziel=os.path.join(R,'site' if os.path.isdir(R+'/site') else '..',v)
L=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
# Der Zehner ist älter und bringt seine Technik selbst mit
c=''.join(L(v+'/'+f) for f in('story.js','app.js','sync.js','events.js')) if v=='zehn' else L(v+'/logik.js')+L(v+'/story.js')+L('kern/kern.js')+L(v+'/app.js')+L('kern/verbindung.js')+L('kern/bedienung.js')
open('/tmp/alles.js','w').write('{\n'+c+'}\n');subprocess.check_call(['node','--check','/tmp/alles.js'])
os.makedirs(ziel,exist_ok=True)
open(ziel+'/index.html','w',encoding='utf-8').write(L(v+'/page.html').replace('/*GRUND*/',L('kern/grund.css')).replace('/*CODE*/',c.replace('</script','<\\/script')))
print('gebaut:',ziel,len(c)//1024,'KB')
