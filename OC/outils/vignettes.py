"""vignettes 640 × 400 au moment clé de chaque scène (canevas DPR 2) : id → (instant s, largeur de page, haut du recadrage en px du canevas) ; vignettes.py [ids] [sortie].
isomérie : molécule et liste des sept C₄H₁₀O (réglage libre : on touche chaque ligne), page de 818 px (une colonne), cartes entières, fond prolongé sur les côtés"""
import sys
from lib import *
from PIL import Image
T={'configuration-electronique':(17.4,1280,4),'tendances-periodiques':(20.2,1280,84),'nomenclature-organique':(15.4,1280,4),'isomerie-constitution':(0,818,87)}
ids=sys.argv[1].split(',') if len(sys.argv)>1 else IDS; R=sys.argv[2]+'/' if len(sys.argv)>2 else '/home/claude/sim-v7-OC/chimie/thumbs/'
EV="""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};for(const k of ['down','up'])c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}"""
with sync_playwright() as p:
    br=p.chromium.launch(); L=[]
    for sid in ids:
        t,w,y0=T[sid]; cx,pg=open_page(br,sid,w,dsf=2)
        if t: run(pg,(t-.3)*1000)
        else:
            pg.evaluate("()=>[...document.querySelectorAll('.simhost .seg button')][1].click()"); run(pg,4500); hr=(602-388-34)/7
            for i in (1,2,3,4,5,6,0): pg.evaluate(EV,[200,388+28+hr*(i+.5)]); run(pg,4800)
        f='/tmp/_v.png'; shot(pg,f); im=Image.open(f).convert('RGB'); W,h=im.size; ch=round(W/1.6); y=min(y0*2,h-ch); cadre=None
        if not t:
            y=y0*2; ch=h-y-10; e=14; w2=W-2*e; L2=round(ch*1.6); m=(L2-w2)//2; cadre=Image.new('RGB',(L2,ch)); q=im.crop((e,y,W-e,y+ch)); cadre.paste(q.crop((0,0,1,ch)).resize((m+1,ch)),(0,0)); cadre.paste(q.crop((w2-1,0,w2,ch)).resize((L2-w2-m+1,ch)),(m+w2-1,0)); cadre.paste(q,(m,0))
        print(sid,W/2,'recadrage',y/2,'à',(y+ch)/2); im=(cadre or im.crop((0,y,W,y+ch))).resize((640,400),Image.LANCZOS); im.save(R+sid+'.jpg',quality=86); L.append(im); cx.close()
    S=Image.new('RGB',(2*650,2*407),'#888')
    for i,im in enumerate(L): S.paste(im,(i%2*650,i//2*407))
    S.save('/tmp/vign.png'); br.close()
