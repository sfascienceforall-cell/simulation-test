"""vignettes 640 × 400 au moment clé de chaque démo (canevas DPR 2) ; (instant, haut et bas de la zone montrée, en px du canevas), centrée sur le fond clair"""
from lib import *
from PIL import Image
R='/home/claude/sim-v7-SB/universite/statistique/thumbs/'
T={IDS[0]:(19.5,332,616),IDS[1]:(9.8,84,402),IDS[2]:(14.8,84,406),IDS[3]:(18.6,84,398),IDS[4]:(16.2,330,616),IDS[5]:(14.6,232,612)}
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid,(t,a,b) in T.items():
        cx,pg=open_page(br,sid,1280,dsf=2); run(pg,(t-.3)*1000); f='/home/claude/vague7/SB/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; im=im.crop((0,a*2,W,min(h,b*2))); k=min(640/im.width,400/im.height); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); S=Image.new('RGB',(640,400),im.getpixel((3,im.height//2))); S.paste(im,((640-im.width)//2,(400-im.height)//2)); S.save(R+sid+'.jpg',quality=86); print(sid,S.size); L.append(S); cx.close()
    S=Image.new('RGB',(3*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%3*650,i//3*407))
    S.save('/home/claude/vague7/SB/tmp/vign.png'); br.close()
