"""Valeurs affichées contre un calcul indépendant (dénombrement des chromosomes, modèle de chiasmas, tables de croisement), sur des réglages variés.  python3 verif.py [filtre]"""
import sys, re, math, itertools, collections
_a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir; from lib import *; sys.argv=_a
from fractions import Fraction as Fr
F=sys.argv[1] if len(sys.argv)>1 else ''; n_ok=0; KO=[]
def vrai(lab,c,info=''):
    global n_ok
    if c: n_ok+=1
    else: KO.append((lab,info))
nb=lambda s: float(s.replace('\u202f','').replace('\u00a0','').replace('−','-').replace(',','.'))
def lire(pg): s=pg.evaluate(STATE); return dict(x.split(' = ',1) for x in s['ro']),[t['t'] for t in s['texts']],s
with sync_playwright() as p:
    br=p.chromium.launch()
    def page(i): cx,pg=open_page(br,IDS[i],538); return cx,pg,pg.evaluate(LIST)
    # ---------- 1. gamétogenèse : une cellule = ensemble de chromosomes à 1 ou 2 chromatides ----------
    if F in 'gameto':
        G=23; c1=lambda L: sum(L)/G   # 1c = 23 chromatides
        g1=[1]*46; s=[2]*46; m1=s[:23]; m2=[1]*23
        assert (len(g1),sum(g1),c1(g1))==(46,46,2) and (len(s),sum(s),c1(s))==(46,92,4) and (len(m1),sum(m1),c1(m1))==(23,46,2) and (len(m2),sum(m2),c1(m2))==(23,23,1)
        pl=lambda L:'2n' if len(L)==46 else 'n'
        SP={3:(g1,1),14:(s,1),25:(s,1),37:(s,1),45:(s,1),55:(m1,2),64:(m1,2),73:(m2,4),88:(m2,4),100:(m2,4)}
        cx,pg,L=page(0)
        for x,(ce,n) in SP.items():
            agir(pg,f'0=0;1={x};@60',L)
            if x==14: continue
            r,T,_=lire(pg); vrai(f'sperm {x} %',r['Ploïdie']==pl(ce) and r['ADN par cellule']==f'{c1(ce):.0f}c' and r['Cellules']==str(n) and f'{c1(ce):.0f}c' in T,(r,pl(ce),c1(ce),n))
        spz=m2; ov2=m1; ovule=m2
        for x,ce,plo in ((2,g1,'2n'),(14,s,'2n'),(25,s,'2n'),(38,s,'2n'),(50,s,'2n'),(63,ov2,'n'),(70,ov2,'n'),(77,ov2+spz,'n + n'),(86,ovule+spz,'n + n'),(97,ovule+spz,'2n')):
            agir(pg,f'0=1;1={x};@60',L); r,T,_=lire(pg); vrai(f'ovo {x} %',r['Ploïdie']==plo and r['ADN par cellule']==f'{c1(ce):.0f}c' and T.count(f'{c1(ce):.0f}c')>=(1 if c1(ce)==3 else 2),(r,c1(ce)))
        for g,n in ((0,2),(1,3)): agir(pg,f'0=1;2={g};1=86;@60',L); r,T,_=lire(pg); vrai('globules',r['Cellules']==f'1 + {n} globules' and f'1 ovule, {n} globules polaires' in ''.join(T),r)
        # embryon : volume total constant → diamètre 120/∛N ; heures : consensus d'Istanbul (26, 44, 68, 92, 116 h)
        for u,n,h in ((.3,1,None),(1.6,2,26),(3,4,44),(4.2,8,68),(5.2,16,92),(6.4,32,92),(7.2,64,None),(9.5,100,None)):
            agir(pg,f'0=2;1={u/16*100:.0f};@60',L); r,T,_=lire(pg); V0=math.pi/6*120**3; d=(V0/n*6/math.pi)**(1/3); J=''.join(T); m=re.search(r"cellule : (?:≈ )?(\d+) µm",J); vrai(f'embryon {n}',m and int(m.group(1))==round(d) and (h is None or f'{h} h' in J),(J[:90],d))
        D8=open('/home/claude/vague7/BB/src/data8.js').read(); P=eval(re.search(r'P:(\[\[.*?\]\])',D8).group(1)); B=eval(re.search(r'B:(\[.*?\])',D8).group(1)); K=re.search(r'K:"(\d+)"',D8).group(1)
        vrai('cellules dessinées',[len(x)//3 for x in P]==[1,2,4,8,16,32,64,100] and len(B)==300 and K.count('1')==30,[len(x)//3 for x in P])
        # volume de la réunion des cellules dessinées (Monte-Carlo) : celui du zygote, à 6 % près
        import numpy as np; rg=np.random.default_rng(1); Rr=eval(re.search(r'R:(\[.*?\])',D8).group(1)); X=rg.uniform(-95,95,(200000,3))
        for q,r0 in zip(P,Rr):
            C=np.array(q,float).reshape(-1,3); a=b=r0; 
            if len(C)==2: a,b=54.,37.
            ins=np.zeros(len(X),bool)
            for z in C: ax=z/np.linalg.norm(z) if len(C)==2 else np.array([1,0,0]); d=X-z; t=d@ax; ins|=((d**2).sum(1)-t*t)/a**2+t*t/b**2<1
            vol=ins.mean()*190**3; vrai(f'volume {len(C)} cellules',abs(vol/V0-1)<.06,vol/V0)
        a,b,rs=[float(re.search(k+r':([\d.]+)',D8).group(1)) for k in ('a','b','rs')]; ri=float(re.search(r'ri:([\d.]+)',D8).group(1)); vrai('volume d\'une cellule du trophoblaste',abs(4/3*math.pi*(a/1.3)**2*b/(V0/100)-1)<.03 and abs(4/3*math.pi*ri**3/(V0/100)-1)<.02,(a,b,ri))
        cx.close()
    # ---------- 2. caryotype : méiose simulée objet par objet ----------
    if F in 'caryotype':
        LG={1:248956422,2:242193529,3:198295559,4:190214555,5:181538259,6:170805979,7:159345973,8:145138636,9:138394717,10:133797422,11:135086622,12:133275309,13:114364328,14:107043718,15:101991189,16:90338345,17:83257441,18:80373285,19:58617616,20:64444167,21:46709983,22:50818468,'X':156040895,'Y':57227415}
        MB=dict((k if k in 'XY' else int(k),int(v)) for k,v in re.findall(r'(\d+|X|Y): \[(\d+), \d+\]',open('/home/claude/vague7/BB/src/caryotype.js').read())); vrai('longueurs GRCh38',all(abs(MB[k]-v/1e6)<=.51 for k,v in LG.items()),MB)
        def meiose(pere,sexuelle,div,cel):
            """renvoie les 4 gamètes : liste de chromosomes de la paire étudiée"""
            H=(['X','Y'] if pere else ['X','X']) if sexuelle else ['21','21']; 
            if div==1: ii=[[H[0],H[1]],[]]; err=None
            else: ii=[[H[0]],[H[1]]]; err=cel
            g=[]
            for k,ce in enumerate(ii):
                if err==k: g+= [[ce[0],ce[0]],[]] if k==0 else [[],[ce[0],ce[0]]]
                else: g+=[list(ce),list(ce)]
            return g
        NOMS={'47,XXY':'Klinefelter','45,X':'Turner','47,XXX':'triple X'}
        cx,pg,L=page(1); pg.evaluate("()=>{const x=document.querySelector('.simhost canvas').getContext('2d'),f=x.createLinearGradient;window.__G=0;x.createLinearGradient=function(a,b,c,d){if(b===0&&d===0&&(Math.abs(c-a-7.4)<.01||Math.abs(c-a-9.5)<.01))window.__G++;return f.apply(x,arguments)}}"); W=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); g2=(W-20)/8; rf=min(38,g2-5.5)
        for sexu,pere,div,cel,sp in itertools.product((0,1),(0,1),(1,2),(0,1),('X','Y')):
            if cel==1 and not (sexu and pere and div==2): continue
            if sexu and pere and sp=='Y': continue
            gm=meiose(pere,sexu,div,cel); agir(pg,f'0={sexu};1={pere};2={div-1};3={cel};4={"XY".index(sp)};b:Rejouer;@14000',L); an=sum(len(z)!=1 for z in gm)
            for i in range(4):
                agir(pg,f'c:{W/2+(2*i-3)*g2},{90+12+rf};@3600',L); r,T,_=lire(pg); J=''.join(T)
                autre=['X'] if sexu and pere else [sp] if sexu else ['21']; z=gm[i]+autre
                if sexu: sx=''.join(sorted(z)); n=44+len(z); att=f'{n},{sx}'
                else: n=44+len(z); sx=''.join(sorted('X'+sp)); att=f'{n},{sx}'+(',+21' if len(z)==3 else ',−21' if len(z)==1 else '')
                pg.evaluate('window.__G=0'); pg.evaluate('__S.step(16)'); nd=pg.evaluate('window.__G')/2
                nat={2:'n + 1',1:'n (normale)',0:'n − 1'}[len(gm[i])]
                vrai(f'{(sexu,pere,div,cel,sp)} gamète {i}',r['Caryotype du zygote']==att and r['Chromosomes du zygote']==str(n) and r['Cellules anormales sur 4']==f'{an} / 4' and r['Cellule choisie']==nat and att in J and nd==n and (NOMS.get(att,'') in J) and (att!='45,Y' and att[:2]!='45' or att=='45,X' or 'non viable' in J),(r,att,n,an,nd,J[:120]))
        cx.close()
    # ---------- 3. liaison : tétrades avec chiasmas, tirage, test d'ajustement ----------
    if F in 'liaison':
        def attendus(a,b,co,N):
            """8 classes par énumération des tétrades : un chiasma touche 2 chromatides sur 4"""
            a,b=Fr(a,100),Fr(b,100); co=Fr(round(co*10),10); d=co*a*b; P={(0,0):1-2*a-2*b+2*d,(1,0):2*(a-d),(0,1):2*(b-d),(1,1):2*d}; assert sum(P.values())==1; R=collections.Counter()
            for (x,y),pr in P.items():
                ch=[['A','B','C'],['A','B','C'],['a','b','c'],['a','b','c']]
                if x:
                    for l in (1,2): ch[1][l],ch[2][l]=ch[2][l],ch[1][l]
                if y: ch[1][2],ch[2][2]=ch[2][2],ch[1][2]
                for z in ch: R[''.join(z)]+=pr/4
            return {k:v*N for k,v in R.items()}
        CL=['ABC','abc','Abc','aBC','ABc','abC','AbC','aBc']; cx,pg,L=page(2)
        def lecture():
            r,T,s=lire(pg); i0=[k for k,t in enumerate(T) if 'descendant' in t][-1]; X=[t for t in s['texts'][i0:]]; cw=(s['w']-48)/8; eff=[]
            for i in range(8): z=[t for t in X if re.fullmatch(r'[\d\u202f]+',t['t']) and abs((t['x0']+t['x1'])/2-(24+cw*(i+.5)))<4 and t['y0']<440]; eff.append(int(nb(z[0]['t'])))
            return r,''.join(T),eff
        agir(pg,'b:Relancer;@30000',L); r,J,e=lecture(); vrai('démo : effectifs',sum(e)==2000 and e[2]+e[3]==214 and e[4]+e[5]==334 and e[6]+e[7]==26,e); vrai('démo : 12 et 18 cM',Fr(214+26,2000)==Fr(12,100) and Fr(334+26,2000)==Fr(18,100) and r['A–B mesurée']=='12,0 cM' and r['B–C mesurée']=='18,0 cM',r); vrai('démo : 43 attendus, coïncidence',round(.12*.18*2000)==43 and '26 / 43' in r['Doubles : observés / attendus'] and round(26/43.2,2)==.60 and r['Interférence mesurée']=='0,40',r)
        E=attendus(12,18,.6,2000); vrai('démo : moyennes',abs(float(E['Abc']+E['aBC'])-214.08)<.01 and abs(float(E['AbC']+E['aBc'])-25.92)<.01,E)
        khi=0; ddl=0
        for a,b,co,N in ((12,18,.6,2000),(5,22,.2,5000),(25,25,1,5000),(20,9,0,3000),(25,24,.5,5000),(1,1,1,500)):
            for k in range(3):
                agir(pg,f'0={a};1={b};2={co};3={N};b:Nouveau;@2600',L); r,J,e=lecture(); E=[float(attendus(a,b,co,N)[c]) for c in CL]; vrai('total',sum(e)==N,e); x=sum((o-m)**2/m for o,m in zip(e,E) if m>5); khi+=x; ddl+=sum(m>5 for m in E)-1; m1=(e[2]+e[3]+e[6]+e[7])/N*100; m2=(e[4]+e[5]+e[6]+e[7])/N*100; dat=m1*m2/1e4*N; ob=e[6]+e[7]
                vrai(f'mesures {a},{b},{co},{N}',abs(nb(r['A–B mesurée'][:-3])-m1)<=.0501 and abs(nb(r['B–C mesurée'][:-3])-m2)<=.0501 and r['Doubles : observés / attendus'].startswith(f'{ob} / ') and abs(nb(r['Doubles : observés / attendus'].split(' / ')[1])-dat)<=(.501 if dat>9.95 else .0501),(r,m1,m2,dat)); 
                if dat>=5: vrai('interférence',abs(nb(r['Interférence mesurée'])-(1-ob/dat))<=.00501,(r,1-ob/dat))
                nt=pg.evaluate("document.querySelector('.note').innerText"); vrai('A–C sans les doubles',f"{a+b} cM = d₁ + d₂" in nt and f"{round(a+b-2*co*a*b/100+1e-9,1):.1f}".replace('.',',')+' cM' in nt,(nt,a+b-2*co*a*b/100))
                if co==0: vrai('interférence totale : aucun double',ob==0,ob)
        vrai('tirages conformes au modèle (khi²)',abs(khi-ddl)<4*math.sqrt(2*ddl),(khi,ddl)); print('khi² =',round(khi,1),'pour',ddl,'ddl')
        # carte mystère : mes effectifs (orange) selon la carte de l'élève
        agir(pg,'b:Défi;@300',L)
        for a,b,co in ((7,16,.4),(23,11,.9)):
            agir(pg,f'0={a};1={b};2={co};@100',L); r,T,s=lire(pg); E=attendus(a,b,co,2000); G4=[E['ABC']+E['abc'],E['Abc']+E['aBC'],E['ABc']+E['abC'],E['AbC']+E['aBc']]; yo=max(t['y0'] for t in s['texts']); mine=[int(nb(t['t'])) for t in sorted([t for t in s['texts'] if t['y0']>yo-3],key=lambda t:t['x0'])]; vrai('carte de l\'élève',all(abs(x-float(y))<=.51 for x,y in zip(mine,G4)) and len(mine)==4,(mine,[float(y) for y in G4]))
        cx.close()
    # ---------- 4. risque : tables de croisement énumérées ----------
    if F in 'risque':
        def fam(m,pp,typ):
            R=[]
            for x in m:
                for y in pp:
                    if typ=='X': sx='G' if y=='Y' else 'F'; aff=(x=='a') if sx=='G' else (x=='a' and y=='a'); R.append((sx,aff,sx=='F' and not aff and 'a' in (x,y)))
                    else:
                        aff=(x+y=='aa') if typ=='R' else ('D' in (x,y)); 
                        for sx in 'GF': R.append((sx,aff,typ=='R' and not aff and 'a' in (x,y)))
            return R
        S={'r1':('Aa','Aa','R'),'r2':('Aa','aa','R'),'r3':('Aa','AA','R'),'d1':('Dd','dd','D'),'d2':('Dd','Dd','D'),'x1':('Aa','AY','X'),'x2':('AA','aY','X'),'x3':('Aa','aY','X')}
        def ecr(x): return '0' if x==0 else 'tous' if x==1 else f'{x.numerator}/{x.denominator} = {float(x)*100:.0f}\u00a0%'
        cx,pg,L=page(3)
        for v,(m,pp,ty) in S.items():
            R=fam(m,pp,ty); f=lambda c,s=None: Fr(sum(1 for z in R if c(z) and (s is None or z[0]==s)),sum(1 for z in R if s is None or z[0]==s)); al,ga,fi=f(lambda z:z[1]),f(lambda z:z[1],'G'),f(lambda z:z[1],'F'); po=f(lambda z:z[2]); pf=f(lambda z:z[2],'F')
            agir(pg,f'0={v};@8500',L); r,T,_=lire(pg); n=lambda s:s.replace(' %','\u00a0%'); e4='—' if ty=='D' else (('0' if pf==0 else 'toutes les filles' if pf==1 else '1/2 des filles') if ty=='X' else ecr(po)); vrai(v,n(r['Enfant atteint'])==ecr(al) and n(r['Garçon atteint'])==ecr(ga) and n(r['Fille atteinte'])==ecr(fi) and n(r['Enfant porteur (non atteint)'])==e4,(r,al,ga,fi,e4))
            J=''.join(T); vrai(v+' cases',J.count('aa : atteint')==sum(x+y=='aa' for x in m for y in pp) if ty=='R' else True)
            agir(pg,'b:Nouvelle;'+'b:100;'*20+'@100',L); r,T,_=lire(pg); q=re.search(r'([\d\u202f]+) atteints? sur ([\d\u202f]+)',''.join(T)); a,b=nb(q.group(1)),nb(q.group(2)); vrai(v+' naissances',b==2000 and abs(a/b-al)<=4*math.sqrt(float(al*(1-al))/b)+1e-9,(a,b,float(al)))
        nonaa=[x+y for x in 'Aa' for y in 'Aa' if x+y!='aa']; vrai('2/3',Fr(sum('a' in z for z in nonaa),len(nonaa))==Fr(2,3))
        for f0 in (10,25,45,130,500):
            agir(pg,f'0=r4;1={f0};@7000',L); r,T,_=lire(pg); J=''.join(T); x=Fr(2,3)*Fr(1,f0)*Fr(1,4); n=x.denominator; sp=f'{n:,}'.replace(',','\u202f'); pc=float(x)*100; pt=(f'{pc:.3f}' if pc<1 else f'{pc:.2f}').rstrip('0').rstrip('.').replace('.',','); vrai(f'frère atteint 1/{f0}',x.numerator==1 and r['Enfant atteint']==f'1/{sp}' and f'1 sur {sp}' in J and f'{sp} couples' in J and f'soit {pt}\u00a0%' in J.replace(' %','\u00a0%'),(r,n,pt,J[:200])); vrai('couples entiers',(Fr(n)*Fr(2,3)).denominator==1 and Fr(n)*Fr(2,3)/f0==4 and Fr(n)*x==1)
        cx.close()
    br.close()
print('valeurs justes',n_ok,'écarts',len(KO))
for k in KO[:25]: print('  ',str(k)[:420])
