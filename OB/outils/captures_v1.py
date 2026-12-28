"""captures : python3 captures_v1.py <dossier> [ids] : 538 px (DPR 2) aux instants clés de la démo, studio 538, téléphones 390 et 360 px, planche du lot"""
import sys
from lib import *; from sheet import sheet
from PIL import Image
OUT=sys.argv[1].rstrip('/')+'/'; ids=sys.argv[2].split(',') if len(sys.argv)>2 else IDS
T={'aromaticite':(0.7,2.5,5.6,8.6,10.8,13.2,15.2,17.2,19.0,21.4,25.0,30),'effets-electroniques':(0.8,3.0,4.4,7.6,9.2,12.2,16.6,18.2,19.6,21.2,24.6,28.6),'conformations':(0.8,3.2,5.2,8.0,10.8,13.4,15.0,17.2,18.8,19.8,20.8,24.4),'substitution-elimination':(0.9,2.6,4.2,6.4,9.6,11.1,12.6,14.8,18.6,20.0,23.6,31.0),'carbonyles-derives':(0.8,2.9,4.6,6.4,8.4,10.4,13.4,16.4,19.6,22.4,25.0,28)}
def serie(br,sid,w,studio,L,dpr,garde):
    errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=dpr,studio=studio); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
    for t in L:
        run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-538-{t:04.1f}s.png" if garde else f'/tmp/ob/_{sid}-{w}{studio}-{t}.png'; shot(pg,f); fs.append(f)
    cx.close(); return fs,[e for e in errs if 'willRead' not in e]
with sync_playwright() as p:
    br=p.chromium.launch(); P=[]
    for sid in ids:
        L=T[sid]
        for nom,w,st,dpr in (('538',538,False,2),('studio',538,True,1.5),('390',390,False,1.5),('360',360,False,1.5)):
            fs,e=serie(br,sid,w,st,L,dpr,nom=='538'); sheet(fs,f"{OUT}{sid}-{nom}.png",6); print(sid,nom,e[:2],flush=True)
            if nom=='538': P.append(fs)
    br.close()
if len(ids)==len(IDS):
    W=300; ims=[[Image.open(f).convert('RGB') for f in fs[1::2]] for fs in P]; h=round(ims[0][0].height*W/ims[0][0].width); S=Image.new('RGB',(6*(W+8),len(ims)*(h+8)),'#888')
    for r,row in enumerate(ims):
        for c,i in enumerate(row): S.paste(i.resize((W,h)),(c*(W+8),r*(h+8)))
    S.save(OUT+'planche-lot.png')
