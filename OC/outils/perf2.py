"""temps de dessin d'une image (ms) pour chaque scène, à 538 et 1280 px"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,1280):
        for sid in IDS:
            cx,pg=open_page(br,sid,w,hook=False); r=pg.evaluate("()=>{const L=[];for(let i=0;i<500;i++){const a=Date.now();__S.step(55);L.push(Date.now()-a)}L.sort((a,b)=>a-b);return [L[250],L[475],L[499]]}"); print(w,sid,'médiane, 95 %, max (ms)',r); cx.close()
    br.close()
