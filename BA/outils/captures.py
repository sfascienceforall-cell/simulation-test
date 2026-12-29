"""captures de la version : instants clés à 538 px (DPR 2), studio 538, 390 et 360 px : captures.py <dossier de sortie>"""
import sys, os
from lib import *; from sheet import sheet
OUT=sys.argv[1].rstrip('/')+'/'; os.makedirs(OUT,exist_ok=True)
T={IDS[0]:(1.3,3.1,6.4,10.5,13.5,16.4,18.8,23.6,28),IDS[1]:(0.9,3,5.5,8.6,10.2,12.4,14.2,17.2,20.6,27),IDS[2]:(1.2,4,8.2,11.4,16,21.2,24.9,29),IDS[3]:(1.2,3,5,7.2,9.4,12.4,15.6,19.2,22.6,29),IDS[4]:(1.2,2.3,3.6,5.3,8.4,12,14.8,19.8,21.8,25,28.5)}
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
L=[Image.open(f'{OUT}{s}-538.png').convert('RGB') for s in IDS]; W=2000; L=[i.resize((W,round(i.height*W/i.width))) for i in L]; S=Image.new('RGB',(W,sum(i.height+10 for i in L)),'#fff'); y=0
for i in L: S.paste(i,(0,y)); y+=i.height+10
S.save(OUT+'planche-lot.png'); print(S.size)
