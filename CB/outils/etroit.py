"""Téléphones étroits : textes hors cadre, au bord ou recouverts, à toutes les options, et sur la démo entière."""
import sys,re
_a=sys.argv; sys.argv=[_a[0]]
from inter import *
sys.argv=_a
ws=[int(x) for x in sys.argv[1].split(',')]; ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS; NOD='nodemo' in sys.argv
DUR={'uc-c03-charge-formelle':80,'uc-c03-moment-dipolaire':66,'uc-c03-pourcentage-ionique':24,'uc-c04-clausius-clapeyron':38,'uc-c04-forces-ebullition':112,'uc-c04-tension-superficielle':50,'uc-c04-types-solides':92}
EX={'Pression extérieure':[10,20,30,55,84,101.3,150,203.7,260,300],'Température T':[0,20,45,70,100,133],'Rayon du tube':[.1,.2,.25,.35,.5,.8,1.2,2],"Différence d'él":[0,.3,.9,1.3,1.8,2.2,2.9,3.3],'Tension superf':[5,25,50,72],"Rayon de l'alv":[20,60,100,150,300],"Température de l":[-190,-160,-100,-60,-20,0,20,60,100,135]}
def ana(s,sid,w):
    f=min(1,s['w']/335); out=[]
    for x in analyse(s,10.9*f):
        m=re.search(r'\((\d+)×(\d+)\)',x)
        if 'chevauche' in x and re.search(r'« (2?[+−]|2[+−]) » / « (2?[+−]|2[+−]) »',x): continue
        if 'touche le bord' in x:
            a=re.search(r'x (-?\d+)-(-?\d+) sur (\d+)',x); 
            if int(a[1])>=10*f+1 and int(a[2])<=int(a[3])-10*f-1: continue
        out.append(re.sub(r' à x=.*','',x))
    if 'solides' in sid:
        W=s['w']/f; cw=W-20; mid=(10+(cw-8)/2)*f
        for t in s['texts']:
            if t['y0']>(595-172-8)*f and t['fs']>8:
                r=mid if t['x0']<mid else (W-10)*f
                if t['x1']>r-3: out.append(f"dépasse la case « {t['t']} » {t['x1']:.0f} > {r-3:.0f}")
    return out
if __name__=='__main__':
  with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for w in ws:
        for sid in ids:
            errs=[]; pb={}; cx,pg=open_page(br,sid,w,errs=errs); n=0
            def look(lab):
                global tot
                s=pg.evaluate(STATE)
                for x in ana(s,sid,w): pb.setdefault(x,[]).append(lab)
            if not NOD:
                for i in range(int(DUR[sid]/.5)): run(pg,500,50); look(f'démo {i*.5:.1f}s'); n+=1
            L=[c for c in pg.evaluate(LIST)]
            def setv(c,v):
                if c['k']=='range': pg.evaluate(SETR,[c['i'],v])
                elif c['k']=='select': pg.evaluate(SETS,[c['i'],v])
                elif c['k']=='seg': pg.evaluate(SEG,[c['i'],v])
            sel=[c for c in L if c['k'] in('select','seg')]; rng=[c for c in L if c['k']=='range']
            import itertools
            for combo in itertools.product(*[(c['opts'] if c['k']=='select' else range(len(c['opts']))) for c in sel]):
                for c,v in zip(sel,combo): setv(c,v)
                for t in (300,3000,9000 if 'solides' not in sid else 500): run(pg,t,100); look(str(combo)); n+=1
                if 'solides' in sid:
                    for b in ('Chauffer','Frapper','Brancher le solide','Fondre'):
                        pg.evaluate(BTN,b)
                        for t in (900,1500,1600): run(pg,t,100); look(str(combo)+b); n+=1
                    continue
                for c in rng:
                    vis=pg.evaluate("i=>document.querySelectorAll('.simhost .ctl')[i].offsetParent!==null",c['i'])
                    if not vis: continue
                    ks=next((v for k,v in EX.items() if c['lab'].startswith(k)),[c['min'],c['max']]); others=[0]
                    if 'clausius' in sid and c['lab'].startswith('Pression'): others=[15,60,110]
                    for o in others:
                        if o: setv([z for z in rng if z['lab'].startswith('Température')][0],o)
                        for v in ks:
                            if not c['min']<=v<=c['max']: continue
                            setv(c,v); run(pg,900 if 'tension' not in sid else 2500,100); look(f"{combo} {c['lab'][:12]}={v} {o}"); n+=1
                    for z,vv in ((c,{'Pression':101.3,'Températ':60,'Rayon du':.5}.get(c['lab'][:8])),): 
                        if vv: setv(z,vv)
            print(f'{w} px {sid} : {n} vues, {len(pb)} défaut(s) {errs[:2]}',flush=True); tot+=len(pb)
            for k,v in sorted(pb.items(),key=lambda q:-len(q[1]))[:14]: print('    ',len(v),'×',k,'|',v[0],flush=True)
            cx.close()
    print('TOTAL',tot); br.close()
