"""Bandeau sur le texte EXACT (chiffres compris) pendant toute la démo : durée de chaque état lisible, textes estompés à part ; durée de la boucle.
Un compteur (états successifs de même forme, moins de 0,45 s chacun) est regroupé. python3 rythme_exact.py [id] [largeur]"""
import re,sys
from lib import *
w=int(sys.argv[2]) if len(sys.argv)>2 else 538
J="()=>{const T=__V.cur.length>3?__V.cur:__V.last;const g=(a,b)=>T.filter(t=>t.ym>a&&t.ym<b).sort((x,y)=>x.x0-y.x0);const A=g(20,52),B=g(53,80);return [A.map(t=>t.t).join(''),B.map(t=>t.t).join(''),B.length?Math.min(...B.map(t=>t.a)):1]}"
with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for sid in ([i for i in IDS if sys.argv[1] in i] if len(sys.argv)>1 else IDS):
        for dt in (16.7,50):
            cx,pg=open_page(br,sid,w); pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); H=[]; t=0; tour=None
            while t<36 and tour is None:
                run(pg,dt,dt); t+=dt/1000; s=pg.evaluate(J)
                if not H or H[-1][0]!=s: H.append([s,t])
                if t>20 and s[0]==H[0][0][0] and s[1]==H[0][0][1]: tour=t
            H.append([None,t]); L=[[a[0],a[1],b[1]-a[1]] for a,b in zip(H,H[1:])][:-1 if tour else None]; f=lambda s:re.sub(r'\d[\d\u202f]*(,\d+)?','#',s[0]+'|'+s[1]); out=[]
            for s,t0,d in L:
                if out and d<.45 and out[-1][3] and f(out[-1][0])==f(s): out[-1][2]+=d; out[-1][0]=s; out[-1][4]+=1
                else: out.append([s,t0,d,d<.45,1])
            print('==',sid,w,dt,'boucle',round(tour,1) if tour else 'NON TROUVÉE',flush=True)
            for s,t0,d,c,n in out:
                court=d<.99 and s[2]>.5; tot+=court
                if dt<20 or court: print(f"  {t0:5.1f} s {d:5.2f} s {'COURT' if court else ''}{'(estompé)' if s[2]<.5 else ''}{f'[compteur, {n} valeurs]' if n>1 else ''}  {s[0]}  |  {s[1]}")
            cx.close()
    br.close(); print('messages courts',tot)
