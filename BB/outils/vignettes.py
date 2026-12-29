"""vignettes au moment clé (canevas DPR 2) ; (instant, décalage vertical en px)"""
from lib import *
from PIL import Image
R='/home/claude/sim-v7-BB/universite/biologie/thumbs/'
T={IDS[0]:(30.4,84),IDS[1]:(2.9,92),IDS[2]:(10,92),IDS[3]:(9.6,92)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,y0) in T.items():
        cx,pg=open_page(br,sid,538,dsf=2); run(pg,(t-.3)*1000); f='/tmp/bb/vg.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W*400/640); im=im.crop((0,y0*2,W,y0*2+ch)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=86); print(sid,im.size); L.append(im); cx.close()
    S=Image.new('RGB',(2*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%2*650,i//2*407))
    S.save('/tmp/bb/vign.png'); br.close()
