import sys; from lib import *; from PIL import Image
T={'uc-c06-complexation':(6,),'uc-c06-ice-kc-kp':(12,),'uc-c06-precipitation':(11.5,),'uc-c06-solubilite-ph':(7,),'uc-c06-vant-hoff':(13,),'uc-L12-dilution-particules':(20,),'uc-L12-echelle-ph':(12,)}
with sync_playwright() as p:
    br=p.chromium.launch(); R=[]
    for w,st in ((538,False),(538,True),(1280,False)):
        for sid in IDS:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); run(pg,(T[sid][0]-.3)*1000,60); shot(pg,'/tmp/_p.png'); im=Image.open('/tmp/_p.png').convert('RGB'); R.append(im.resize((round(im.width*620/im.height),620),Image.LANCZOS)); cx.close()
            if errs: print(sid,w,errs[:2])
    br.close()
rows=[R[0:7],R[7:14],R[14:21]]; W=max(sum(i.width+6 for i in r) for r in rows); S=Image.new('RGB',(W,3*626),'#888')
for k,r in enumerate(rows):
    x=0
    for i in r: S.paste(i,(x,k*626)); x+=i.width+6
S.save('/tmp/v2/planche.png'); print(S.size)
