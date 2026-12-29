"""Valeurs affichées contre un calcul indépendant (lois, constantes CODATA, solveur numérique), sur des réglages variés.  python3 verif.py [filtre]"""
import sys, re, math, itertools, random
_a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir; from lib import *; sys.argv=_a
import numpy as np
from scipy.integrate import solve_ivp
F=sys.argv[1] if len(sys.argv)>1 else ''; n_ok=0; KO=[]
def num(s):
    s=s.replace('\u202f','').replace('\u00a0','').replace('−','-').replace(',','.').replace('≈','').strip(); m=re.match(r'[×+ ]*(-?[\d.]+)(?:·10(-?\d+))?',s); return float(m.group(1))*10**int(m.group(2) or 0) if m else None
def dec(s):
    m=re.search(r'(-?[\d.]+)(?:·10(-?\d+))?',s.replace('\u202f','').replace('−','-').replace(',','.')); d=m.group(1); return 10**(-(len(d.split('.')[1]) if '.' in d else 0)+int(m.group(2) or 0))
def eg(lab,txt,v,sig=None):
    """la valeur écrite est-elle l'arrondi de v ? (demi-unité du dernier chiffre écrit ; sig : chiffres significatifs pour les entiers arrondis)"""
    global n_ok
    x=num(txt); t=dec(txt)/2*1.0001
    if sig and abs(v)>=10**sig: t=max(t,10**(math.floor(math.log10(abs(v)))-sig+1)/2*1.0001)
    if x is None or abs(x-v)>t+1e-12*abs(v): KO.append((lab,txt,v))
    else: n_ok+=1
def vrai(lab,c,info=''):
    global n_ok
    if c: n_ok+=1
    else: KO.append((lab,info))
def lire(pg):
    s=pg.evaluate(STATE); T=' '.join(t['t'] for t in s['texts']); return dict(x.split(' = ',1) for x in s['ro']),T,s
