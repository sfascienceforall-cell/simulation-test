"""Vérification indépendante : lit ce que la page affiche (canevas, lectures) et recalcule avec numpy/scipy, les fractions exactes et des énumérations.
Aucune formule de la page n'est reprise : urne énumérée boule par boule, anniversaires en fractions, IC par scipy.stats.t.interval, tests successifs par effectifs.
python3 verif.py"""
import re,sys,itertools,math
from fractions import Fraction as Q
import numpy as np
from scipy import stats
_a=sys.argv; sys.argv=['x']; from inter import SETR,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
KO=[]; N=[0]
def net(s): return re.sub(r'[\u202f\u00a0 %]','',s).replace('min','').replace('mmHg','').replace('−','-').replace(',','.')
def egal(nom,aff,vrai):
    a=net(aff).lstrip('>').lstrip('<'); d=len(a.split('.')[1]) if '.' in a else 0; vrai=float(vrai); N[0]+=1
    ok=abs(float(a)-vrai)<=0.5*10**-d*(1+1e-7)+1e-12
    if not ok: KO.append((nom,aff,vrai))
    return ok
def T(pg):
    s=pg.evaluate(STATE); L=sorted([t for t in s['texts'] if t['a']>.3],key=lambda t:(round(t['ym']/6),t['x0'])); return ' ¦ '.join(t['t'] for t in L),dict(x.split(' = ',1) for x in s['ro']),s['nt'],L
def rng(seed):
    a=[seed&0xffffffff]
    def f():
        a[0]=(a[0]+0x6D2B79F5)&0xffffffff; t=a[0]; t=((t^(t>>15))*(t|1))&0xffffffff; t^=(t+(((t^(t>>7))*(t|61))&0xffffffff))&0xffffffff; return ((t^(t>>14))&0xffffffff)/4294967296
    return f
def gauss(seed,n):
    r=rng(seed); return np.array([math.sqrt(-2*math.log(1-r()))*math.cos(2*math.pi*r()) for _ in range(n)])
