"""captures de la version : suite de la démo (538 px, DPR 2), studio, 390 et 360 px"""
import sys
from lib import *; from sheet import sheet
OUT=sys.argv[1].rstrip('/')+'/'; import os; os.makedirs(OUT,exist_ok=True)
T={IDS[0]:(1.6,3.8,11.5,16.2,19.5,23.6),IDS[1]:(1.6,4.8,9,18.5,22,26,29.5),IDS[2]:(1.2,6.2,14.6,19,25.5,29),IDS[3]:(1.4,5.5,10.4,13.2,18.6,22,25.6,28.4,30.8),IDS[4]:(3.4,7.6,11.4,13.6,16.2,20.6,23.6,26.6,30),IDS[5]:(1.4,5,8.6,14.5,17.8,22.6,25.6,29)}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in (sys.argv[2].split(',') if len(sys.argv)>2 else IDS):
        for w,st,nm in ((538,False,'suite'),(538,True,'studio'),(390,False,'390'),(360,False,'360')):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in T[sid]: run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{nm}-{t:04.1f}s.png" if nm in('suite','studio') else f'/home/claude/vague7/SB/tmp/_c{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nm}.png",len(fs)); print(sid,nm,errs[:2],flush=True); cx.close()
    br.close()
