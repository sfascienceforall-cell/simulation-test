"""planche des états après un geste en pleine démo (mêmes gestes que coherence.py)"""
import sys; A=sys.argv[:]; sys.argv=[A[0],'aucun','538']
import importlib.util,types
src=open('coherence.py',encoding='utf-8').read().split("with sync_playwright() as p:")[0]; exec(src.replace("ids=sys.argv[1].split(',')","ids=[]"))
from sheet import sheet
L=[('diagramme-phases',2.8,[('b','Refroidir')],.4),('diagramme-phases',2.8,[('b','Chauffer')],.6),('diagramme-phases',20,[('b','Détendre')],.6),('diagramme-phases',5,[('d',.6,.7,.62),('b','Chauffer')],1.2),('diagramme-phases',26,[('b','Refroidir')],3),('diagramme-phases',23.95,[('w',.45)],.1),
('cinetique',22,[('t','[A]')],1.5),('cinetique',30,[('t','1/[A]')],1.5),('cinetique',5,[('s',0,0),('s',1,.29),('s',2,1.35)],10.5),('proprietes-colligatives',9.5,[('d',.45,.935,.45)],3),('thermochimie',7,[('d',.55,.3,.6)],.1),('thermochimie',12,[('s',1,1300)],2)]
fs=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for n,(sid,t0,g,d) in enumerate(L):
        cx,pg=open_page(br,sid,538); s=pg.evaluate(STATE); run(pg,(t0-.3)*1000,50)
        for q in g: fait(pg,sid,q,s['w'],s['h'])
        run(pg,d*1000,50); f=f'/tmp/od/ap{n}.png'; shot(pg,f); fs.append(f); print(n,etat(pg)['c'],etat(pg)['ro'],etat(pg)['nt'][:90]); cx.close()
    br.close()
sheet(fs,'/tmp/od/ap.png',6)
