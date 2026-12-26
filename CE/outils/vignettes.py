"""vignettes 640 × 400 (format du cours) au moment clé de chaque démo : bandeau et scène, canevas en DPR 2"""
from lib import *
from PIL import Image
T={'uc-c07-vitesses-initiales':(8.8,322),'uc-c07-arrhenius-lineaire':(3.4,348),'uc-c07-pharmacocinetique':(9.4,346),'uc-c07-michaelis-menten':(4.8,344),'uc-L08-cryoscopie':(7.6,356)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,h) in T.items():
        W=round(h*1.6); vw=W+66
        cx,pg=open_page(br,sid,vw,dsf=2); w=pg.evaluate("document.querySelector('.simhost canvas').clientWidth")
        if w!=W: pg.set_viewport_size({'width':vw+W-w,'height':1000}); run(pg,60)
        run(pg,(t-.36)*1000); f='/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); w,hh=im.size; im=im.crop((0,0,w,round(w*400/640))).resize((640,400),Image.LANCZOS)
        im.save(f'/home/claude/sim-v7-CE/universite/chimie/thumbs/{sid}.jpg',quality=84); L.append(im); print(sid,w,W); cx.close()
    S=Image.new('RGB',(3*650,2*410),'#888')
    for i,im in enumerate(L): S.paste(im,(i%3*650,i//3*410))
    S.save('/tmp/vign.png'); br.close()
