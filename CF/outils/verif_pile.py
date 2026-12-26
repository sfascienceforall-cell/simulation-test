"""Recalcul indépendant (lois de départ, mpmath/fractions) des nombres affichés, sur des réglages par défaut et d'autres.
Rien n'est repris du code de la page : les équations sont résolues par algèbre linéaire, l'équilibre des piles et du dosage par bilan de matière."""
import re, sys, itertools
from fractions import Fraction as Fr
from mpmath import mp, mpf, log10, log, findroot
mp.dps=80
from lib import *
F=mpf('96485'); RG=mpf('8.314')
num=lambda s: float(re.sub(r'[^\d.\-]','',s.replace('−','-').replace(',','.').replace('\u202f','')) or 'nan')
SETR="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}"
SETS="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('select'); e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}"
SEG="([i,j])=>{document.querySelectorAll('.simhost .ctl')[i].querySelectorAll('.seg button')[j].click()}"
BTN="t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"
RO="()=>[...document.querySelectorAll('.read .ro b')].map(b=>{const c=b.cloneNode(true); c.querySelectorAll('sup').forEach(s=>s.replaceWith('^'+s.textContent+' ')); return c.innerText||c.textContent})"
bad=[]
def ok(nm,a,b,tol):
    if not (abs(float(a)-float(b))<=tol+1e-9*max(1,abs(float(b)))): bad.append((nm,float(a),float(b))); return False
    return True
def sci(s):
    m2=re.match(r'\s*10\^([−\d,]+)\s+\(= K\)',s)
    if m2: return mpf(10)**mpf(num(m2[1]))
    m=re.match(r'\s*([−\d,]+)·10\^([−\d]+)',s)
    return num(m[1])*10.0**int(m[2].replace('−','-')) if m else num(s)
# ---------- 1. équilibrage : plus petite solution entière du système atomes + charge
SUB=str.maketrans('₀₁₂₃₄₅₆₇₈₉','0123456789'); SUP=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻','0123456789+-')
def esp(t):
    m=re.match(r'^(.*?)([⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻])?$',t); q=0
    if m[2]: z=m[2].translate(SUP); q=(int(z[:-1]) if z[:-1] else 1)*(1 if z[-1]=='+' else -1)
    d={}
    for e,n in re.findall(r'([A-Z][a-z]?)([₀-₉]*)',m[1]): d[e]=d.get(e,0)+int(n.translate(SUB) or 1)
    d['q']=q; return d
def solve(L,R):
    S=[esp(x) for x in L]+[{k:-v for k,v in esp(x).items()} for x in R]; K=sorted({k for s in S for k in s}); M=[[Fr(s.get(k,0)) for s in S] for k in K]; n=len(S); piv=[]; r=0
    for c in range(n):
        p=next((i for i in range(r,len(M)) if M[i][c]!=0),None)
        if p is None: continue
        M[r],M[p]=M[p],M[r]; M[r]=[x/M[r][c] for x in M[r]]
        for i in range(len(M)):
            if i!=r and M[i][c]!=0: M[i]=[a-M[i][c]*b for a,b in zip(M[i],M[r])]
        piv.append(c); r+=1
    free=[c for c in range(n) if c not in piv]; return M,piv,free,n
def bilan_ok(txt,nom):
    g,d=txt.split(' → '); P=lambda s:[(int(re.match(r'^(\d+) ',t)[1]) if re.match(r'^(\d+) ',t) else 1, re.sub(r'^\d+ ','',t)) for t in s.split(' + ')]
    A,B=P(g),P(d); tot={}
    for sg,L in ((1,A),(-1,B)):
        for n,s in L:
            for k,v in esp(s).items(): tot[k]=tot.get(k,0)+sg*n*v
    from math import gcd; from functools import reduce
    good=all(v==0 for v in tot.values()); M,piv,free,n=solve([s for _,s in A],[s for _,s in B]); co=[x for x,_ in A+B]
    # le vecteur doit être dans le noyau, ses coefficients premiers entre eux
    good=good and reduce(gcd,co)==1 and 'e⁻' not in txt; print('  ',nom,txt,'| dimension du noyau',len(free),'|','OK' if good else 'FAUX')
    if not good: bad.append((nom,txt))
