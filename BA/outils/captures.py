"""captures de la version : instants clés à 538 px (DPR 2), studio 538, 390 et 360 px : captures.py <dossier de sortie>"""
import sys, os
from lib import *; from sheet import sheet
OUT=sys.argv[1].rstrip('/')+'/'; os.makedirs(OUT,exist_ok=True)
T={IDS[0]:(1.3,3.1,6.4,9.5,11.5,14.8,16.5,18.8,20.6,22.4,25.5),IDS[1]:(0.9,3,4.7,8.6,9.8,12.6,13.6,18,20,23.2,26.5),IDS[2]:(1.2,3.2,7,7.9,8.8,9.7,11.5,14.4,16.6,19.8,21,23.2,25,28.6),IDS[3]:(0.9,2.2,4.6,7,9.2,12.6,15.6,19.2,22,26.4,29),IDS[4]:(1.4,2.4,3.6,5.2,6.4,9.6,12,14.6,18.6,20.6,24,27)}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in (sys.argv[2].split(',') if len(sys.argv)>2 else IDS):
        for w,st,nm in ((538,False,'538'),(538,True,'studio'),(390,False,'390'),(360,False,'360')):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in T[sid]: run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{t:04.1f}s.png" if nm=='538' else f'/tmp/ba/_c{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f"{OUT}{sid}-{nm}.png",len(fs) if len(fs)<7 else -(-len(fs)//2)); print(sid,nm,errs[:2],flush=True); cx.close()
        for w in (1280,390):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False); pg.wait_for_timeout(3500); pg.screenshot(path=f'{OUT}{sid}-page-{w}.png',full_page=True); cx.close()
    br.close()
from PIL import Image
if not all(os.path.exists(f'{OUT}{s}-538.png') for s in IDS): sys.exit(0)
L=[Image.open(f'{OUT}{s}-538.png').convert('RGB') for s in IDS]; W=2000; L=[i.resize((W,round(i.height*W/i.width))) for i in L]; S=Image.new('RGB',(W,sum(i.height+10 for i in L)),'#fff'); y=0
for i in L: S.paste(i,(0,y)); y+=i.height+10
S.save(OUT+'planche-lot.png'); print(S.size)
