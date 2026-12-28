"""verif.py [ids] : relit les nombres écrits dans le canevas et les compare à un calcul indépendant
(intégration numérique, tables NBS, IAPWS-IF97 et IAPWS 2011, Span et Wagner ; aucune formule recopiée de la page)"""
import sys,re,math
from lib import *
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
N=0; BAD=[]
def num(s):
    s=s.replace('−','-').replace('\u202f','').replace('\u00a0','').replace(',','.').replace('+',''); return float(s)
def dec(s):
    s=s.replace('\u202f',''); return len(s.split(',')[1]) if ',' in s else 0
def ok(lab,aff,vrai,tol=None):
    """aff = texte affiché ; accepté si l'écart est au plus une demi-unité du dernier chiffre écrit (ou tol)"""
    global N; N+=1; v=num(aff); t=tol if tol is not None else 0.501*10**(-dec(aff)) if dec(aff) or abs(v)<1000 else 0.501
    if tol is None and dec(aff)==0 and re.search(r'0$',aff) and abs(v)>=1000: t=5.01
    if abs(v-vrai)>t*1.0001: BAD.append((lab,aff,vrai)); print('   ÉCART',lab,aff,vrai,flush=True)
def lignes(pg):
    """chaînes telles que dessinées : morceaux consécutifs (indices compris) qui se touchent"""
    R=[]; x=None; y=0
    for t in pg.evaluate(STATE)['texts']:
        if t['a']<=.3: continue
        if x is not None and abs(t['x0']-x)<1.2 and abs(t['ym']-y)<9: R[-1]+=t['t']
        else: R.append(t['t'])
        x=t['x1']; y=t['ym']
    return R
def titre(pg): T=[t for t in pg.evaluate(STATE)['texts'] if t['y1']<84]; return ''.join(t['t'] for t in T if t['ym']<48),''.join(t['t'] for t in T if t['ym']>=48)
NB=r'[−+]?\d[\d\u202f]*(?:,\d+)?'
# --------- cinétique : d[A]/dt = −k[A]^n intégrée pas à pas (RK4)
def rk(n,k,a,t,m=4000):
    h=t/m; A=a
    f=lambda A:-k*(max(A,0)**n if A>0 else 0)
    for _ in range(m):
        k1=f(A);k2=f(A+h/2*k1);k3=f(A+h/2*k2);k4=f(A+h*k3); A+=h/6*(k1+2*k2+2*k3+k4)
        if A<=1e-12: return 0.
    return A
def demi(n,k,a):
    lo,hi=0,1e6/ max(k,1e-3)
    hi=1.
    while rk(n,k,a,hi,400)>a/2: hi*=2
    lo=hi/2 if hi>1 else 0
    for _ in range(45):
        m=(lo+hi)/2
        if rk(n,k,a,m,400)>a/2: lo=m
        else: hi=m
    return (lo+hi)/2
def cin(pg):
    for n,k,a in [(1,.1,1),(0,.1,1),(2,.1,1),(1,.27,.45),(2,.08,1.65),(0,.33,.7),(1,.02,2),(2,.5,.2)]:
        pg.evaluate(SET,[0,n]); pg.evaluate(SET,[1,k]); pg.evaluate(SET,[2,a]); run(pg,900)
        for d in (0,1500,2000):
            if d: run(pg,d)
            T=' | '.join(lignes(pg)); m=re.search('('+NB+r') s \| (?:\[A\][^|]*\| )?('+NB+')',T); mm=re.search(r'A : (\d+)',T)
            t=num(m[1]); A=rk(n,k,a,t); tol=0.501*10**-dec(m[2])+abs(rk(n,k,a,max(0,t-.5*10**-dec(m[1])))-rk(n,k,a,t+.5*10**-dec(m[1]))); ok(f'[A] n={n} k={k} t={t}',m[2],A,tol); ok('molécules',mm[1],40*A,.51+40*tol)
        run(pg,1500+1700*2+2100-4400+5900-5900+900); 
        for _ in range(14):
            b,s=titre(pg)
            if b.startswith('k = '): break
            run(pg,400)
        run(pg,1000); b,s=titre(pg); m=re.search('k = ('+NB+')',b); ok('k',m[1],k); m=re.search('pente = ('+NB+') ÷ ('+NB+') s = ('+NB+')',s); dt=num(m[2]); F=[lambda A:A,math.log,lambda A:1/A][n]; dy=F(rk(n,k,a,dt))-F(a); ok('Δ',m[1],dy); ok('pente',m[3],dy/dt); ok('pente = Δ÷Δt écrits',m[3],num(m[1])/dt)
        run(pg,5600); T=' | '.join(lignes(pg)); V=re.findall('('+NB+') s(?= \\|)',T); h1=demi(n,k,a); H=[h1,demi(n,k,a/2),demi(n,k,a/4)]; b,_=titre(pg); L=re.findall('('+NB+') s',b)
        if n==1: ok('t½',L[0],H[0])
        else:
            for i in range(3): ok(f't½ n° {i+1}',L[i],H[i])
        ro=pg.evaluate(STATE)['ro']; ok('t½ lecture',re.search('= ('+NB+')',ro[1])[1],H[0]); ok('k lecture',re.search('= ('+NB+')',ro[0])[1],k)
