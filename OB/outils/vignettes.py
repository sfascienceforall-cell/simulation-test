"""vignettes 640 × 400 au moment clé de chaque scène (canevas DPR 2, page de 1280 px)"""
from lib import *
from PIL import Image
T={'aromaticite':13.0,'effets-electroniques':12.0,'conformations':8.0,'substitution-elimination':4.3,'carbonyles-derives':4.6}
R='/home/claude/sim-v7-OB/chimie/thumbs/'
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,t in T.items():
        cx,pg=open_page(br,sid,1280,dsf=2); run(pg,(t-.3)*1000); f='/tmp/ob/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; cw=round(313*2*1.6); x0=(W-cw)//2; im=im.crop((x0,86*2,x0+cw,86*2+626)).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=85); L.append(im); print(sid,W,h); cx.close()
    S=Image.new('RGB',(3*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%3*650,i//3*407))
    S.save('/tmp/ob/vign.png'); br.close()
