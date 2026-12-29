"""captures v2 : 538 px (DPR 2), studio, 390 et 360 px, planche du lot ; python3 captures_v1.py [ids]"""
import sys
from lib import *; from sheet import sheet
OUT='/home/claude/vague7/OD/v2/'
T={'cinetique':(1,4.5,7,9,11,13.5,16,17.5,22.5,27,30.5),'thermochimie':(1,2.5,4.6,6.4,8.6,10.8,13.5,17,20,22.8,26.5),'proprietes-colligatives':(.9,3,5.6,8,10,12.5,16.1,17,19.2,22,25),'diagramme-phases':(.9,2.7,4.8,7,8.9,10.2,13,14.2,16.5,19,22.5,24.3)}
ids=sys.argv[1].split(',') if len(sys.argv)>1 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for nom,w,st,dpr in (('538',538,False,2),('studio',538,True,2),('390',390,False,1.5),('360',360,False,1.5)):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=dpr,studio=st); t0=.3; fs=[]
            for t in T[sid]:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{t:04.1f}s.png" if nom=='538' else f'/tmp/od/s-c-{nom}-{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nom}.png",4 if nom in('538','studio') else 6); print(sid,nom,errs[:2],flush=True); cx.close()
    br.close()
from PIL import Image
S=[Image.open(f'{OUT}{s}-538.png') for s in IDS]; w=max(i.width for i in S); P=Image.new('RGB',(w,sum(i.height for i in S)),'#888'); y=0
for i in S: P.paste(i,(0,y)); y+=i.height
P.resize((P.width//2,P.height//2),Image.LANCZOS).save(OUT+'planche-lot.png')
