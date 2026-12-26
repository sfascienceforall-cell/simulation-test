"""seconde moitié des démos (538 px, DPR 2) et studio (538 px), avec la vraie police"""
from lib import *; from sheet import sheet
from PIL import Image
OUT='/home/claude/vague7/CG/v1/'
T={'uc-c08-equilibrage-redox':(9.5,14.5,30),'uc-c08-nernst-deltag':(9,14.5,21),'uc-c08-dosage-redox':(8.8,17.5,29.5),'uc-c08-potentiel-membrane':(7.4,14,20.5)}
S={'uc-c08-equilibrage-redox':(9.4,13.5),'uc-c08-nernst-deltag':(3,12),'uc-c08-dosage-redox':(4,9.5),'uc-c08-potentiel-membrane':(7.4,14)}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        for st,L in ((False,T[sid]),(True,S[sid])):
            errs=[]; cx,pg=open_page(br,sid,538,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in L:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{'studio' if st else '538'}-{t:04.1f}s.png"; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{'studio' if st else 'suite'}.png",len(fs)); print(sid,st,errs[:2]); cx.close()
    br.close()
