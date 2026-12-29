"""captures de la version : suite de la démo (538 px, DPR 2), studio, 390 et 360 px"""
import sys
from lib import *; from sheet import sheet
OUT=sys.argv[1].rstrip('/')+'/'; import os; os.makedirs(OUT,exist_ok=True)
T={IDS[0]:(1.2,4.5,8.7,12.5,16.5,21,26),IDS[1]:(1.5,6.3,11,16.6,22.7,28.5),IDS[2]:(0.6,4.8,7.6,10.4,17.5,28),IDS[3]:(1.2,7,12.5,16.5,20.2,25),IDS[4]:(1.2,8,10.9,13.5,18,27)}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in (sys.argv[2].split(',') if len(sys.argv)>2 else IDS):
        for w,st,nm in ((538,False,'suite'),(538,True,'studio'),(390,False,'390'),(360,False,'360')):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in T[sid]: run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{nm}-{t:04.1f}s.png" if nm in('suite','studio') else f'/tmp/_c{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nm}.png",len(fs)); print(sid,nm,errs[:2],flush=True); cx.close()
    br.close()
