"""vignettes 640 × 400 au moment clé de chaque scène (canevas DPR 2) : id → (instant s, largeur de page, haut du recadrage en px du canevas)"""
from lib import *
from PIL import Image
T={'configuration-electronique':(17.4,1280,4),'tendances-periodiques':(20.2,1280,84),'nomenclature-organique':(15.4,1280,4),'isomerie-constitution':(12.4,1280,4)}
R='/home/claude/sim-v7-OC/chimie/thumbs/'
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,w,y0) in T.items():
        cx,pg=open_page(br,sid,w,dsf=2); run(pg,(t-.3)*1000); f='/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W/1.6); y=min(y0*2,h-ch); im=im.crop((0,y,W,y+ch)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=86); L.append(im); cx.close()
    S=Image.new('RGB',(2*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%2*650,i//2*407))
    S.save('/tmp/vign.png'); br.close()