# --------- thermochimie : tables NBS relues ici, équations équilibrées
Hf=dict(C=0,S=0,H2=0,O2=0,N2=0,CO=-110.5,CO2=-393.5,H2O=-285.8,CH4=-74.8,NH3=-46.1,SO2=-296.8,SO3=-395.7,CaCO3=-1206.9,CaO=-635.1,O3=142.7,H2O2=-187.8)
Sm=dict(H2=130.68,O2=205.14,N2=191.61,CO2=213.74,H2O=69.91,NH3=192.45,CaCO3=92.9,CaO=39.75,O3=238.93,H2O2=109.6)
ATO=dict(C='C',S='S',H2='HH',O2='OO',N2='NN',CO='CO',CO2='COO',H2O='HHO',CH4='CHHHH',NH3='NHHH',SO2='SOO',SO3='SOOO',CaCO3='XCOOO',CaO='XO',O3='OOO',H2O2='HHOO')
def lit(s):
    s=re.sub(r'\([a-z]\)','',s); D={}
    for z in s.split(' + '):
        m=re.fullmatch(r'(\d+ )?(\S+)',z.strip()); D[m[2]]=D.get(m[2],0)+int((m[1] or '1').strip())
    return D
def bil(D): return ''.join(sorted(''.join(ATO[e]*n for e,n in D.items())))
def thermo(pg):
    for r,E in dict(me=['CH4 + 2 O2','C + 2 H2 + 2 O2','CO2 + 2 H2 + O2','CO2 + 2 H2O'],co=['2 C + 2 O2','2 CO2','2 CO + O2'],ch=['C + 2 H2 + 2 O2','CO2 + 2 H2 + O2','CO2 + 2 H2O','CH4 + 2 O2'],so=['2 SO2 + O2','2 S + 3 O2','2 SO3']).items():
        D=[lit(e) for e in E]; assert len({bil(d) for d in D})==1,(r,'atomes'); H=[sum(n*Hf[e] for e,n in d.items()) for d in D]
        pg.evaluate(SET,[0,r]); run(pg,1000); vu=set()
        for _ in range(80):
            run(pg,250); L=lignes(pg); vu|=set(L)
        T=' | '.join(L); P=[x for x in L if x.startswith('par étapes') or re.match('[−+]\\d+,\\d.*= ',x)]; m=re.search('((?:[−+ ]*'+NB+')+) = ('+NB+') kJ',T); t=re.findall(r'([−+]?) ?(\d+,\d)',m[1]); vals=[(-1 if s=='−' else 1)*num(v) for s,v in t]
        for i,v in enumerate(vals): ok(f'{r} étape {i+1}',f'{v:.1f}'.replace('.',','),H[i+1]-H[i])
        ok(r+' somme',m[2],H[-1]-H[0]); ok(r+' somme des termes écrits',m[2],sum(vals)); b,_=titre(pg); ok(r+' titre',re.search('('+NB+') kJ',b)[1],H[-1]-H[0])
        etq={x for x in vu if ('+' in x or x[0].isdigit()) and re.fullmatch(r'(\d )?[A-Z]\w*( \+ (\d )?[A-Z]\w*)*',x)}
        for e in E: assert e in etq,(r,'étiquette absente',e,etq)
        for e in etq: assert e in E,(r,'étiquette fausse',e)
    for r,(e,TT) in dict(ca=({'CaCO3':-1,'CaO':1,'CO2':1},(298,700,1110,1111,1500)),nh=({'N2':-1,'H2':-3,'NH3':2},(298,464,700,900)),ho=({'H2O2':-2,'H2O':2,'O2':1},(273,320,373)),oz=({'O2':-3,'O3':2},(200,900,1500)),gl=(None,(243,273,290,303))).items():
        H=sum(n*Hf[x] for x,n in e.items()) if e else 6.01; S=sum(n*Sm[x] for x,n in e.items()) if e else 6010/273.15
        if not e: S=round(S,1)
        pg.evaluate(SET,[0,r]); run(pg,300)
        for T in TT:
            pg.evaluate(SET,[1,T]); run(pg,300); b,s=titre(pg); G=H-T*S/1000; m=re.search('ΔG° = ('+NB+') kJ',b); d=dec(m[1]); 
            if num(m[1])==0: ok(f'{r} ΔG {T} nul',m[1],G,.13 if e else .021)
            else: ok(f'{r} ΔG à {T}',m[1],G)
            m=re.search('('+NB+') ([−+]) ('+NB+') = ('+NB+') kJ',s); ok('ΔH',m[1],H); ok('|TΔS|',m[3],abs(T*S/1000)); ok('ΔG calcul',m[4],G); ok('soustraction',m[4],num(m[1])+(1 if m[2]=='+' else -1)*num(m[3]),0.11 if d==1 else .011)
            tx=' | '.join(lignes(pg)); assert f"{T}" in tx.replace('\u202f',''); ok('°C',re.search('('+NB+') °C',tx)[1],T-273.15)
        if H*S>0:
            for _ in range(60):
                b,s=titre(pg)
                pass; break
            pg.evaluate(SET,[0,r]); 
            for _ in range(40):
                run(pg,300); b,s=titre(pg)
                if 'ΔG° = 0 ' in b: break
            m=re.search('ΔG° = 0 (?:à|:) ('+NB+') K',b); ok(r+' T de bascule',m[1],H*1000/S); m=re.search(r'\(?('+NB+r')\)? ÷ \(?('+NB+r')\)? = ('+NB+') K',s); ok('ΔH en J',m[1],H*1000); ok('ΔS',m[2],S); ok('quotient écrit',m[3],num(m[1])/num(m[2]))
