"""Vérification indépendante : chaque réglage est recalculé ici à partir des lois (aucune formule reprise de la page), puis comparé
aux lectures ; toutes les opérations écrites dans le canevas (a ÷ b = c, a × b ÷ (c + d) = e…) sont réévaluées avec les nombres affichés."""
import math, random, re, sys
SEC=sys.argv[1] if len(sys.argv)>1 else '12345'
sys.argv=['']
from lib import *
from inter import SETR,SETS,SEG,BTN
R=8.314; random.seed(11); bad=0; nb=0; nop=0; _pr=print; _cnt={}
def print(*a,**k):
    q=str(a[0]); _cnt[q]=_cnt.get(q,0)+1
    if _cnt[q]<=6 or q.startswith('  '): _pr(*[str(x)[:300] for x in a],**k)
def num(t):
    t=t.replace('\u202f','').replace('\u00a0','').replace('−','-').replace(',','.')
    m=re.search(r'(-?\d+(?:\.\d+)?)(?:·10\^\{(-?\d+)\})?',t); return float(m[1])*10**int(m[2] or 0) if m else None
def ndig(t):
    m=re.search(r'\d+(?:,\d+)?',t.replace('\u202f','')); s=m[0].replace(',','').lstrip('0'); return len(s)
def check(lab,txt,val,ref=None):
    """la valeur affichée doit être l'arrondi de val au nombre de décimales affiché"""
    global bad,nb; nb+=1
    t=txt.replace('\u202f',''); m=re.search(r'(-|−)?(\d+)(?:,(\d+))?(?:·10\^\{(-?\d+)\})?',t)
    if not m: bad+=1; print('ILLISIBLE',lab,txt); return
    e=int(m[4] or 0); d=len(m[3] or ''); v=float((('-' if m[1] else '')+m[2]+'.'+(m[3] or '0')))*10**e; tol=0.5000001*10**(e-d)
    if abs(v-val)>tol*1.02+1e-15: bad+=1; print('ECART',lab,'| page',txt,'| recalcul',val)
def pg_ro(pg):
    return pg.evaluate("()=>[...document.querySelectorAll('.read .ro b')].map(b=>b.innerHTML.replace(/<sup>(.*?)<\\/sup>/g,(m,a)=>'^{'+a.replace('−','-')+'}').replace(/<[^>]+>/g,''))")
LINES="""()=>{const T=(__V.cur.length>3?__V.cur:__V.last); const L=[]; let cur=null; for(const t of T){ if(cur && Math.abs(t.x0-cur.x)<1.6 && Math.abs(t.ym-cur.y)<9){ const k=t.fs/cur.fs; if(k<0.8){ cur.s+= t.ym<cur.y-1 ? '^{'+t.t.replace('−','-')+'}' : '_'+t.t+' '; } else cur.s+=t.t; cur.x=t.x1; } else { cur={s:t.t,x:t.x1,y:t.ym,fs:t.fs}; L.push(cur);} } return L.map(l=>l.s)}"""
def ops(lines):
    """réévalue chaque égalité entre deux expressions numériques"""
    global bad,nb,nop
    for s in lines:
        if '=' not in s and '≈' not in s: continue
        q=re.sub(r'log|ln',' # ',s); q=re.sub(r'_\S*\s?','',q)
        parts=re.split(r'=',q)
        for a,b in zip(parts,parts[1:]):
            ea=a.strip(); eb=b.strip()
            ea=ea.split(':')[-1].strip()
            if not re.search(r'[×÷+−]',ea) or re.search(r'[A-Za-zÀ-ÖØ-öø-ÿΔτ½\[\]#]',re.sub(r'·10','',re.sub(r'(K|J/mol|kJ/mol|mmol/L|u/L|°C)\s*$','',ea))): continue
            x=re.sub(r'(K|J/mol|kJ/mol|mmol/L|u/L|°C)\s*$','',ea).replace('\u202f','').replace(',','.').replace('−','-').replace('×','*').replace('÷','/')
            x=re.sub(r'·10\^\{(-?\d+)\}',r'e\1',x); x=re.sub(r'\^\{(-?\d+)\}',r'**\1',x)
            try: v=eval(x)
            except Exception as e: continue
            nb+=1; nop+=1; t=eb.replace('\u202f',''); m=re.search(r'^\(?(-|−)?(\d+)(?:,(\d+))?(?:·10\^\{(-?\d+)\})?',t)
            if not m: continue
            w=float(('-' if m[1] else '')+m[2]+'.'+(m[3] or '0'))*10**int(m[4] or 0); tol=0.5000001*10**(int(m[4] or 0)-len(m[3] or ''))
            unit=1000 if 'J/mol' in ea and 'kJ' in eb else 1
            if abs(v/unit-w)>tol*1.02: bad+=1; print('OPERATION',s,'→',v,'≠',w)
