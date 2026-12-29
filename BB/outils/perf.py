"""durée moyenne d'une image (ms) pendant la démo, à 390 px (DPR 3) et 1280 px (DPR 2)"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        for w,d in ((390,3),(1280,2)):
            cx,pg=open_page(br,sid,w,dsf=d,hook=False); r=pg.evaluate("()=>{const L=[];for(let i=0;i<600;i++){const a=Date.now();__S.step(50);L.push(Date.now()-a)}L.sort((x,y)=>x-y);return [L.reduce((x,y)=>x+y,0)/600,L[570],L[599]]}"); print(sid,w,'moyenne %.1f ms, 95 %% %d ms, max %d ms'%tuple(r)); cx.close()
    br.close()