# --------- osmose
def osm(pg):
    I=dict(NaCl=2,glucose=1,uree=1,CaCl2=3,KBr=2)
    for s,C,T in [('NaCl',.15,37),('NaCl',.05,37),('NaCl',.3,20),('CaCl2',.1,25),('CaCl2',.33,5),('glucose',.3,37),('glucose',.21,12),('KBr',.095,40),('uree',.3,37),('NaCl',.4,0)]:
        pg.evaluate(SET,[0,s]); pg.evaluate(SET,[2,T]); pg.evaluate(SET,[1,C]); run(pg,3300); st=pg.evaluate(STATE); ro=st['ro']; o=I[s]*C; P=o*8.314462/101.325*(T+273.15); P2=o*.0821*(T+273.15)
        ok('osmolarité',re.search('= ('+NB+')',ro[0])[1],o); a=re.search('= ('+NB+')',ro[1])[1]; ok(f'Π dehors {s} {C}',a,P2); ok('Π contre R exact',a,P,.004*P+.02)
        tx=' | '.join(lignes(pg)); m=re.search(r'(\d) × (\d,\d+) × 0,0821 × (\d+,\d+)',tx); ok('i',m[1],I[s]); ok('C',m[2],C); ok('T',m[3],T+273.15); ok('produit écrit',a,num(m[1])*num(m[2])*.0821*num(m[3]))
        ton=ro[3].split('= ')[1]; ef=0 if s=='uree' else o; att='isotonique' if abs(ef-.3)<=.0201 else 'hypotonique' if ef<.3 else 'hypertonique'; assert ton==att,(s,C,ton,att)
        d=re.search('= ('+NB+')',ro[2])
        if d and s!='uree' and o>.182: ok('Π dedans = Π dehors à la fin',d[1],P2,.02*P2)
        ecl='éclaté' in tx or 'éclate' in titre(pg)[0]
        run(pg,3500); ecl='éclate' in titre(pg)[0]; assert ecl==(ef<.3/1.65),(s,C,'éclatement',ecl)
# --------- diagramme : autres équations que celles de la page
def if97(T):  # IAPWS-IF97, région 4, en atm
    n=[1167.0521452767,-724213.16703206,-17.073846940092,12020.82470247,-3232555.0322333,14.91510861353,-4823.2657361591,405113.40542057,-.23855557567849,650.17534844798]
    v=T+n[8]/(T-n[9]); A=v*v+n[0]*v+n[1]; B=n[2]*v*v+n[3]*v+n[4]; C=n[5]*v*v+n[6]*v+n[7]; return (2*C/(-B+math.sqrt(B*B-4*A*C)))**4/.101325
def isub(T): # IAPWS 2011
    t=T/273.16; return 611.657/101325*math.exp(1/t*sum(a*t**b for a,b in((-21.2144006,.00333333333),(27.3203819,1.20666667),(-6.1059813,1.70333333))))
def ifus(T):
    t=T/273.16; return 611.657/101325*(1+sum(a*(1-t**b) for a,b in((.119539337e7,3),(.808183159e5,.2575e2),(.33382686e4,.10375e3))))
