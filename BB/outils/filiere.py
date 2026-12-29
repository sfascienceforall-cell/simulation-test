"""après le choix d'une filière en pleine démo : la démo est-elle arrêtée ? (la filière se lit seule jusqu'à 100 %, puis reste)"""
from lib import *; from inter import BTN, SEG, VAL
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,IDS[0],420)
    for j in (0,1,2):
        pg.evaluate(BTN,'Relancer'); run(pg,700); pg.evaluate(SEG,[0,j]); R=[]
        for _ in range(9): run(pg,5000); R.append((pg.evaluate(VAL)[:2],pg.evaluate(STATE)['texts'][0]['t']))
        print(j,R[0],R[3],R[-1],'| démo arrêtée' if len({r[0][0] for r in R})==1 and R[-1][0][1]=='100' and R[-2]==R[-1] else '| ENCORE EN DÉMO')
    br.close()
