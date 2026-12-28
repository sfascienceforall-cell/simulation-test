"""durée de chaque démo (somme des cas) et instants de début des étapes"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        cx,pg=open_page(br,sid,538); t=.3; prev=None; n0=None
        J="""()=>{const T=(__V.cur.length>3?__V.cur:__V.last).filter(t=>t.y1<48);return T.map(t=>t.t).join('')}"""
        L=[]
        while t<45:
            h=pg.evaluate(J)
            if h!=prev: L.append((round(t,2),h)); prev=h
            if len(L)>4 and h==L[0][1]: break
            run(pg,50,50); t+=.05
        print(sid,'boucle',L[-1][0]); print('   ',' | '.join(f'{a} {b}' for a,b in L)); cx.close()
    br.close()
