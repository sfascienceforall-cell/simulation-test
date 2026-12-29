"""clic ou réglage en pleine démo : une image juste après et une 2,5 s plus tard ; titre et cases de valeurs imprimés"""
import sys; _a=sys.argv; sys.argv=['x']; from cas import agir; from inter import LIST; from lib import *; from sheet import sheet; sys.argv=_a
C=[(0,5.2,'1=70'),(0,17.9,'2=1'),(0,24,'0=1'),(0,29.6,'d:236,250,300,260'),(1,9.6,'4=1'),(1,12,'c:360,142'),(1,19,'0=0'),(1,26,'2=0'),(2,3,'d:104,196,104,230'),(2,15,'2=0'),(2,19,'b:Défi'),(2,29,'3=500'),(3,5,'c:210,220'),(3,13,'b:Faire'),(3,19.5,'0=x2'),(3,28,'b:Défi')]
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for n,(i,t,a) in enumerate(C):
        errs=[]; cx,pg=open_page(br,IDS[i],538,errs=errs); run(pg,(t-.3)*1000); agir(pg,a)
        for d in (100,2500):
            run(pg,d); f=f'/tmp/bb/pd-{n}-{d}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE); T=[x['t'] for x in s['texts']]; print(IDS[i][7:20],t,a,'|',' '.join(T[:3])[:80],'|',' ; '.join(s['ro']),errs[:1])
        cx.close()
    br.close(); sheet(fs[:16],'/tmp/bb/pd1.png',8); sheet(fs[16:],'/tmp/bb/pd2.png',8)
