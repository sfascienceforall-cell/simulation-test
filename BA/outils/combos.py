"""combinaisons d'options que balaie.py ne croise pas : combos.py <largeurs> [filtre]"""
import sys, re, itertools; _a=sys.argv; sys.argv=['x','360']; import balaie_f as B; from occl0 import H2, etat; from inter import LIST; from cas import agir; from lib import *; sys.argv=_a
def cas(i):
    if i==0: return [f'2=0;0={t};1={n};2={c};@{w}' for t in range(3) for c in (0,1) for n in (2,6,7,9,10,11,12,13,60,300) if not(c and n<6) for w in (700,3500)]+[f'2=0;0={t};1={n};b:Tout;@{w}' for t in range(3) for n in (5,8,12,40) for w in (1500,6000)]
    if i==1: return [f'0={r};1={n};2={m};4={g};@1600' for r in (.5,3.5,10,27.5,60) for n in range(3) for m in (1,9,30) for g in (0,1)]
    if i==2: return [f'0={c};1={a};2={d};3={p};4={g};@{w}' for c in (0,1) for a,d in ((.5,5),(5,.5),(10,.01),(10,5)) for p in (1,10) for g in (0,14.2,33,60) for w in (900,)]
    if i==3: return [f'0={c};1={a};2={x};3={y};4={z};@{w}' for x,y,z in itertools.product((0,1),repeat=3) for c,a in ((1,200),(1,250),(0,0),(1,0),(1,20)) for w in (900,1500,5500)]
    return [f'0={v};1={n};2={N};3={E};4={s};5={t};@{w}' for v,w in ((0,300),(1,1500),(1,4000)) for n in (0,17,40) for N in (0,3,6) for E in (70,100) for s in (100,800,2000) for t in ((0,1) if v else (0,))][::2]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in [int(x) for x in sys.argv[1].split(',')]:
        for k,sid in enumerate(IDS):
            if len(sys.argv)>2 and sys.argv[2] not in sid: continue
            B.ATOMES=k==0; errs=[]; cx,pg=open_page(br,sid,w,errs=errs,hook=False); pg.evaluate(H2); L=pg.evaluate(LIST); pb={}; C=cas(k)
            for c in C:
                if k==3: agir(pg,'1=199',L)
                agir(pg,c,L); s=etat(pg)
                for d in B.defauts(s): pb.setdefault((d[0],re.sub(r'[\d,.\u202f]+','#',d[1])),[]).append((c,d))
            print(f'== {w} {sid} : {len(C)} réglages, {len(pb)} défauts, erreurs {errs[:2]}',flush=True)
            for v in sorted(pb.values(),key=lambda q:-len(q))[:12]: print('   ',len(v),'×',v[0][1][2],'«',v[0][1][1],'» x',v[0][1][3],v[0][1][4],'y',v[0][1][5],'|',v[0][0],flush=True)
            cx.close()
    br.close()
