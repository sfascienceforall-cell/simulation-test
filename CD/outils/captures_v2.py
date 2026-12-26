"""seconde moitié des démos (538 px, DPR 2) et studio (538 px), avec la vraie police"""
from lib import *; from sheet import sheet
from PIL import Image
OUT='/home/claude/vague7/CD/v3/'
T={'uc-c06-complexation':(14.5,18,22),'uc-c06-ice-kc-kp':(16.2,19.5,22.5),'uc-c06-precipitation':(6.3,18.5,23),'uc-c06-solubilite-ph':(14.5,17,22),'uc-c06-vant-hoff':(19,23.5,28.5),'uc-L12-dilution-particules':(14.5,17,21),'uc-L12-echelle-ph':(14.4,18.5,21.2)}
S={'uc-c06-complexation':(6,21),'uc-c06-ice-kc-kp':(3.3,22.5),'uc-c06-precipitation':(4.9,12),'uc-c06-solubilite-ph':(7.3,10),'uc-c06-vant-hoff':(6,13),'uc-L12-dilution-particules':(3.2,20),'uc-L12-echelle-ph':(12,16)}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        for st,L in ((False,T[sid]),(True,S[sid])):
            errs=[]; cx,pg=open_page(br,sid,538,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in L:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{'studio' if st else '538'}-{t:04.1f}s.png"; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{'studio' if st else 'suite'}.png",len(fs)); print(sid,st,errs[:2]); cx.close()
    br.close()
