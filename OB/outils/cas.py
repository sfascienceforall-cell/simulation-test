"""planche : cas.py <id> <largeur> <sortie> <n° de liste:valeur | n° de seg/bouton…>@t … (chaque cas remet le réglage puis avance de t secondes)"""
import sys
from lib import *; from sheet import sheet
sid=sys.argv[1]; w=int(sys.argv[2]); fs=[]
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio='studio' in sys.argv[3])
    for n,z in enumerate(sys.argv[4:]):
        r,t=z.split('@')
        for q in filter(None,r.split(',')): i,v=q.split(':'); pg.evaluate(SET,[int(i),v])
        run(pg,float(t)*1000); f=f'/tmp/cas-{n}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE)
        for x in dict.fromkeys(analyse(s)): print(z,x)
        if s['bad'] or s['nan']: print('BAD',s['bad'][:2],s['nan'][:2])
    print(errs[:3]); br.close()
sheet(fs,sys.argv[3],6)
