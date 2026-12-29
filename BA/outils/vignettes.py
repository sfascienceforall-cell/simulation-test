"""vignettes au moment clé (canevas DPR 2) ; (instant, décalage vertical en px)"""
from lib import *
from PIL import Image
R='/home/claude/sim-v7-BA/universite/biologie/thumbs/'
T={IDS[0]:(6.4,81),IDS[1]:(12.6,86,600),IDS[2]:(7.9,86),IDS[3]:(9.2,97),IDS[4]:(23.6,150)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,V in T.items():
        t,y0=V[:2]; cx,pg=open_page(br,sid,1280 if len(V)>2 else 538,dsf=2); run(pg,(t-.3)*1000); f='/tmp/ba/vg.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W*400/640); im=im.crop((0,y0*2,W,y0*2+ch)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=86); print(sid,im.size); L.append(im); cx.close()
    S=Image.new('RGB',(3*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%3*650,i//3*407))
    S.save('/tmp/ba/vign.png'); br.close()
