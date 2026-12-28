"""durée moyenne et maximale d'une image (ms) sur toute la démo, à 538 px (DPR 2)"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        cx,pg=open_page(br,sid,538,dsf=2); r=pg.evaluate("""()=>{const n0=Performance.prototype.now.bind(performance),L=[];for(let i=0;i<600;i++){const a=n0();__S.step(50);L.push(n0()-a)}L.sort((a,b)=>a-b);return [L.reduce((a,b)=>a+b)/L.length,L[Math.floor(L.length*.99)],L[L.length-1]]}"""); print(sid,[round(x,1) for x in r]); cx.close()
    br.close()