def cvp(T): x=1-T/304.1282; return 7.3773/.101325*math.exp(304.1282/T*(-7.0602087*x+1.9391218*x**1.5-1.6463597*x**2-3.2995634*x**4))
def csu(T): x=1-T/216.592; return .51795/.101325*math.exp(216.592/T*(-14.740846*x+2.4327015*x**1.9-5.3061778*x**2.9))
def rho(T): x=1-T/304.1282; return math.exp(1.9245108*x**.34-.62385555*x**.5-.32731127*x**(10/6)+.39245142*x**(11/6)+1.7074879*x**.34+.8227467*x**.5+4.6008549*x+10.111178*x**(7/3)+29.742252*x**(14/3))
def inv(f,p,a,b):
    for _ in range(80):
        m=(a+b)/2
        if (f(m)-p)*(f(a)-p)>0: a=m
        else: b=m
    return a
def dia(pg):
    A=dict(e1=[('fusion','T',inv(lambda T:-ifus(T),-1,271,273.159)-273.15,.06),('ébullition','T',inv(if97,1,300,500)-273.15,.06)],e2=[('sublimation','T',inv(isub,.001,220,273)-273.15,.35)],e3=[('fusion','P',ifus(271.15),15)],c1=[('sublimation','T',inv(csu,1,150,216)-273.15,.15)],c2=[('fusion','T',216.592+(10-5.11)*.0495-273.15,.2),('ébullition','T',inv(cvp,10,217,304)-273.15,.3)],c3=[('liquéfaction','P',cvp(293.15),.8)],c4=[])
    for r,E in A.items():
        pg.evaluate(SET,[0,r]); vu=[]
        for _ in range(60):
            run(pg,200); b,s=titre(pg)
            if b not in vu: vu.append(b)
        F=[b for b in vu if re.match(NB+' (°C|atm) : ',b)]; print('  ',r,F)
        assert len(F)==len(E),(r,vu)
        for b,(nm,k,v,t) in zip(F,E):
            assert nm in b,(b,nm); ok(f'{r} {nm}',re.match(NB,b)[0],v,t+.5*10**-dec(re.match(NB,b)[0]))
    # courbe liquide-gaz du CO₂, volume bloqué
    pg.evaluate(SET,[0,'c5']); 
    for _ in range(40):
        run(pg,220); tx=' | '.join(lignes(pg)); m=re.search('('+NB+') °C',' | '.join(x for x in lignes(pg)[2:])); p=re.search('('+NB+') atm',' | '.join(x for x in lignes(pg)[2:])); q=re.search('liquide ('+NB+') fois',tx)
        T=num(m[1])+273.15
        if T<304.05: ok(f'CO₂ P({m[1]} °C)',p[1],cvp(T),.013*cvp(T)+.1)
        if q and T<303.5: ok(f'CO₂ ρL/ρG à {m[1]} °C',q[1],rho(T),.04*rho(T)+.05)
    # état annoncé contre courbes de référence, sur une grille (loin des courbes)
    for sid,Ts,fs in (('e1',range(-35,451,45),(-3,-1.5,0,1,2,2.6)),('c1',range(-115,60,18),(-.7,0,.5,1,1.6,2.4))):
        pg.evaluate(SET,[0,sid]); run(pg,400)
        for t in Ts:
            for f in fs:
                T=t+273.15; P=10**f
                if sid=='e1':
                    x='X' if T>647.1 and P>217.8 else 'G' if T>647.1 else ('L' if P>if97(T) else 'G') if T>273.16 else 'G' if P<isub(T) else 'S' if P<ifus(T) else 'L'; r=[if97(T)] if 273.16<T<647 else [isub(T),ifus(T)] if T<273.16 else [217.8]
                else:
                    fu=5.11*(1+1955.539*(T/216.592-1)+2055.4593*(T/216.592-1)**2) if T>216.592 else 0
                    x='S' if fu and P>fu else 'X' if T>304.13 and P>72.8 else 'G' if T>304.13 else ('L' if P>cvp(T) else 'G') if T>216.592 else 'S' if P>csu(T) else 'G'; r=[z for z in ((fu,cvp(T)) if 216.6<T<304 else (csu(T),) if T<216.592 else (72.8,fu)) if z]
                if any(abs(math.log10(P/z))<.12 for z in r) : continue
                pg.evaluate(SET,[1,t]); pg.evaluate(SET,[2,f]); run(pg,500); e=pg.evaluate(STATE)['ro'][2].split('= ')[1]; global N; N+=1
                if e!={'S':'solide','L':'liquide','G':'gaz','X':'fluide supercritique'}[x]: BAD.append((sid,t,P,e,x)); print('   ÉCART état',sid,t,P,e,x)
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        errs=[]; cx,pg=open_page(br,sid,538,errs=errs); n0=N; run(pg,500); {'cinetique':cin,'thermochimie':thermo,'proprietes-colligatives':osm,'diagramme-phases':dia}[sid](pg); print(sid,N-n0,'valeurs, erreurs',errs[:2],flush=True); cx.close()
    br.close()
print(N,'valeurs,',len(BAD),'écarts')