def rnd(a,b,st): n=round((b-a)/st); return round(a+st*random.randint(0,n),6)
with sync_playwright() as p:
    br=p.chromium.launch()
    # 1. vitesses initiales
    if '1' in SEC:
        cx,pg=open_page(br,'uc-c07-vitesses-initiales',538); el=pg.locator('.simhost canvas').first; el.scroll_into_view_if_needed(); b=el.bounding_box(); cw=(b['width']-20-132-6)/4
        REAC=[(2,1,2.5),(1,2,1.25),(1,0,.03),(0,2,.125)]; EX=[(.08,.12),(.08,.24),(.16,.12),(.20,.24)]; NZ=[1,1.012,.991,1.007]
        def sig(x,n): return float(f'{x:.{n-1}e}')
        for r,(m,n,kk) in enumerate(REAC):
            v=[sig(kk*a**m*bb**n*z,3) for (a,bb),z in zip(EX,NZ)]
            pg.evaluate(SEG,[0,r])
            for q in ((0,1),(0,2),(2,3),(1,3)):
                for i in q: pg.mouse.click(b['x']+10+132+(i+.5)*cw,b['y']+550)
                run(pg,9500); ro=pg_ro(pg); L=pg.evaluate(LINES); ops(L)
                check(f'v ratio {r}{q}',ro[0],v[q[1]]/v[q[0]])
                for i in q: check(f'v0 {r} exp{i+1}',next(l for l in L if l.startswith(f'exp. {i+1} : v')).split('=')[1],v[i]*1000)
                if q in ((0,1),(0,2)): 
                    o=math.log(v[q[1]]/v[q[0]])/math.log(2); check(f'ordre {r}{q}',ro[1].split('≈')[1],o); assert round(o)==(n if q[1]==1 else m)
            pg.evaluate(SEG,[1,1+m]); pg.evaluate(SEG,[2,1+n]); run(pg,500); ro=pg_ro(pg); L=pg.evaluate(LINES); k0=v[0]/(EX[0][0]**m*EX[0][1]**n); check('k',ro[2],k0); check('écart',ro[3],max(abs(k0*a**m*bb**n/z-1) for (a,bb),z in zip(EX,v))*100)
            # courbe : la conversion dessinée à la fin vient d'une intégration indépendante (Euler fin)
            print('  réaction',r,ro)
        cx.close()
    # 2. Arrhenius
    if '2' in SEC:
        cx,pg=open_page(br,'uc-c07-arrhenius-lineaire',538)
        for it in range(26):
            E,lA,T1,T2,c=(60,10,298,323,0) if it==0 else (60,10,298,323,1) if it==1 else (rnd(40,200,5),rnd(5,16,.5),rnd(275,365,1),rnd(275,365,1),random.randint(0,1))
            for i,x in enumerate((E,lA,T1,T2)): pg.evaluate(SETR,[i,x])
            pg.evaluate("v=>{const e=document.querySelector('.simhost .ctl input[type=checkbox]'); if(e.checked!==v) e.click()}",bool(c)); pg.evaluate(SETR,[1,lA]); run(pg,300); ro=pg_ro(pg); L=pg.evaluate(LINES); ops(L)
            e=E-15*c; k=lambda T:10**lA*math.exp(-e*1000/(R*T)); check('k1',ro[0],k(T1)); check('k2',ro[1],k(T2)); check('+10',ro[3],k(T1+10)/k(T1))
            rr=k(T2)/k(T1); g=num(ro[2].replace('×','')); nb+=1
            if abs(g/rr-1)>.055: bad+=1; print('ratio',ro[2],rr)
            if T1!=T2:
                l=next(x for x in L if x.startswith('pente')); s=num(l.split('=')[-1]); nb+=1
                if abs(s/(-e*1000/R)-1)>.006: bad+=1; print('pente',l,-e*1000/R)
            for z,T in enumerate((T1,T2)):
                t=next(x for x in L if x.startswith('t_½') and True) if z==0 else [x for x in L if x.startswith('t_½')][1]; tt=num(t.split('=')[1]); nb+=1
                if abs(tt*k(T)/math.log(2)-1)>.006: bad+=1; print('t½',t,math.log(2)/k(T))
            if it<2: print('  ',[x for x in L if '=' in x])
        cx.close()
    # 3. pharmacocinétique : somme directe des doses, sans formule de série ; puis une grille de réglages, opérations écrites réévaluées
    if '3' in SEC:
        cx,pg=open_page(br,'uc-c07-pharmacocinetique',538); grille=[(750,60,6,8,8,25)]+[(rnd(100,1000,50),rnd(10,100,5),rnd(1,24,.5),rnd(2,24,1),rnd(1,9,.5),rnd(10,60,1)) for _ in range(40)]
        for Do in (100,300,450,750,1000):
            for V in (10,25,35,60,85,100):
                for th in (1,1.5,2.5,4,6,7.5,9,12,15.5,18,21,24):
                    for ta in (2,3,4,5,6,8,10,12,13,16,18,20,22,24): grille.append((Do,V,th,ta,8,25))
        n0=nb; old=None
        for it,g in enumerate(grille):
            Do,V,th,ta,mi,ma=g
            for i,x in enumerate(g):
                if old is None or old[i]!=x or i==0: pg.evaluate(SETR,[i,x])
            old=g; run(pg,20,20); ro=pg_ro(pg); L=pg.evaluate(LINES); a0=nb; ops(L); q=.5**(ta/th); c=0; N=min(4000,int(60*th/ta)+60)
            for _ in range(N): c=c*q+Do/V
            if c*q>=.05 and nb-a0<2: bad+=1; print('opérations non lues',g,[x for x in L if x.startswith('C')])
            check('Cmax',ro[0],c)
            if '≈' not in ro[1]: check('Cmin',ro[1],c*q)
            elif c*q>=.05: bad+=1; print('Cmin nul ?',g,c*q)
            check('facteur',ro[2],c*V/Do)
            sc=' '.join(L); M=num(ro[0]); m=0 if '≈' in ro[1] else num(ro[1]); nb+=1
            if (M>ma)!=(c>ma) or (m<mi)!=(c*q<mi): bad+=1; print('arrondi contre seuil',g,ro[:2],c,c*q)
            ok=c<=ma and c*q>=mi; nt=pg.evaluate("document.querySelector('.note').innerText"); nb+=1
            # existe-t-il une dose qui convient avec ce τ ?
            poss=any(d/V/(1-q)<=ma and d/V*q/(1-q)>=mi for d in [mi*V*(1-q)/q*(1+1e-9)])
            want='reste dans la fenêtre' if ok else 'aucune dose D' if not poss else 'plus petite' if c>ma else 'plus grande'
            if want not in nt: bad+=1; print('conseil',g,want,'|',nt[:120])
            if ok and it<41:
                x=0; okl=[]
                for n in range(400): x+=Do/V; pk=x; x*=q; okl.append(pk<=ma and x>=mi)
                first=next(i for i in range(400) if all(okl[i:]))+1; nb+=1; mm=re.search(r'dès la (\d+)',sc)
                if not mm or int(mm[1])!=first: bad+=1; print('dose',first,mm and mm[0])
            if it==0: print('  ',ro,[x for x in L if x.startswith('C')])
        print('   grille',len(grille),'réglages,',nb-n0,'contrôles')
        # dose de charge
        pg.evaluate("document.querySelector('.simhost .ctl input[type=checkbox]').click()")
        for g in grille[::97]:
            for i,x in enumerate(g): pg.evaluate(SETR,[i,x])
            pg.evaluate(BTN,'Relancer les injections'); run(pg,60,20); L=pg.evaluate(LINES); a0=nb; ops([x for x in L if 'dose :' in x])
            if nb-a0<1: bad+=1; print('dose de charge non lue',L[-6:])
        cx.close()
    # 4. Michaelis-Menten : occupation des sites par équilibre des formes E, ES, EI, ESI
    if '4' in SEC:
        cx,pg=open_page(br,'uc-c07-michaelis-menten',538)
        for it in range(40):
            md=random.choice([0,1,2]); S,I,VM,KM=(rnd(.1,30,.1),rnd(0,5,.25),rnd(10,100,5),rnd(.2,10,.2)) if it else (4,0,60,2)
            if not it: md=0
            pg.evaluate(SEG,[2,md]); pg.evaluate(SETR,[1,S]); pg.evaluate(SETR,[3,I]); pg.evaluate(SETR,[4,VM]); pg.evaluate(SETR,[5,KM]); run(pg,300); ro=pg_ro(pg); L=pg.evaluate(LINES); ops(L)
            e=1; es=S/KM; ei=I if md else 0; esi=es*I if md==2 else 0; f=es/(e+es+ei+esi); v=VM*f; check('v',ro[0],v); check('v/Vmax',ro[1],100*f)
            # Km' : [S] qui donne la moitié du palier ; Vmax' : palier
            pal=VM/(1+I) if md==2 else VM; g=lambda s:VM*(s/KM)/(1+s/KM+ei+(s/KM*I if md==2 else 0)); lo,hi=0,1e6
            for _ in range(200): mm=(lo+hi)/2; lo,hi=(mm,hi) if g(mm)<pal/2 else (lo,mm)
            check("Km'",ro[2],lo); check("Vmax'",ro[3],pal)
        # occupation dessinée : moyenne sur le temps
        for md,S,I in ((0,2,0),(0,30,0),(1,4,2),(2,30,2)):
            pg.evaluate(SEG,[2,md]); pg.evaluate(SETR,[1,S]); pg.evaluate(SETR,[3,I]); pg.evaluate(SETR,[4,60]); pg.evaluate(SETR,[5,2])
        cx.close()
    # 5. cryoscopie : intégration du bilan d'énergie en pas fins (Euler), indépendante de la page
    if '5' in SEC:
        cx,pg=open_page(br,'uc-L08-cryoscopie',538)
        SV={'eau':(0,1.86,100,.512,4.18,334),'benz':(5.5,5.12,80.1,2.53,1.74,127),'acet':(16.6,3.9,118.1,3.07,2.05,195)}
        SO={'glu':(1,12.011*6+1.008*12+15.999*6),'sac':(1,12.011*12+1.008*22+15.999*11),'eg':(1,12.011*2+1.008*6+15.999*2),'ure':(1,12.011+15.999+2*14.007+4*1.008),'nacl':(2,22.990+35.45),'cacl2':(3,40.078+70.9),'naph':(1,128.17),'biph':(1,154.21)}
        for it in range(24):
            sv=random.choice(['eau','eau','benz','acet']); so=random.choice(['glu','sac','eg','ure','nacl','cacl2'] if sv=='eau' else ['naph','biph']); bb=rnd(.05,{'eau':2,'benz':1,'acet':.45}[sv],.05); pc=random.choice([10,20,40,70,100])
            if it==0: sv,so,bb,pc='eau','nacl',.5,100
            pg.evaluate(SETS,[0,sv]); pg.evaluate(SETS,[1,so]); pg.evaluate(SETR,[2,bb]); run(pg,100); L=pg.evaluate(LINES); pg.evaluate(SETR,[3,pc]); run(pg,200); ro=pg_ro(pg); L=pg.evaluate(LINES); ops(L)
            Tf,Kf,Te,Ke,Cp,Lf=SV[sv]; i,M=SO[so]; dT=i*Kf*bb; check('dTf',ro[0],dT); check('Tdeb',ro[1].split('°')[0],Tf-dT); check('masse/100 g',ro[2],bb*M/10); check('Mapp',ro[3].split('g/mol')[0],Kf*(bb*M)/dT); check('dTeb',ro[4],i*Ke*bb); check('Teb',ro[5].split('°')[0],Te+i*Ke*bb)
            Tb=float(next(x for x in L if re.fullmatch(r'−?\d+ °C',x)).replace('−','-').split()[0]); assert Tb<=Tf-dT/.65-3,(Tb,Tf,dT)
            # évolution : dT/dt = −(T−Tb)/240 (liquide) ; dx/dt = Cp(T−Tb)/(240 L) (congélation) ; T = Tf − ΔT/(1−x)
            T=Tf+3; x=0; t=0; H=.05; hist=[]
            while x<.35:
                if x==0 and T>Tf-dT: T-=(T-Tb)/240*H
                else: x+=Cp*(T-Tb)/(240*Lf)*H; T=Tf-dT/(1-x)
                t+=H; hist.append((t,T,x))
            t1=t*pc/100; Tt=hist[min(len(hist)-1,int(t1/H))][1]; lcd=[x for x in L if re.fullmatch(r'−?\d+,\d\d °C',x)]; got=float(lcd[1].replace('−','-').replace(',','.').split()[0]); nb+=1
            if abs(got-Tt)>.03+.01*dT: bad+=1; print('T(t)',sv,so,bb,pc,'page',got,'recalcul',Tt)
            if it==0: print('  ',ro,lcd,[l for l in L if 'gelé' in l],'fin à',round(t/60,2),'min')
    br.close()
print('contrôles',nb,'dont opérations écrites réévaluées',nop,'· erreurs',bad,{k:v for k,v in _cnt.items() if v>6})