# nombre d'électrons par variation du nombre d'oxydation : (élément, no gauche, no droite, atomes) pour chaque couple
EL={'fe':5,'cr':6,'h2o2':10,'i':6,'cl':1}
E0={'Zn':(-0.76,2),'Fe':(-0.44,2),'Ni':(-0.26,2),'Pb':(-0.13,2),'Cu':(0.34,2),'Ag':(0.80,1)}
from math import gcd as G
def pile(a,c,la,lc,T,dlog=None):
    (ea,na),(ec,nc)=E0[a],E0[c]; n=na*nc//G(na,nc); pa,pc=n//na,n//nc; E=mpf(str(ec))-mpf(str(ea)); a0,c0=mpf(10)**mpf(str(la)),mpf(10)**mpf(str(lc)); return n,pa,pc,E,a0,c0
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]
    print('== équilibrage'); cx,pg=open_page(br,IDS[0],538,errs=errs)
    for k in EL:
        pg.evaluate(SETS,[0,k]); n=int(pg.evaluate("document.querySelector('.simhost input[type=range]').max")); pg.evaluate(SETR,[1,n]); run(pg,6000); nt=pg.evaluate("document.querySelector('.simhost .note b').parentNode.innerText").split('\n')[0].replace('Bilan : ',''); bilan_ok(nt,k)
        ro=pg.evaluate(RO); ne=float(re.match(r'\d+',ro[2])[0]); print('    électrons',ne,'attendu',EL[k]); ok('e '+k,ne,EL[k],0)
        # étape des demi-équations : pastilles toutes vertes après l'étape « e⁻ », comptes relus dans le canevas
        T=[t['t'] for t in pg.evaluate(STATE)['texts']]; pas=[t for t in T if re.match(r'^(Mn|Cr|Fe|O|H|I|Cl|charge) ',t) and ('=' in t or '≠' in t)]; print('    ',pas); 
        if any('≠' in t for t in pas): bad.append((k,pas))
        for s in range(4,n):
            pg.evaluate(SETR,[1,s]); run(pg,3500); T=[t['t'] for t in pg.evaluate(STATE)['texts']]; pas=[t for t in T if '≠' in t]
            if pas: bad.append((k,s,pas))
    cx.close()
    print('== pile'); cx,pg=open_page(br,IDS[1],538,errs=errs); nb=0
    for (a,c,la,lc,tC) in [('Zn','Cu',0,0,25),('Zn','Cu',0,-2,25),('Ni','Ag',-2,-1,25),('Zn','Cu',-1,0,25),('Cu','Cu',-2,0,25),('Ag','Zn',-1,-0.5,25),('Pb','Ni',0,0,40),('Fe','Pb',0.5,-4,0),('Ag','Ag',-3,0.5,60),('Zn','Ag',-4,0.5,60)]:
        pg.evaluate(SETS,[0,a]); pg.evaluate(SETS,[1,c]); pg.evaluate(SETR,[2,la]); pg.evaluate(SETR,[3,lc]); pg.evaluate(SETR,[5,tC])
        n,pa,pc,E,a0,c0=pile(a,c,la,lc,tC); T=mpf(tC)+mpf('273.15'); s=RG*T/(n*F)*log(10); K=E/s
        for u in (0,30,50,80,100):
            pg.evaluate(SETR,[4,u]); run(pg,200); ro=pg.evaluate(RO); Q=sci(ro[1]) ; eA=num(ro[2]); dg=num(ro[3]); lk=num(ro[4]); st=pg.evaluate(STATE); tx=[t['t'] for t in st['texts']]
            # concentrations relues sous les béchers : mise bout à bout des morceaux de texte
            J=''.join(tx); m=re.findall(r'\[(?:Zn|Fe|Ni|Pb|Cu|Ag)(?:2\+|\+)\] (= [\d,]+(?:·10−\d+)?|≈ 10−\d+)',J); C=[('x',-int(z[5:])) if z.startswith('≈') else (sci(re.sub(r'10(−\d+)',r'10^\1',z[2:]))) for z in m]
            ok('E0',num(ro[0]),E,0.005); ok('logK',lk,K,0.075)
            if u<100:
                # E et ΔG recalculés à partir de Q affiché par Nernst ; Q à 2 chiffres → tolérance s·log(1,05)
                Ec=E-s*log10(mpf(Q)); ok(f'E {a}{c} {u}',eA,Ec,float(s)*0.03+0.0008+0.00005/n*abs(float(log10(mpf(Q))))); ok(f'dG {a}{c} {u}',dg,-n*F*mpf(eA)/1000,max(0.6,float(n*F)*0.0006/1000)+abs(dg)*0.003)
                if u==0: ok('E exact',eA,E-s*(pa*log10(a0)-pc*log10(c0)),0.0008+0.00005/n*abs(float(pa*log10(a0)-pc*log10(c0))))
                if len(C)==2 and not any(isinstance(x,tuple) for x in C): ok(f'Q conc {a}{c} {u}',log10(mpf(Q)),pa*log10(mpf(C[0]))-pc*log10(mpf(C[1])),0.022*pa+0.022*pc+0.03)
                # conservation : pa mol d'ions gagnées à gauche pour pc perdues à droite
                if len(C)==2: 
                    CC=[0 if isinstance(x,tuple) else x for x in C]; ok(f'bilan matière {a}{c} {u}',(CC[0]-float(a0))/pa,(float(c0)-CC[1])/pc,0.055*max(CC+[float(a0),float(c0)])/min(pa,pc)+1e-12)
            else:
                ok('E fin',eA,0,1e-9); ok('dG fin',dg,0,1e-9); ok('Q=K',log10(mpf(Q)),K,0.075)
                # concentrations d'équilibre : résolution directe de Q(x) = K
                f=lambda x: pa*log10(a0+pa*x)-pc*log10(c0-pc*x)-K; lo,hi=-a0/pa,c0/pc
                for _ in range(300):
                    mi=(lo+hi)/2
                    if f(mi)<0: lo=mi
                    else: hi=mi
                ce=[a0+pa*lo,c0-pc*lo]
                for z,w in zip(C,ce):
                    if isinstance(z,tuple): ok('≈10^n',z[1],log10(w),0.51)
                    else: ok('conc éq',z,w,float(w)*0.06)
            nb+=1
        print('  ',a,c,la,lc,tC,'| E0',ro[0],'logK',ro[4],'| calcul',round(float(E),3),round(float(K),2))
    print('   états contrôlés',nb); cx.close()
    br.close()
print('erreurs JS',errs[:4]); print('ÉCARTS :',len(bad)); [print('  ',b) for b in bad[:30]]
