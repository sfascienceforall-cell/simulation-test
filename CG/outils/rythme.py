"""durée de chaque message du bandeau (60 images/s) sur toute la démo : rythme.py [ids] [largeur]"""
import sys
from lib import *
DUR={'uc-c09-addition-electrophile':50,'uc-c09-stabilite-hydrogenation':50,'uc-c09-stereochimie-addition':50,'uc-c09-entraineur-additions':60,'uc-c09-indice-iode':20}
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS; w=int(sys.argv[2]) if len(sys.argv)>2 else 538; MS=float(sys.argv[3]) if len(sys.argv)>3 else 1000/60
J=r"""([n,ms])=>{const V=window.__V,o=[];for(let i=0;i<n;i++){__S.step(ms);const T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3&&t.y1<84);const L={};T.forEach(t=>{const k=t.ym<46?'A':'B';L[k]=(L[k]||'')+t.t});o.push([L.A||'',L.B||''])}return o}"""
import re
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        cx,pg=open_page(br,sid,w); t=.3; R=[[],[]]
        while t<DUR[sid]:
            for a in pg.evaluate(J,[60,MS]):
                t+=MS/1000
                for i in (0,1):
                    x=re.sub(r'\d+,\d\d(?= mL)','#',a[i])
                    if R[i] and R[i][-1][0]==x: R[i][-1][2]=t
                    else: R[i].append([x,t,t])
        print('==',sid)
        for i in (0,1):
            for x,a,b in R[i][:-1]:
                f='  <<< COURT' if b-a<1.0 else ''
                if i==0 or f: print('  ','AB'[i],f'{a:5.1f} → {b:5.1f}  ({b-a:4.1f} s)',x[:80],f,flush=True)
        cx.close()
    br.close()
