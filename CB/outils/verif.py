"""Vérification indépendante : on lit ce que la page AFFICHE et on le compare à un calcul fait ici à partir des lois
(comptage d'électrons, vecteurs construits avec les angles, Clausius-Clapeyron intégrée, Jurin par équilibre des forces, Laplace par travail)."""
import math, re, itertools, sys
from lib import *
SET="""(L)=>{L.forEach(([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i]; const s=c.querySelector('select'), r=c.querySelector('input[type=range]'), k=c.querySelector('input[type=checkbox]'); if(s){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));} else if(r){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));} else if(k){k.click();} else c.querySelectorAll('.seg button')[v].click();})}"""
num=lambda t:[float(x.replace('−','-').replace('+','').replace(',','.').replace('\u202f','').replace(' ','')) for x in re.findall(r'[−+-]?\d+(?:[  \u202f]\d{3})*(?:,\d+)?',t)]
ok=ko=0
def chk(nom,aff,att,tol):
    global ok,ko
    if abs(aff-att)<=tol+1e-9: ok+=1
    else: ko+=1; print('  ÉCART',nom,'affiché',aff,'attendu',round(att,5))
def lire(pg): s=pg.evaluate(STATE); return {r.split(' = ')[0]:r.split(' = ',1)[1] for r in s['ro']}, s['texts'], s['nt']
with sync_playwright() as p:
    br=p.chromium.launch()
    def ouvre(sid): return open_page(br,sid,538)
    # 1. charges formelles : graphe moléculaire, électrons comptés un à un
    cx,pg=ouvre('uc-c03-charge-formelle'); val=dict(S=6,P=5,Cl=7,O=6,N=5,C=4); chi=dict(O=3.44,Cl=3.16,N=3.04,S=2.58,C=2.55,P=2.19)
    def struct(cent,lig,ords,q):
        # chaque ligand complète son octet ; le reste des électrons va au central
        tot=sum(val[x] for x in lig)+val[cent]-q; lp=[8-2*o for o in ords]; reste=tot-sum(lp)-2*sum(ords); assert reste>=0
        return [val[x]-l-o for x,l,o in zip(lig,lp,ords)], val[cent]-reste-sum(ords), 2*sum(ords)+reste
    best={}
    for key,cent,lig,q,L in (('so4','S','OOOO',-2,None),('po4','P','OOOO',-3,None),('clo4','Cl','OOOO',-1,None),('co2','C','OO',0,[(2,2),(3,1)]),('nco','C','NO',-1,[(2,2),(3,1),(1,3)]),('n2o','N','NO',0,[(2,2),(3,1),(1,3)])):
        L=L or [tuple([2]*k+[1]*(4-k)) for k in range(5)]; res=[]
        for i,o in enumerate(L):
            f,fc,ne=struct(cent,list(lig),o,q); res.append((sum(map(abs,f))+abs(fc),-sum(-x*chi[a] for a,x in list(zip(lig,f))+[(cent,fc)] if x<0),i))
            pg.evaluate(SET,[[0,key],[1,i if len(lig)==4 else i+1]]); run(pg,9000,100); ro,tx,nt=lire(pg)
            g={}; 
            for part in ro['Charges formelles'].split(' · '):
                m=re.match(r'(?:(\d+) )?(\w+) : ([+−]?\d+)',part); g.setdefault((m[2]),[]).extend([int(m[3].replace('−','-'))]*int(m[1] or 1))
            att={}; 
            for a,x in list(zip(lig,f))+[(cent,fc)]: att.setdefault(a,[]).append(x)
            for a in att:
                if sorted(att[a])==sorted(g.get(a,[])): ok+=1
                else: ko+=1; print('  ÉCART',key,i,a,g.get(a),att[a])
            chk(f'{key}{i} somme',num(ro['Somme des charges formelles'])[0],sum(f)+fc,0); chk(f'{key}{i} e-',num(ro["Électrons autour de l'atome central"])[0],ne,0); assert sum(f)+fc==q
        best[key]=min(res)[2]
        # la page annonce-t-elle la même meilleure structure ?
        for i in range(len(L)):
            pg.evaluate(SET,[[0,key],[1,i if len(lig)==4 else i+1]]); run(pg,9000,100); t=' '.join(x['t'] for x in lire(pg)[1]); v='la meilleure' in t
            if v==(i==best[key]): ok+=1
            else: ko+=1; print('  ÉCART meilleure',key,i,v)
    print('charges formelles : meilleures',best); cx.close()
    # 2. moments dipolaires : somme par angles de liaison (formules géométriques), pas par coordonnées
    cx,pg=ouvre('uc-c03-moment-dipolaire'); r=math.radians; T=math.degrees(math.acos(-1/3))
    att={'h2o':2*1.51*math.cos(r(104.5/2)),'co2':0,'nh3':3*1.31*math.sqrt((1+2*math.cos(r(107.0)))/3),'bf3':0,'ccl4':0,'chcl3':1.5,'ch2cl2':2*1.5*math.cos(r(T/2)),'ch3cl':1.5,'ch2o':2.3,'cis':2*1.5*math.cos(r(90-(180-124)))if 0 else 2*1.5*math.sin(r(56)),'trans':0,'ortho':2*1.5*math.cos(r(30)),'meta':2*1.5*math.cos(r(60)),'para':0,'xef4':0}
    exp={'h2o':1.85,'co2':0,'nh3':1.47,'bf3':0,'ccl4':0,'chcl3':1.04,'ch2cl2':1.60,'ch3cl':1.87,'ch2o':2.33,'cis':1.90,'trans':0,'ortho':2.50,'meta':1.72,'para':0,'xef4':0}
    for q,m in att.items():
        pg.evaluate(SET,[[0,q]]); run(pg,7000,100); ro,_,_=lire(pg); chk('μ '+q,num(ro['μ calculé (modèle)'])[0],m,0.0051); chk('μexp '+q,num(ro['μ mesuré'])[0],exp[q],0)
        if (m>1e-6)==(ro['Polaire ?']=='oui'): ok+=1
        else: ko+=1; print('  ÉCART polaire',q)
    cx.close()
    # 3. pourcentage ionique
    cx,pg=ouvre('uc-c03-pourcentage-ionique'); D0=1e-21/299792458; e=1.602176634e-19
    for q,mu,d,x in (('h2',0,74.1,0),('hi',.45,160.9,.46),('hbr',.83,141.4,.76),('hcl',1.11,127.4,.96),('hf',1.83,91.7,1.78),('nacl',9.0,236.1,2.23),('kcl',10.27,266.7,2.34),('lif',6.33,156.4,3.0)):
        pg.evaluate(SET,[[0,q]]); run(pg,3000,100); ro,_,_=lire(pg); ed=e*d*1e-12/D0; chk('ed '+q,num(ro['e·d (100 % ionique)'])[0],ed,.0056); chk('% '+q,num(ro['% ionique (mesuré)'])[0],100*mu/ed,.51); chk('Pauling '+q,num(ro['% ionique (Pauling)'])[0],100*(1-math.exp(-x*x/4)),.501); chk('δ '+q,num(ro['Charge partielle δ'])[0],mu/ed,.0051)
    for x in (.5,1.3,2.7):
        pg.evaluate(SET,[[1,x]]); run(pg,500,100); ro,_,_=lire(pg); chk(f'Pauling {x}',num(ro['% ionique (Pauling)'])[0],100*(1-math.exp(-x*x/4)),.501)
    cx.close()
    # 4. Clausius-Clapeyron : intégration numérique de dP/dT = ΔH·P/(R·T²)
    cx,pg=ouvre('uc-c04-clausius-clapeyron')
    def Pv(H,T0,T,n=4000):
        P=101.325; h=(T-T0)/n; t=T0; f=lambda t,P:H*P/(8.314*t*t)
        for _ in range(n):
            k1=f(t,P);k2=f(t+h/2,P+h/2*k1);k3=f(t+h/2,P+h/2*k2);k4=f(t+h,P+h*k3); P+=h*(k1+2*k2+2*k3+k4)/6; t+=h
        return P
    def Teb(H,T0,Pe):
        a,b=250,430
        for _ in range(40):
            m=(a+b)/2
            if Pv(H,T0,m,400)<Pe: a=m
            else: b=m
        return a-273.15
    for q,H,T0 in (('h2o',40650,373.15),('etoh',38600,351.45),('ace',29100,329.2),('eth',26500,307.7),('benz',30800,353.2),('meoh',35200,337.7)):
        for t,Pe in ((25,70),(60,250)):
            pg.evaluate(SET,[[0,q],[2,t],[3,Pe]]); run(pg,800,100); ro,tx,nt=lire(pg); P=Pv(H,T0,t+273.15); a=num(ro['Pvap à T'])[0]; chk(f'P {q} {t}',a,P,.006 if P<10 else .06); tb=Teb(H,T0,Pe); chk(f'Teb {q} {Pe}',num(ro["T d'ébullition sous Pext"])[0],tb,.06); chk('pente '+q,num(ro['Pente −ΔHvap/R'])[0],-H/8.314,.6)
            if (t>=tb)==(ro['Bécher ouvert']=='il bout'): ok+=1
            else: ko+=1; print('  ÉCART ébullition',q,t,Pe,tb)
    cx.close()
    # 5. ébullition : droite des moindres carrés refaite avec la formule matricielle, extrapolée à la période 2
    cx,pg=ouvre('uc-c04-forces-ebullition')
    H={0:(-161.5,-111.9,-88.5,-52),1:(-33.3,-87.7,-62.5,-17),2:(100,-60.3,-41.3,-2),3:(19.5,-85,-66.4,-35.4)}
    for i,t in H.items():
        x=(3,4,5); y=t[1:]; n=3; b=(n*sum(a*c for a,c in zip(x,y))-sum(x)*sum(y))/(n*sum(a*a for a in x)-sum(x)**2); a0=(sum(y)-b*sum(x))/n; pg.evaluate(SET,[[1,i]]); run(pg,16000,100); ro,_,_=lire(pg); chk(f'écart groupe {14+i}',num(ro['Écart à la tendance'])[0],t[0]-(a0+2*b),.51)
    cx.close()
    # 6. tension : hauteur par équilibre 2πrγcosθ = ρgπr²h ; alvéole : dW = γ·dA = ΔP·dV
    cx,pg=ouvre('uc-c04-tension-superficielle')
    for q,g,rho,th in (('eau',.0720,997,0),('etoh',.0223,789,0),('hg',.485,13534,140),('surf',.025,998,0)):
        for rr in (.5,.17,1.4):
            R=rr*1e-3; F=2*math.pi*R*g*math.cos(math.radians(th)); h=F/(rho*9.81*math.pi*R*R)*1000; pg.evaluate(SET,[[1,q],[2,rr]]); run(pg,6000,100); ro,tx,_=lire(pg); chk(f'h {q} {rr}',num(ro['Hauteur h'])[0],h,.051); big=' '.join(x['t'] for x in tx if 10<x['y0']<48); chk(f'h bandeau {q} {rr}',num(big)[0]*(-1 if 'descend' in big else 1),h,.051)
    pg.evaluate(SET,[[0,1]])
    for g,A,B in ((50,100,150),(5,100,150),(33,45,220)):
        pg.evaluate(SET,[[3,g],[4,A],[5,B]]); run(pg,800,100); ro,_,_=lire(pg); f=lambda r:g*1e-3*(4*math.pi*((r+1e-4)**2-r*r)*1e-12)/(4/3*math.pi*((r+1e-4)**3-r**3)*1e-18)
        chk(f'ΔP1 {g} {A}',num(ro["ΔP dans l'alvéole 1"])[0],f(A),max(.06,f(A)*3e-3 if f(A)<100 else .51)); chk(f'ΔP2 {g} {B}',num(ro["ΔP dans l'alvéole 2"])[0],f(B),max(.06,.51 if f(B)>=100 else .06))
    # volume conservé quand le passage s'ouvre
    pg.evaluate(SET,[[3,50],[4,100],[5,150],[6,1]]); run(pg,1200,50); r=pg.evaluate("[...document.querySelectorAll('.simhost input[type=range]')].slice(2).map(e=>+e.value)"); tx=[x['t'] for x in lire(pg)[1] if x['t'].startswith('r = ')]; a,b=[num(t)[0] for t in tx]; chk('volume conservé',(a**3+b**3)**(1/3),(100**3+150**3)**(1/3),1.0); print('  alvéoles après 1,2 s :',a,b)
    cx.close(); br.close()
print('valeurs conformes',ok,'· écarts',ko)
