"""temps moyen d'un pas de dessin (ms) par simulation, à 538 px, DPR 2"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        cx,pg=open_page(br,sid,538,dsf=2,hook=False); L=[]
        for t in (1,6,12,18):
            r=pg.evaluate("""()=>{const d=Date.now.bind(Date);const t0=d();for(let i=0;i<60;i++)__S.step(16);return (d()-t0)/60}"""); L.append(round(r,1)); run(pg,5000)
        print(sid,L); cx.close()
    br.close()
