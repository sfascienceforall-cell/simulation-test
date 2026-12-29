"""la flèche N → C du duel, de 2,6 à 3,8 s : studio, 390 et 360 px ; fleche.py <sortie>"""
import sys
from lib import *; from PIL import Image
T=(2.6,2.8,3.0,3.2,3.4,3.6,3.8); L=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,st in ((538,True),(390,False),(360,False)):
        cx,pg=open_page(br,'carbonyles-derives',w,studio=st,dsf=2); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; R=[]
        for t in T: run(pg,(t-t0)*1000,50); t0=t; shot(pg,'/tmp/ob/_f.png'); R.append(Image.open('/tmp/ob/_f.png').convert('RGB'))
        L.append(R); cx.close()
    br.close()
w=520; R=[[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS).crop((0,0,w,int(i.height*w/i.width*.67))) for i in r] for r in L]
S=Image.new('RGB',(len(T)*(w+8),sum(r[0].height+8 for r in R)),'#888'); y=0
for r in R:
    for k,i in enumerate(r): S.paste(i,(k*(w+8),y))
    y+=r[0].height+8
S.save(sys.argv[1]); print(S.size)
