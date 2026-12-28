"""captures v3 : seconde moitié des démos (538 px, DPR 2), studio (page de 538 px, DPR 2), téléphones 390 et 360 px (DPR 1,5) ; python3 captures_suite.py [ids]"""
import sys
from lib import *; from sheet import sheet
OUT='/home/claude/vague7/CH/v3/'
T={'uc-c10-alcools-reactivite':(7.1,8.9,15.7,19.5),'uc-c10-acidite-carboxylique':(15.2,18,20.6,28.5),'uc-c10-esterification-equilibre':(9,15.8,23,30),'uc-c10-reactivite-carbonyles':(10.6,20.2,26.4,31),'uc-c10-liaison-peptidique':(8.9,13.8,17.8,23.5)}
S={'uc-c10-alcools-reactivite':(0.9,2.5,7,17.8),'uc-c10-acidite-carboxylique':(0.9,4.6,20.2,28.5),'uc-c10-esterification-equilibre':(0.9,3.6,5.8,13.6),'uc-c10-reactivite-carbonyles':(3.4,11.4,20.2,23),'uc-c10-liaison-peptidique':(3,8.9,13.8,23.5)}
F={'uc-c10-alcools-reactivite':(0.9,2.5,7,8.9,13,15.7,17.8,25),'uc-c10-acidite-carboxylique':(0.9,2.4,4.6,7,13.2,20.4,22,28.5),'uc-c10-esterification-equilibre':(0.9,2.1,3.6,5.8,9,13.6,23,30),'uc-c10-reactivite-carbonyles':(0.9,3.4,8.5,11.6,20.2,23,26.4,31),'uc-c10-liaison-peptidique':(0.9,3,6,8.9,12,13.8,17.8,23.5)}
ids=sys.argv[1].split(',') if len(sys.argv)>1 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for nom,w,st,L,dpr,garde in (('suite',538,False,T[sid],2,True),('studio',538,True,S[sid],2,True),('390',390,False,F[sid],1.5,False),('360',360,False,F[sid],1.5,False)):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=dpr,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in L:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{'studio' if st else '538'}-{t:04.1f}s.png" if garde else f'/tmp/ch/_{nom}-{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nom}.png",4); print(sid,nom,errs[:2],flush=True); cx.close()
    br.close()
