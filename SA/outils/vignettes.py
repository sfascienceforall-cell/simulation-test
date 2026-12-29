"""vignettes 640 × 400 au moment clé de chaque démo (canevas DPR 2) ; (instant, largeur de page, décalage vertical en px)"""
from lib import *
from PIL import Image
R='/home/claude/sim-v7-SA/universite/statistique/thumbs/'
T={IDS[0]:(8.7,1280,266),IDS[1]:(16.6,1280,88),IDS[2]:(28,1280,92),IDS[3]:(11.1,1280,90),IDS[4]:(13.5,1280,90)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,w,y0) in T.items():
        cx,pg=open_page(br,sid,w,dsf=2); run(pg,(t-.3)*1000); f='/tmp/_mdv.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W*400/640); old=Image.open(R+sid+'.jpg').size; im=im.crop((0,y0*2,W,y0*2+ch)).resize(old,Image.LANCZOS) if abs(old[0]/old[1]-1.6)<.02 else im.crop((0,y0*2,W,y0*2+ch)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=85); print(sid,old,im.size); L.append(im); cx.close()
    S=Image.new('RGB',(3*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%3*650,i//3*407))
    S.save('/tmp/sa-vign.png'); br.close()