def quart(d):   # médiane de chaque moitié (méthode du cours)
    d=sorted(d); return np.median(d[:len(d)//2]),np.median(d),np.median(d[(len(d)+1)//2:])
with sync_playwright() as p:
    br=p.chromium.launch()
    # 1. valeur extrême
    cx,pg=open_page(br,IDS[0],538); B0=[10,18,25,32,38,44,50,58,70,85]
    def abe(nom,v):
        t,r,nt,L=T(pg); q=quart(v); m=np.mean(v); s=np.std(v,ddof=1)
        egal(nom+' moyenne',r['Moyenne'],m); egal(nom+' médiane',r['Médiane'],q[1]); egal(nom+' s',r['Écart-type s'],s); a,b=r['Q1 – Q3'].split(' – '); egal(nom+' Q1',a,q[0]); egal(nom+' Q3',b,q[2])
        egal(nom+' s canevas',re.search(r's ≈ ([\d,]+) min',t).group(1),s); egal(nom+' moyenne canevas',re.search(r'moyenne ([\d,]+) min',t).group(1),m); g=re.search(r'de Q1 à Q3 : ([\d,]+) à ([\d,]+)',t); egal(nom+' Q1 c',g.group(1),q[0]); egal(nom+' Q3 c',g.group(2),q[2])
        g=re.search(r'\((\d+) \+ (\d+)\)/2 = ([\d,]+)',t)
        if g: d=sorted(v); assert (int(g.group(1)),int(g.group(2)))==(d[4],d[5]); egal(nom+' médiane c',g.group(3),q[1])
        g=re.search(r'(?:barrière|EIQ =) ([\d,]+)',t); bt=q[2]+1.5*(q[2]-q[0]); bl=q[0]-1.5*(q[2]-q[0]); at=[x for x in v if x>bt or x<bl]; assert bool(at)==('barrière de Tukey' in nt),(nom,at,nt); gn=re.search(r'Q3 \+ 1,5·EIQ = ([\d,]+) min',nt)
        if gn: egal(nom+' barrière (note)',gn.group(1),bt)
        if g: egal(nom+' barrière',g.group(1),bt); assert max(v)>bt
        if 'attente négative' in t or 'moyenne − s est négatif' in nt: assert m-s<0
        g=re.search(r'(\d+) patients sur 10',nt)
        if g: assert int(g.group(1))==sum(x<m for x in v),(nom,nt)
        return t
    for x in (85,240,0,41,130,199,7): pg.evaluate(SETR,[0,x]); run(pg,4500); abe(f'aberrante {x}',B0[:9]+[x])
    cx.close(); cx,pg=open_page(br,IDS[0],538); run(pg,11700); t,*_=T(pg); w=B0[:9]+[240]; assert 'Moyenne : 43 → 58,5 min' in t and np.mean(B0)==43 and np.mean(w)==58.5,t; run(pg,4000); assert '8 sur 10 sous la moyenne' in T(pg)[0] and sum(x<58.5 for x in w)==8; assert 's ≈ 23,5 min' in T(pg)[0] and '66,3' not in T(pg)[0]; run(pg,5000); g=re.search(r'Écart-type : ([\d,]+) → ([\d,]+)',T(pg)[0]); egal('démo s avant',g.group(1),np.std(B0,ddof=1)); egal('démo s après',g.group(2),np.std(w,ddof=1)); cx.close()
    # 2. écart-type et erreur standard
    cx,pg=open_page(br,IDS[1],538)
    for sg in (15,20,5,13):
        pg.evaluate(SETR,[1,sg])
        for n in (2,3,5,10,25,31,60,100,237,400):
            pg.evaluate(SETR,[0,n]); run(pg,2600); t,r,nt,L=T(pg); x=120+sg*gauss(1034,n); m,s=x.mean(),x.std(ddof=1); lo,hi=stats.t.interval(.95,n-1,loc=m,scale=stats.sem(x)); k=f'etes σ={sg} n={n}'
            egal(k+' s',r['Écart-type s'],s); egal(k+' ES',r['Erreur standard (s/√n)'],stats.sem(x)); a,b=r['IC à 95 %'].split(' à '); egal(k+' IC bas',a,lo); egal(k+' IC haut',b,hi); egal(k+' t',r['t (0,975 ; n − 1)'],stats.t.ppf(.975,n-1))
            g=re.findall(r'± ([\d,]+)',t); assert len(g)==3,(k,t[:200]); [egal(k+' barre '+nm,z,v) for nm,z,v in zip(('s','ES','IC'),g,(s,stats.sem(x),(hi-lo)/2))]; egal(k+' moyenne',re.search(r'moyenne de cet échantillon ¦ ([\d,]+)',t).group(1),m)
            assert ('ne contient pas' in nt)==(not lo<=120<=hi),k; g=re.search(r'(environ )?([\d,]+) fois plus petite',t); egal(k+' rapport',g.group(2),s/stats.sem(x))
    # échantillons : Math.random remplacé par une suite connue, écart-type des moyennes recalculé
    cx.close(); cx,pg=open_page(br,IDS[1],538); pg.evaluate("()=>{let k=0; Math.random=()=>{k=(k*16807+11)%2147483647; return k/2147483647}}"); k=0; G=[]
    for sg,n in ((15,25),(20,2),(8,400),(12,60)):
        pg.evaluate(SETR,[1,sg]); pg.evaluate(SETR,[0,n]); run(pg,2500); M=[(G[-1] if G else gauss(1034,400))[:n].mean()*sg]; pg.evaluate(BTN,'20 éch'); run(pg,2500)
        for _ in range(20): k=(k*16807+11)%2147483647; G.append(gauss(int(k/2147483647*4294967296),400)); M.append(G[-1][:n].mean()*sg)
        t=T(pg)[0]; g=re.search(r'écart-type des 21 moyennes : ± ([\d,]+)',t); egal(f'21 échantillons σ={sg} n={n}',g.group(1),np.std(M,ddof=1)); egal(f'bandeau σ={sg} n={n}',re.search(r'écart-type des moyennes ≈ ([\d,]+)',t).group(1),np.std(M,ddof=1)); g=re.search(r"l'estimait : ES = s/ ?¦? ?(\d+) ?¦? ? ≈ ([\d,]+)",t); egal(f'ES seule σ={sg} n={n}',g.group(2),stats.sem(G[-1][:n]*sg)); assert int(g.group(1))==n
    cx.close(); cx,pg=open_page(br,IDS[1],538); X=120+15*gauss(1034,400); run(pg,5900); e=[stats.sem(X[:n]) for n in (25,100,400)]
    t=T(pg)[0]; g=re.search(r'25 patients :.*?ES ≈ ([\d,]+).*?s ≈ ([\d,]+)',t); egal('démo ES 25',g.group(1),e[0]); egal('démo s 25',g.group(2),X[:25].std(ddof=1))
    run(pg,5000); g=re.search(r'100 patients : ES ≈ ([\d,]+) → ([\d,]+)',T(pg)[0]); egal('démo ES 25 (rappel)',g.group(1),e[0]); egal('démo ES 100',g.group(2),e[1]); run(pg,5200); g=re.search(r'400 patients : ES ≈ ([\d,]+) ; s ≈ ([\d,]+)',T(pg)[0]); egal('démo ES 400',g.group(1),e[2]); egal('démo s 400',g.group(2),X.std(ddof=1)); print('rapports des ES :',round(e[0]/e[1],2),round(e[1]/e[2],2),'; étendue à 25, 100, 400 :',[round(np.ptp(X[:n])) for n in (25,100,400)])
    run(pg,11700); t=T(pg)[0]; Z=[gauss(z,25) for z in [1034]+list(range(9567,9578))]; mm=[15*z.mean() for z in Z]; [egal('démo 12 moyennes',x,np.std(mm,ddof=1)) for x in re.findall(r'moyennes : ± ([\d,]+)',t)]; egal('démo ES du 12e',re.search(r'≈ ([\d,]+)',t[t.index("l'estimait"):]).group(1),15*stats.sem(Z[-1])); lo,hi=min(z.min() for z in Z)*15+120,max(z.max() for z in Z)*15+120; g=re.search(r'elle va de ([\d,]+) à ([\d,]+)',T(pg)[2]); E=[15*stats.sem(z) for z in Z]; egal('ES la plus petite',g.group(1),min(E)); egal('ES la plus grande',g.group(2),max(E)); print('ES des 12 échantillons',round(min(E),2),round(max(E),2)); print('écart-type des 12 moyennes',round(np.std(mm,ddof=1),3),'; tous les patients entre',round(lo,1),'et',round(hi,1)); assert 80<lo and hi<160
    print('s pour n = 25, σ = 15 : 95 % entre',[round(15*math.sqrt(stats.chi2.ppf(q,24)/24),1) for q in (.025,.975)],'; P(1re coïncidence à la 23e) =',round(float(np.prod([(365-i)/365 for i in range(22)])*22/365),4)); cx.close()
    # 3. arbre : toutes les paires ordonnées de boules numérotées
    cx,pg=open_page(br,IDS[2],538)
    for avec in (0,1):
        if avec: pg.evaluate(CHK,2)
        for R,B in ((5,3),(1,1),(1,10),(10,1),(10,10),(6,4),(3,7),(2,9)):
            pg.evaluate(SETR,[0,R]); pg.evaluate(SETR,[1,B]); run(pg,400); t,r,nt,L=T(pg); u=['R']*R+['B']*B; P=[(u[i],u[j]) for i in range(R+B) for j in range(R+B) if avec or i!=j]; n=len(P); c={a+b:sum(q==(a,b) for q in P) for a in 'RB' for b in 'RB'}; k=f'arbre R={R} B={B} remise={avec}'
            egal(k+' RR',r['P(2 rouges)'],c['RR']/n); egal(k+' mixte',r['P(1 de chaque)'],(c['RB']+c['BR'])/n); egal(k+' BB',r['P(2 bleues)'],c['BB']/n); egal(k+' 2e',r['P(2e rouge)'],(c['RR']+c['BR'])/n); assert Q(c['RR']+c['BR'],n)==Q(R,R+B)
            fr=[x['t'] for x in sorted([z for z in L if re.fullmatch(r'\d+/\d+|0',z['t']) and 402<z['ym']<435],key=lambda z:z['x0'])]; att=[f'{c[l]}/{n}' if c[l] else '0' for l in ('RR','RB','BR','BB')]; N[0]+=4
            if fr!=att: KO.append((k+' fractions',fr,att))
            pc=[x['t'].replace('calcul ','') for x in sorted([z for z in L if 'calcul ' in z['t'] and '%' in z['t'] and z['ym']>560],key=lambda z:z['x0'])]; [egal(k+' % '+l,a,100*c[l]/n) for l,a in zip(('RR','RB','BR','BB'),pc)]; assert len(pc)==4
    cx.close(); cx,pg=open_page(br,IDS[2],538); run(pg,27000); t=T(pg)[0]; r=rng(44); h=0; cc={'RR':0,'RB':0,'BR':0,'BB':0}
    for _ in range(500):
        a=r()*8<5; b=r()*7<(4 if a else 5); r(); h+=a and b; cc['RB'[not a]+'RB'[not b]]+=1
    assert f'2 rouges : {h} fois sur 500' in t,(h,t[:80]); egal('démo 500',re.search(r'soit ([\d,]+)',t).group(1),h/5); obs=re.findall(r'observé ([\d,]+)',t); [egal('démo observé '+l,z,cc[l]/5) for l,z in zip(('RR','RB','BR','BB'),obs)]; assert len(obs)==4; print('500 paires :',h,'fois deux rouges'); cx.close()
    # 4. anniversaires
    cx,pg=open_page(br,IDS[3],538)
    def pa(n):
        q=Q(1)
        for i in range(n): q*=Q(365-i,365)
        return 1-q
    for n in (23,2,3,4,10,30,41,57,65,72,80):
        pg.evaluate(SETR,[0,n]); run(pg,3500); t,r,nt,L=T(pg); a,b=pa(n),1-Q(364,365)**n; k=f'anniv n={n}'; egal(k+' doublon',r['P(au moins un doublon)'],a*100); egal(k+' toi',r["P(quelqu'un a ta date)"],b*100); egal(k+' paires',r['Paires dans le groupe'],len(list(itertools.combinations(range(n),2))))
        g=re.findall(r'1 − ([\d,]+) ≈ ([\d,]+)',t); assert len(g)==2,(k,t); egal(k+' q gauche',g[0][0],1-a); egal(k+' p gauche',g[0][1],a*100); egal(k+' q droite',g[1][0],1-b); egal(k+' p droite',g[1][1],b*100)
        for z in g: assert abs(1-float(z[0].replace(',','.'))-float(z[1].replace(',','.'))/100)<=.00051 if n<65 else True,(k,z)
        if n>3: assert str(366-n) in t.split(' ¦ '),(k,t)
    print('n minimal (doublon) :',next(n for n in range(1,99) if pa(n)>Q(1,2)),'; autres personnes pour ta date :',next(n for n in range(1,400) if 1-Q(364,365)**n>Q(1,2)))
    r=rng(6613); D=[int(r()*365) for _ in range(23)]; assert len(set(D[:22]))==22 and D[22] in D[:22] and 120 not in D; import datetime; print('23e :',(datetime.date(2027,1,1)+datetime.timedelta(D[22])).strftime('%d/%m'),'; ta date :',(datetime.date(2027,1,1)+datetime.timedelta(120)).strftime('%d/%m'))
    r=rng(88); g=[[int(r()*365) for _ in range(23)] for _ in range(200)]; h,m=sum(len(set(x))<23 for x in g),sum(120 in x for x in g); cx.close(); cx,pg=open_page(br,IDS[3],538); run(pg,10300); assert '12 juin : deux personnes' in T(pg)[0]; run(pg,1500); assert re.search(r'Un doublon : +¦ 50,7',T(pg)[0]); run(pg,3500); assert re.search(r'Ta date : +¦ 6,1',T(pg)[0]); run(pg,9500); t=T(pg)[0]; assert f'{h}/200' in t and f'{m}/200' in t and f'même date : {h} sur 200' in t and f'ta date : {m} sur 200' in t and '253 paires entre eux, contre 23' in t,(h,m,t[:90]); print('200 groupes :',h,m); cx.close()
    # 5. tests successifs, par effectifs exacts puis règle de Bayes en fractions
    cx,pg=open_page(br,IDS[4],538)
    for dep in (0,1):
        if dep: pg.evaluate(CHK,3)
        for pv,se,sp in ((2,95,98),(.1,95,98),(20,70,70),(20,99,99),(.1,70,70),(5,90,90),(7.3,84,93),(1,99,99)):
            pg.evaluate(SETR,[0,pv]); pg.evaluate(SETR,[1,se]); pg.evaluate(SETR,[2,sp]); run(pg,500); t,r,nt,L=T(pg); k=f'tests {pv} {se} {sp} dep={dep}'; P,Se,Fp=Q(str(pv))/100,Q(se,100),1-Q(sp,100); V=[]; M=[P]; S=[1-P]
            for j in range(3): M.append(M[-1]*(1 if dep and j else Se)); S.append(S[-1]*(1 if dep and j else Fp))
            vpp=[m/(m+s) for m,s in zip(M,S)]; egal(k+' RV+',r['RV+'],Se/Fp)
            for nm,j in (('Après 1 positif',1),('Après 2 positifs',2)):
                if '>' in r[nm]: assert vpp[j]>Q(9995,10000),(k,nm)
                else: egal(k+' '+nm,r[nm],vpp[j]*100)
            need=next((j for j in range(1,60) if (lambda m,s:m/(m+s))(P*Se**(1 if dep else j),(1-P)*Fp**(1 if dep else j))>Q(95,100)),None); N[0]+=1
            if r['Positifs pour dépasser 95 %']!=(str(need) if need else 'jamais'): KO.append((k+' besoin',r['Positifs pour dépasser 95 %'],need))
            col=[z for z in L if z['x0']>330 and 200<z['ym']<450]; mal=[z['t'] for z in col if 'malade' in z['t']]; sa=[z['t'] for z in col if 'sain' in z['t']]; pct=[z['t'] for z in sorted(col,key=lambda z:z['ym']) if '%' in z['t']]; assert len(mal)==len(sa)==len(pct)==3,(k,mal,sa,pct)
            for j in range(3):
                egal(k+f' malades {j+1}',re.sub('malades?','',mal[j]),round(10000*float(M[j+1])) if abs(10000*float(M[j+1])%1-.5)>1e-6 else math.floor(10000*float(M[j+1])+.5)); xs=10000*float(S[j+1]); N[0]+=1; (sa[j]=='< 1 sain' and xs<.5) or egal(k+f' sains {j+1}',re.sub('sains?','',sa[j]).replace('< 1','99999'),math.floor(xs+.5+1e-9))
                if '>' in pct[j]: assert vpp[j+1]>Q(9995,10000),(k,pct)
                else: egal(k+f' % {j+1}',pct[j],vpp[j+1]*100)
            c=re.search(r'cote \(malades / sains\) : (?:¦ )?([^¦p]*)',t).group(1).rstrip(' ,').split(' → '); [egal(k+f' cote {j}',z,M[j]/S[j]) for j,z in enumerate(c)]
    cx.close(); br.close()
print(N[0],'valeurs comparées ;',len(KO),'écarts'); [print('  KO',k) for k in KO[:40]]
