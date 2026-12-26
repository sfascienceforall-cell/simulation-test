"""vignettes 640 × 397 au moment clé de chaque démo : canevas à 538 px (DPR 2), bandeau du haut et scène, posés sur le fond du labo"""
from lib import *
from PIL import Image
import sys
T={'uc-c06-complexation':5.6,'uc-c06-ice-kc-kp':16.6,'uc-c06-precipitation':4.9,'uc-c06-solubilite-ph':7.3,'uc-c06-vant-hoff':8.2,'uc-L12-dilution-particules':20,'uc-L12-echelle-ph':12}
# largeur de la fenêtre et haut du cadre (px du canevas) : la vignette s'arrête au bord d'une carte
CUT={'uc-c06-complexation':(706,0),'uc-c06-ice-kc-kp':(640,0),'uc-c06-precipitation':(672,84),'uc-c06-solubilite-ph':(706,0),'uc-c06-vant-hoff':(654,0),'uc-L12-dilution-particules':(676,84),'uc-L12-echelle-ph':(562,0)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,t in T.items():
        cx,pg=open_page(br,sid,CUT[sid][0],dsf=2); run(pg,(t-.3)*1000); f='/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); w,h=im.size; ch=round(w*397/640); y0=CUT[sid][1]*2; im=im.crop((0,y0,w,y0+ch)).resize((640,397),Image.LANCZOS)
        im.save(f'/home/claude/sim-v7-CD/universite/chimie/thumbs/{sid}.jpg',quality=84); L.append(im); print(sid,w,h,ch); cx.close()
    S=Image.new('RGB',(4*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%4*650,i//4*407))
    S.save('/tmp/v2/vign.png'); br.close()
