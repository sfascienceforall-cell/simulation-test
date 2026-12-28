"""captures v2 : 538 px (DPR 2), studio, 390 et 360 px, planche du lot ; python3 captures_v2.py [ids]"""
import sys
from lib import *; from sheet import sheet
OUT='/home/claude/vague7/OA/v2/'
T={'ph-metre':(1.2,2.4,3.9,7,12,15.2,18.8,21.5),'predominance-pi':(1.2,3.1,5.2,8,11.6,16.3,18,23,28.5),'stoechiometrie-labo':(1.8,7,10,12.4,14.4,16.8,18.2,19,20.2,22.4,26,29),'le-chatelier':(0.8,3.4,5,6.6,9.6,12.9,15.4,19.6,22.5)}
ids=sys.argv[1].split(',') if len(sys.argv)>1 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for nom,w,st,dpr in (('538',538,False,2),('studio',538,True,2),('390',390,False,1.5),('360',360,False,1.5)):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=dpr,studio=st); t0=.3; fs=[]
            for t in T[sid]:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{t:04.1f}s.png" if nom=='538' else f'/tmp/oa-c-{nom}-{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nom}.png",(len(fs)+1)//2 if len(fs)>9 else 5 if len(fs)>8 else 4); print(sid,nom,errs[:2],flush=True); cx.close()
    br.close()
from PIL import Image
S=[Image.open(f'{OUT}{s}-538.png') for s in IDS]; w=max(i.width for i in S); P=Image.new('RGB',(w,sum(i.height for i in S)),'#888'); y=0
for i in S: P.paste(i,(0,y)); y+=i.height
P.resize((P.width//2,P.height//2),Image.LANCZOS).save(OUT+'planche-lot.png')
