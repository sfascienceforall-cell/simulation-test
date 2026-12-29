"""empreinte du canevas de la démo image par image (pas de 0,1 s) : demo_id.py <id> <sortie.json> [largeurs[s]] ; sert à prouver qu'une retouche ne change pas la démo"""
import sys, json, hashlib
from lib import *
DUR={'ph-metre':23.7,'predominance-pi':29.6,'stoechiometrie-labo':30.3,'le-chatelier':23.9}
sid,out=sys.argv[1:3]; ws=(sys.argv[3] if len(sys.argv)>3 else '360,390,538,538s').split(','); R={}
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in ws:
        cx,pg=open_page(br,sid,int(w.rstrip('s')),studio=w.endswith('s')); t=.3; L=[]
        while t<DUR[sid]:
            run(pg,100,50); t+=.1
            L.append(hashlib.md5(pg.evaluate("()=>document.querySelector('.simhost canvas').toDataURL('image/png')").encode()).hexdigest())
        R[w]=L; cx.close(); print(w,len(L),flush=True)
    br.close()
json.dump(R,open(out,'w'))