with sync_playwright() as p:
    br=p.chromium.launch()
    def page(i): 
        cx,pg=open_page(br,i,538); return cx,pg,pg.evaluate(LIST)
    if F in 'condensation':
        cx,pg,L=page(IDS[0]); M={0:128,1:180.16,2:327}
        # masses moyennes : fréquences des acides aminés (UniProtKB/Swiss-Prot) et masses molaires libres
        fq=dict(A=8.25,R=5.53,N=4.06,D=5.46,C=1.38,Q=3.93,E=6.72,G=7.07,H=2.27,I=5.91,L=9.65,K=5.80,M=2.41,F=3.86,P=4.74,S=6.65,T=5.36,W=1.10,Y=2.92,V=6.86); ml=dict(A=89.09,R=174.20,N=132.12,D=133.10,C=121.16,Q=146.15,E=147.13,G=75.07,H=155.16,I=131.17,L=131.17,K=146.19,M=149.21,F=165.19,P=115.13,S=105.09,T=119.12,W=204.23,Y=181.19,V=117.15)
        moy=sum(fq[a]*ml[a] for a in fq)/sum(fq.values()); nuc=(331.22+307.20+347.22+322.21)/4; glc=6*12.011+12*1.008+6*15.999; print('masse moyenne acide aminé libre',round(moy,1),'; dNMP',round(nuc,1),'; glucose',round(glc,2),'; eau',round(2*1.008+15.999,3))
        for ty,n,cy in [(0,8,0),(0,51,0),(0,300,1),(1,3,0),(1,8,1),(1,37,0),(1,300,0),(2,2,0),(2,12,1),(2,64,0)]:
            agir(pg,f'2=0;0={ty};1={n};2={cy};@4000',L); r,T,_=lire(pg); b=n if cy else n-1; lab=f'condensation {ty} n={n} cy={cy}'
            eg(lab+' liaisons',r['Liaisons formées'],b); eg(lab+' eau',r['H₂O libérées'],b); eg(lab+' masse',r['Masse du polymère (g/mol)'],n*M[ty]-b*18.02); eg(lab+' somme',r['Somme des monomères libres (g/mol)'],n*M[ty])
            m=re.search(r'eau : (\d+) × 18,02 ([=≈]) ([\d\u202f,]+)',T); 
            if m: eg(lab+' eau g/mol',m.group(3),b*18.02); vrai(lab+' signe =',(m.group(2)=='=')==(abs(num(m.group(3))-round(b*18.02,6))<1e-9),m.group(0))
        for cut in ((131,430),(235,430)):
            agir(pg,f'2=0;0=0;1=8;@600;c:{cut[0]},{cut[1]};@4000',L); r,T,_=lire(pg); vrai('coupure : 6 liaisons, 2 morceaux',r['Liaisons formées']=='6' and '− 2 morceaux = 6' in T,T[:90])
        cx.close()
    if F in 'surface':
        cx,pg,L=page(IDS[1])
        def centre(tau,N=400):   # différences finies pour u = r·c, sans série
            h=1/N; x=np.linspace(0,1,N+1)
            def f(t,u): d=np.zeros_like(u); d[1:-1]=(u[2:]-2*u[1:-1]+u[:-2])/h/h; return d
            u0=np.zeros(N+1); u0[-1]=1; s=solve_ivp(f,(0,tau),u0,method='BDF',rtol=1e-8,atol=1e-10); u=s.y[:,-1]; return (u[1]/x[1]*4-u[2]/x[2])/3
        c62=centre(1/6); print('concentration au centre à t = r²/6D :',round(c62,4)); vrai('62 % au centre',abs(c62-.617)<.003,c62)
        for R,N,mv,D_ in [(5,0,1,100),(20,0,1,100),(20,2,1,100),(10,0,20,100),(.5,0,1,1000),(60,1,30,10),(33.5,2,7,430),(1,0,1,10),(12,1,1,50)]:
            agir(pg,f'0={R};1={N};2={mv};3={D_};4=0;@2500',L); r,T,_=lire(pg); k={0:1,1:8,2:64}[N]; V=4/3*math.pi*R**3; rs=(3*V/k/4/math.pi)**(1/3); S=k*4*math.pi*rs*rs*mv; lab=f'surface r={R} N={k} mv={mv} D={D_}'
            eg(lab+' S',r['Surface S (totale)'],S); eg(lab+' V',r['Volume V (total)'],V); eg(lab+' S/V',r['S/V'],S/V,3); eg(lab+' cube',r['S/V du cube de même volume'],6*V**(2/3)/V,3)
            tt=r['Temps de diffusion t'].split(' = ')[1]; eg(lab+' t',tt,rs*rs/6/D_*(1000 if 'ms' in tt else 1)); m=re.search(r'S/V = ([\d,]+) µm',T); eg(lab+' bandeau',m.group(1),S/V,2)
        vrai('cube +24 %',abs(6/(36*math.pi)**(1/3)-1.241)<.001); vrai('64 × r=5 : S × 4',abs(64*25/400-4)<1e-9)
        cx.close()
    if F in 'couplage':
        cx,pg,L=page(IDS[2]); RT=8.314462618e-3*310.15; print('RT',RT)
        for a,d,pp,g in [(5,.5,5,14.2),(.5,5,5,45),(10,.01,1,0),(3.3,1.27,8.5,31.6),(.5,5,10,60),(7.9,.08,2,52)]:
            agir(pg,f'0=1;1={a};2={d};3={pp};4={g};@2500',L); r,T,_=lire(pg); q=(d*1e-3)*(pp*1e-3)/(a*1e-3); G=-30.5+RT*math.log(q); lab=f'couplage {a} {d} {pp} {g}'
            eg(lab+' ATP',r["ΔG de l'hydrolyse de l'ATP"],G); eg(lab+' rapport',r['ATP / ADP'],a/d,3); eg(lab+' total',r['ΔG de la réaction couplée'].replace('+',''),g+G); u,v=r["log₁₀([produit]/[réactif]) à l'équilibre : seule / couplée"].split(' / '); eg(lab+' K1',u,-g/RT/math.log(10)); eg(lab+' K2',v,-(g+G)/RT/math.log(10))
            vrai(lab+' verdict',('avance' in T.split('kJ/mol')[1][:60] and g+G<0) or ('ne suffit pas' in T and g+G>0),T[:120])
        cx.close()
    if F in 'maturation':
        cx,pg,L=page(IDS[3]); EX=[120,90,100,60,209]; B='UCAG'; CODE="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"; A3=dict(F='Phe',L='Leu',S='Ser',Y='Tyr',C='Cys',W='Trp',P='Pro',H='His',Q='Gln',R='Arg',I='Ile',M='Met',T='Thr',N='Asn',K='Lys',V='Val',A='Ala',D='Asp',E='Glu',G='Gly')
        vrai('total',sum(EX)+1800+2500+900+3200==8979); vrai('6,4 %',round(579/8979*100,1)==6.4)
        for sk in itertools.product((0,1),repeat=3):
            agir(pg,f'1=200;2={sk[0]};3={sk[1]};4={sk[2]};@7500',L); r,T,s=lire(pg); l=sum(e for i,e in enumerate(EX) if not (1<=i<=3 and sk[i-1])); lab=f'maturation {sk}'; ok=l%3==0
            eg(lab+' nt',r['ARNm mature (sans la queue)'],l); vrai(lab+' cadre',r['Cadre de lecture'].startswith('conservé' if ok else 'décalé') and ok==(not sk[1]),r['Cadre de lecture'])
            if ok: vrai(lab+' aa',f"({l//3-1} acides" in r['Cadre de lecture'])
            t=[x['t'] for x in s['texts']]; let=[x for x in t if re.fullmatch('[ACGU]',x)]; aa=[x for x in t if x in A3.values()]; rg=len(let)//9; cod=[''.join(let[3*i:3*i+3]) for i in range(3*rg)]; vrai(lab+' codons',rg==(2 if any(sk) else 1) and [A3[CODE[16*B.index(c[0])+4*B.index(c[1])+B.index(c[2])]] for c in cod]==aa,(cod,aa))
            if rg==2: n1,n2=''.join(let[:9]),''.join(let[9:]); vrai(lab+' lecture normale et nouvelle : même suite de lettres',(n1==n2) if ok else n1[1:]==n2[:8],(n1,n2))
            # suite de lettres : la même dans les deux lectures, à la lettre de E3 près
            if l%3: vrai(lab+' reste',f'3 × {l//3} + {l%3}' in T,T[-200:])
        cx.close()
    if F in 'pcr':
        cx,pg,L=page(IDS[4]); NAv=6.02214076e23; mbp=(331.22+322.21+347.22+307.20)/4*2-2*18.015; print('masse molaire moyenne d’une paire de bases',round(mbp,1))
        for n,N0,E,s_ in [(30,3,100,500),(25,3,90,500),(25,3,100,500),(27,1,100,1000),(40,6,85,2000),(0,0,70,100),(33,2,95,300)]:
            agir(pg,f'0=1;1={n};2={N0};3={E};4={s_};@5500',L); r,T,s=lire(pg); N=10.0**N0
            for _ in range(n): N*=(1+E/100)/(1+E/100*(N/1e12)**2)
            lab=f'pcr {n} 1e{N0} {E} {s_}'; eg(lab+' N',r['Copies après n cycles'],N,2); eg(lab+' facteur',r["Facteur d'amplification"],N/10**N0,2); ng=N*s_*617.96/NAv*1e9; eg(lab+' masse',r["Masse d'ADN dans le tube"],ng,2); vrai(lab+' visible',('oui' in r['Bande visible ?'])==(ng>=5),(ng,r['Bande visible ?']))
            # repères du gel : distance linéaire en log(taille)
            Y={}; 
            for x in s['texts']:
                q=x['t'].replace('\u202f','')
                if q in('3000','2000','1500','1000','750','500','300','200','100') and x['x1']<140: Y[int(q)]=(x['y0']+x['y1'])/2
            if len(Y)==9: xs=np.log10(list(Y)); ys=np.array(list(Y.values())); c=np.polyfit(xs,ys,1); vrai(lab+' échelle',np.abs(np.polyval(c,xs)-ys).max()<.8 and c[0]<0,np.abs(np.polyval(c,xs)-ys).max())
            else: vrai(lab+' échelle lisible',False,Y)
        vrai('théorie : 1 000 copies, 25 cycles',abs(1000*2**25/3.36e10-1)<.01 and abs(1000*1.9**25/9.3e9-1)<.01)
        cx.close()
    br.close()
print(n_ok,'valeurs justes,',len(KO),'écarts'); [print('  ÉCART',k) for k in KO[:30]]
