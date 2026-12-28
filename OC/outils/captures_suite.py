"""captures v1 : planches aux instants clés (538 px, studio, 390, 360), pages entières 1280, 390 et 360, planche du lot ; python3 captures_suite.py [sortie] [ids]"""
import sys
from lib import *; from sheet import sheet
OUT=sys.argv[1]+'/' if len(sys.argv)>1 else '/home/claude/vague7/OC/v2/'
T={'configuration-electronique':(0.5,2.9,5.2,7.2,10.8,12.6,15.4,17.4,21.8,22.8,24.8,27.8),
 'tendances-periodiques':(0.8,4.4,8.6,10.2,14.0,16.6,18.2,20.2,22.0,24.4,26.0,28.2),
 'nomenclature-organique':(0.7,3.1,5.2,7.4,9.0,10.7,11.4,15.4,18.0,20.0,28.2,31.2),
 'isomerie-constitution':(0.5,1.6,3.4,5.1,7.4,9.0,12.2,14.1,16.6,18.6,21.0,23.0,25.4,27.6)}
ids=sys.argv[2].split(',') if len(sys.argv)>2 else IDS
with sync_playwright() as p:
    br=p.chromium.launch(); lot=[]
    for sid in ids:
        for nom,w,st,dpr in (('538',538,False,2),('studio',538,True,1.5),('390',390,False,1.5),('360',360,False,1.5)):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=dpr,studio=st); t0=.3; fs=[]; L=T[sid]
            for t in L:
                run(pg,(t-t0)*1000,50); t0=t; f=f'/tmp/_oc-{sid}-{nom}-{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f'{OUT}{sid}-{nom}.png',6 if len(L)<13 else 7); print(sid,nom,errs[:2],flush=True); cx.close()
            if nom=='538': lot+=[fs[{'configuration-electronique':2,'tendances-periodiques':2,'nomenclature-organique':3,'isomerie-constitution':2}[sid]],fs[7],fs[-1]]
        for w in (1280,390,360):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False); pg.wait_for_timeout(3500); pg.screenshot(path=f'{OUT}{sid}-page-{w}.png',full_page=True); print(sid,'page',w,pg.evaluate('[document.documentElement.scrollWidth,innerWidth]'),errs[:2],flush=True); cx.close()
    if len(ids)==4: sheet(lot,OUT+'planche-lot.png',6)
    br.close()
