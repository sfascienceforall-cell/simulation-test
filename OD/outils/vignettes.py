"""vignettes 640 × 400 au moment clé de chaque démo (canevas DPR 2, page de 800 px, scène entière sans le bandeau) : id → (instant s, haut, hauteur du recadrage en px)"""
from lib import *
from PIL import Image
T={'cinetique':(11,88,514),'thermochimie':(13,88,514),'proprietes-colligatives':(7.6,88,308),'diagramme-phases':(7,88,514)}
R='/home/claude/sim-v7-OD/chimie/thumbs/'
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,y0,h) in T.items():
        cx,pg=open_page(br,sid,1280 if sid=='proprietes-colligatives' else 800,dsf=2); run(pg,(t-.3)*1000); f='/tmp/od/s-v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W=im.width; im=im.crop((0,(y0-4)*2,W,(y0+h+4)*2)); k=min(640/im.width,400/im.height); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); B=Image.new('RGB',(640,400),'#eff2f6'); B.paste(im,((640-im.width)//2,(400-im.height)//2)); im=B; im.save(R+sid+'.jpg',quality=86); L.append(im); cx.close()
    S=Image.new('RGB',(2*650,2*410),'#888')
    for i,im in enumerate(L): S.paste(im,(i%2*650,i//2*410))
    S.save('/tmp/od/s-vign.png'); br.close()
