"""combinaisons d'options que balaie.py ne croise pas : combos.py <largeurs> [filtre] [studio]"""
import sys, re, itertools; _a=sys.argv; sys.argv=['x','360']; import balaie_f as B; from occl0 import H2, etat; from inter import LIST; from cas import agir; from lib import *; sys.argv=_a
def cas(i):
    if i==0: return [f'0=0;1={x}' for x in range(0,101,4)]+[f'0=1;2={g};1={x}' for g in (0,1) for x in range(0,101,3)]+[f'0=2;1={x};@60' for x in range(0,101,3)]
    if i==1:
        L=[]
        for a,b,d,x,s in itertools.product((0,1),(0,1),(0,1),(0,1),(0,1)):
            if a==0 and x==1: continue
            if a==1 and b==1 and s==1: continue
            if a==1 and b==0 and x==1: continue
            if a==1 and b==1 and d==0 and x==1: continue
            L.append(f'0={a};1={b};2={d};3={x};4={s};b:Rejouer;@600'); L+= [f'@{w}' for w in (1100,900,1300,900,2300,1700,1500)]; L+=[f'c:{{g{g}}},{{y}};@3200' for g in range(4)]
        return L
    if i==2: return [f'0={a};1={b};2={c};3={n};4={m};@{w}' for a,b in ((1,1),(1,25),(25,1),(25,25),(4,5),(12,18)) for c in (0,1) for n in (500,5000) for m,w in ((3,2600),(4,3000),(1,5000))]+['b:Défi;@600','0=20;1=9;@300','2=0;@300','2=1;@200','b:Quitter;@2500']
    return [f'0={v};@{w}' for v in ('r1','r2','r3','d1','d2','x1','x2','x3') for w in (400,2300,1500,4000)]+['0=x3;@7000','b:Faire;@700','b:100;@700','b:100;@200','b:100;@200','b:100;b:100;b:100;b:100;b:100;b:100;b:100;@500','0=r3;@7000','b:Faire;@600','0=r4']+[f'1={f};@{w}' for f in (10,25,45,130,500) for w in (500,5000)]+['b:Défi;@7000','0=r1;@7000','b:Défi;@7000','0=x1;@7000','b:Défi;@7000','0=x2;@7000','b:Défi;@6000','1=25;@6000','b:Quitter;@1000']
if __name__=='__main__':
  studio='studio' in sys.argv
  with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for w in [int(x) for x in sys.argv[1].split(',')]:
        for k,sid in enumerate(IDS):
            if len(sys.argv)>2 and sys.argv[2]!='-' and sys.argv[2] not in sid: continue
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,hook=False,studio=studio); pg.evaluate(H2); L=pg.evaluate(LIST); pb={}; C=cas(k); cw=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,cw)); g2=(W-20)/8
            for c in C:
                for g in range(4): c=c.replace('{g%d}'%g,str(W/2+(2*g-3)*g2))
                c=c.replace('{y}',str(90+12+min(38,g2-5.5))); agir(pg,c,L); s=etat(pg)
                for d in B.defauts(s): pb.setdefault((d[0],re.sub(r'[\d,.\u202f]+','#',d[1])),[]).append((c,d))
            tot+=len(pb)+len(errs); print(f'== {w} {sid} : {len(C)} réglages, {len(pb)} défauts, erreurs {errs[:2]}',flush=True)
            for v in sorted(pb.values(),key=lambda q:-len(q))[:14]: print('   ',len(v),'×',v[0][1][2],'«',v[0][1][1],'» x',v[0][1][3],v[0][1][4],'y',v[0][1][5],'|',v[0][0],flush=True)
            cx.close()
    br.close(); print('TOTAL',tot)
