"""pas.py [largeurs] : curseurs au pas près autour de chaque courbe, clics et glissés autour de chaque courbe, piston.
Modèles réécrits ici (IF97 pour l'eau, droites et constantes citées par la page) ; « Équilibre » attendu seulement si la courbe passe dans le pas du curseur."""
import math,re,sys
import lib
WS=(sys.argv[1] if len(sys.argv)>1 else '360,390,538,1280,538s').split(',')
exec(open('triple.py',encoding='utf-8').read().split('from lib import *')[0].split('import lib\n')[1])
from lib import *
from axe import if97
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),q=r.width/c.offsetWidth;c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*q,clientY:r.top+y*q,pointerId:1,bubbles:true}))}""",[k,x,y])
SET="""([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input,select');e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}"""
K=273.15
wv=if97; ws=lambda T:611.657/101325*math.exp(-51000/8.314*(1/T-1/273.16)); wf=lambda P:273.16-(P-.0060366)/133
cs=lambda T:5.11*math.exp(-math.log(5.11)/(1/194.686-1/216.59)*(1/T-1/216.59)); cv=lambda T:5.11*math.exp(-math.log(72.8/5.11)/(1/216.59-1/304.13)*(1/T-1/216.59)); cf=lambda P:216.59*(1+(P/5.11-1)/1955.5)
def inv(f,P,a,b):
    for _ in range(80):
        m=(a+b)/2
        if f(m)<P: a=m
        else: b=m
    return a
M={'e1':dict(LG=wv,SG=ws,SL=wf,Tt=273.16,Pt=.0060366,Tc=647.096,Pc=217.755),'c1':dict(LG=cv,SG=cs,SL=cf,Tt=216.59,Pt=5.11,Tc=304.13,Pc=72.8)}
def Tcu(m,P):
    L=[]
    if m['Pt']<P<m['Pc']: L.append(('liquide ⇌ gaz',inv(m['LG'],P,m['Tt'],m['Tc'])))
    if P<m['Pt']: L.append(('solide ⇌ gaz',inv(m['SG'],P,120,m['Tt'])))
    if P>m['Pt']: L.append(('solide ⇌ liquide',m['SL'](P)))
    return L
def seule(m,T,P,eau):
    if P>m['Pt'] and T<m['SL'](P) and (eau or T<m['SL'](P)): return 'Solide'
    if T<m['Tt'] and P<m['Pt']: return 'Solide' if P>m['SG'](T) else 'Gaz'
    if T>=m['Tc']: return 'Fluide supercritique' if P>=m['Pc'] else 'Gaz'
    if T<m['Tt']: return 'Liquide' if P>m['Pt'] else 'Gaz'
    return 'Liquide' if P>m['LG'](T) else 'Gaz'
def num(s): return float(s.replace('−','-').replace('\u202f','').replace(',','.'))
def lu(pg):
    s=pg.evaluate(STATE); z=s['w']/335 if s['w']<335 else 1; b=''.join(t['t'] for t in s['texts'] if t['ym']/z<48 and t['a']>.3); r=s['ro']; return b.replace('Équilibre ',''),num(re.search(r'= (−?[\d,]+)',r[0])[1])+K,num(re.search(r'= ([\d\u202f,]+)',r[1])[1])
N=0; B=0
def ko(c,*m):
    global N,B; N+=1
    if not c: B+=1; print('   ÉCART',*m,flush=True) if B<40 else None
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in WS:
        w=int(ww.rstrip('s')); n0=N
        for sid,m in M.items():
            errs=[]; cx,pg=open_page(br,'diagramme-phases',w,errs=errs,studio=ww[-1]=='s'); eau=sid=='e1'; pg.evaluate(SET,[0,sid]); run(pg,200)
            def st(i,v): pg.evaluate(SET,[i,v]); run(pg,100); return lu(pg)
            lo,hi=(-40,450) if eau else (-120,60)
            # curseur T autour de chaque courbe, à pression fixée
            for lp in ((-3.5,-2.9,-2.4,-2.22,-2,-1,0,.7,1.5,2.2,2.33,2.8) if eau else (-.6,0,.4,.69,.71,.9,1.3,1.7,1.85,2.4,2.9)):
                P=10**lp
                st(1,lo); st(2,lp); st(1,hi); b,_,_=st(2,lp)
                for nom,Tc in Tcu(m,P):
                    c=round((Tc-K)*2)/2; vus=0
                    for k in range(-5,6):
                        t=c+k*.5
                        if not lo<=t<=hi: continue
                        b,T,Pl=st(1,t); e=abs(t+K-Tc); tr=abs(t+K-m['Tt'])<=.25 and abs(math.log10(P/m['Pt']))<=.005
                        if abs(e-.25)<.012: continue
                        if tr: ko('trois phases' in b and abs(T-m['Tt'])<.06 and abs(Pl/m['Pt']-1)<.006,ww,sid,'point triple au curseur',b,T-K,Pl); continue
                        if e<.25: vus+=1; ko('⇌' in b and abs(T-Tc)<.12 and abs(Pl-P)<.006*P+6e-6,ww,sid,'T',t,'P',P,'attendu',nom,b,round(T-K,1),Pl)
                        elif not any(abs(t+K-z)<=.262 for _,z in Tcu(m,P)): ko(b==seule(m,t+K,P,eau) and abs(T-K-t)<.06,ww,sid,'T',t,'P',P,'attendu',seule(m,t+K,P,eau),b,round(T-K,1),Pl)
            # curseur P autour de chaque courbe, à température fixée
            for t in ((-30,-12,-3,60,92,100,112,250,370) if eau else (-110,-90,-78.5,-70,-50,-20,20,30,-55)):
                T0=t+K; C=[]
                st(2,3 if eau or t>-55 else -1); st(1,t)
                if m['Tt']<=T0<m['Tc']: C.append(m['LG'](T0))
                if T0<m['Tt']: C.append(m['SG'](T0))
                if eau and T0<m['Tt']: C.append(.0060366+(273.16-T0)*133)
                if not eau and T0>m['Tt']: C.append(5.11*(1+1955.5*(T0/216.59-1)))
                for Pc in C:
                    l0=round(math.log10(Pc)*100)/100
                    if l0>2.95 or l0<(-3.95 if eau else -.95): continue
                    for k in range(-5,6):
                        l=round(l0+k*.01,2); b,T,Pl=st(2,l); e=abs(l-math.log10(Pc))
                        if abs(e-.005)<.0006 or eau is False and abs(e)<.0005: continue
                        if e<.005: ko('⇌' in b and abs(Pl/Pc-1)<.012 and abs(T-T0)<.06,ww,sid,'P',10**l,'à',t,'attendu équilibre à',Pc,b,Pl)
                        else: ko(b==seule(m,T0,10**l,eau),ww,sid,'P',10**l,'à',t,'attendu',seule(m,T0,10**l,eau),b,Pl)
            # clics et glissés à ± 12 px des courbes dessinées
            pg.evaluate('()=>{__CB.length=0}'); run(pg,50); F,S,V=pg.evaluate('()=>__CB')[-3:]; z=pg.evaluate(STATE)['w']/335; z=min(1,z); tri=S[-1]; T_=pg.evaluate(STATE)['texts']; bas=min(a['ym'] for a in T_ if a['t'] in('−40','−120'))-16*z; haut=max(a['ym'] for a in T_ if a['t'].replace('\u202f','')=='1000')
            for nom,Q,fr in (('SL',F,(.45,.7,.9)),('SG',S,(.3,.6,.8)),('LG',V,(.25,.5,.75,.93))):
                for u in fr:
                    q=Q[int(u*(len(Q)-1))]
                    if q[1]>bas-14*z or q[1]<haut+2: continue
                    if math.hypot(q[0]-tri[0],q[1]-tri[1])<26*z: continue
                    for k in (-12,-7,-4,0,4,7,12):
                        x,y=(q[0]+k*z,q[1]) if nom=='SL' else (q[0],q[1]+k*z)
                        if x<S[0][0]-5 or y<min(a[1] for a in F): continue
                        ev(pg,'down',x-20*z,y+14*z); ev(pg,'move',x,y); ev(pg,'up',x,y); run(pg,100); b,T,Pl=lu(pg)
                        if '⇌' in b:
                            L=Tcu(m,Pl); d=min((abs(T-a) for _,a in L),default=9); f=m['LG'] if 'liquide ⇌ gaz' in b else m['SG'] if 'solide ⇌ gaz' in b else None
                            ko(abs(f(T)/Pl-1)<.02 if f else d<.3,ww,sid,'glissé',nom,k,'px : hors de la courbe',b,round(T-K,1),Pl,round(d,2))
                        if abs(k)<=4: ko('⇌' in b,ww,sid,'glissé',nom,k,'px : équilibre attendu',b,round(T-K,1),Pl)
                        if abs(k)==12: ko('⇌' not in b,ww,sid,'glissé',nom,k,'px : une phase attendue',b,round(T-K,1),Pl)
            for dx,dy in ((0,0),(5,3),(-4,-5),(3,-6)): ev(pg,'down',tri[0]+dx*z,tri[1]+dy*z); ev(pg,'up',tri[0]+dx*z,tri[1]+dy*z); run(pg,100); b,T,Pl=lu(pg); ko('trois phases' in b and abs(T-m['Tt'])<.06 and abs(Pl/m['Pt']-1)<.006,ww,sid,'clic au point triple',b,T-K,Pl)
            # piston : seule P bouge
            t=100 if eau else -20; st(2,-1); st(1,t); s=pg.evaluate(STATE); g=[a for a in s['texts'] if a['t'] in('plaque','chauffage','refroidissement')]; x=(g[0]['x0']+g[0]['x1'])/2+30*z
            for y0 in range(110,300,12):
                ev(pg,'down',x,y0*z)
                for dy in range(6,150,6):
                    ev(pg,'move',x,(y0+dy)*z); run(pg,50); b,T,Pl=lu(pg)
                    if abs(T-K-t)>.06: break
                    f=m['LG'](t+K); ko('⇌' not in b or abs(Pl/f-1)<.02 or abs(T-m['SL'](Pl))<.3,ww,sid,'piston',b,T-K,Pl)
                ev(pg,'up',x,(y0+dy)*z)
                if Pl>.2: break
            if errs: print(errs[:2])
            cx.close()
        print(ww,N-n0,'contrôles',flush=True)
    br.close()
print(N,'contrôles,',B,'écarts')
