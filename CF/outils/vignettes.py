"""vignettes 640 × 400 au moment clé de chaque démo (canevas DPR 2)"""
from lib import *
from PIL import Image
T={'uc-c08-equilibrage-redox':(11.36,526,0),'uc-c08-nernst-deltag':(3.2,590,86),'uc-c08-dosage-redox':(9.6,556,88),'uc-c08-potentiel-membrane':(6.5,590,86)}
R='/home/claude/sim-v7-CF/universite/chimie/thumbs/'
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,w,y0) in T.items():
        cx,pg=open_page(br,sid,w,dsf=2); run(pg,(t-.3)*1000); f='/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W*400/640); print(sid,W,h,ch/2,Image.open(R+sid+'.jpg').size); im=im.crop((0,y0*2,W,y0*2+ch)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=85); L.append(im); cx.close()
    S=Image.new('RGB',(2*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%2*650,i//2*407))
    S.save('/tmp/cf-vign.png'); br.close()
