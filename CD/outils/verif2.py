"""Vérification indépendante : lit les textes affichés, réévalue chaque opération avec les nombres affichés, et recalcule les valeurs par d'autres méthodes."""
import sys, re, math, random
from lib import *
import numpy as np
_a=sys.argv; sys.argv=['']; from inter import SETR,SETS,SEG,LIST,BTN; sys.argv=_a
SUP='⁰¹²³⁴⁵⁶⁷⁸⁹'
def unsup(s): return ''.join(str(SUP.index(c)) if c in SUP else '-' if c=='⁻' else c for c in s)
NUM=r'[−+]?\d[\d\u202f]*(?:,\d+)?(?:·10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?'
def f(s):
    s=s.replace('\u202f','').replace('−','-').replace(',','.').replace('+','')
    m=re.match(r'^(-?[\d.]+)(?:·10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$',s); return float(m[1])*10**(int(unsup(m[2])) if m[2] else 0)
def sf(s):
    m=re.sub(r'·10.*','',s.replace('\u202f','').replace('−','').replace('+','')).replace(',','')
    return max(1,len(m.lstrip('0')))
def res(s):   # plus petite unité affichée
    m=s.replace('\u202f','').replace('−','').replace('+',''); e=0
    if '·10' in m: m,x=m.split('·10'); e=int(unsup(x))
    d=len(m.split(',')[1]) if ',' in m else 0
    return 10**(e-d)
def ok(val,s,tol=0.5005): return abs(val-f(s))<=tol*res(s)+1e-15*abs(val)
def merge(T):
    """recolle les morceaux d'une ligne ; un morceau plus petit et plus haut est un exposant, plus petit et plus bas un indice"""
    out=[]
    for t in T:
        s=t['t']
        if out and abs(t['x0']-out[-1]['x1'])<2.6 and not t['rot']:
            o=out[-1]; r=t['fs']/o['fs0']; dy=(t['ym']-o['ym0'])/o['fs0']
            if abs(r-1)<.02 and abs(dy)<.05 or abs(r-1)<.4 and abs(t['ym']-o['ym0'])<.6: o['t']+=s; o['x1']=t['x1']; continue
            if .6<r<.85 and dy<-.2: o['t']+=''.join(SUP[int(c)] if c.isdigit() else {'−':'⁻','+':'⁺'}.get(c,c) for c in s); o['x1']=t['x1']; continue
            if .6<r<.85 and dy>.2: o['t']+=''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] if c.isdigit() else c for c in s); o['x1']=t['x1']; continue
        out.append(dict(t,fs0=t['fs'],ym0=t['ym']))
    L=[]
    for o in out:   # radical dessiné : « x ≈ » … « Kc·c₀ » … « = » séparés de 0,6 et 0,14 corps
        p=L[-1] if L else None
        if p and abs(o['ym']-p['ym0'])<.6 and .3*o['fs0']<o['x0']-p['x1']<.72*o['fs0'] and re.search(r'[=≈½] ?$',p['t']) and not o['rot']: p['t']+='√('+o['t']; p['x1']=o['x1']; p['rad']=1
        elif p and p.get('rad') and abs(o['ym']-p['ym0'])<.6 and 0<o['x0']-p['x1']<.3*o['fs0']: p['t']+=')'+o['t']; p['x1']=o['x1']; p['rad']=0
        else: L.append(o)
    return [re.sub(r'√\(([^()=]*?)(?=\)| = | > |$)\)?',r'√(\1)',o['t']) for o in L if o['a']>0.3]
def fr(s):   # lecture de la page : « 1,3·10−5 mol/L »
    s=s.replace('\u202f','').replace('−','-').replace(',','.'); m=re.search(r'(-?[\d.]+)(?:·10(-?\d+))?',s); return float(m[1])*10**int(m[2] or 0)
def ev(expr):
    e=expr; e=re.sub(NUM,lambda m:'('+repr(f(m[0]))+')',e); e=e.replace('×','*').replace('÷','/').replace('√','math.sqrt').replace(')²',')**2').replace('−','-')
    return eval(e,{'math':math})
class P:
    def __init__(s,br,sid,w): s.er=[]; s.cx,s.pg=open_page(br,sid,w,errs=s.er); s.L=s.pg.evaluate(LIST)
    def set(s,**k):
        for i,v in k.items():
            i=int(i[1:]); c=s.L[i]; s.pg.evaluate(SETR,[i,v]) if c['k']=='range' else s.pg.evaluate(SETS,[i,v]) if c['k']=='select' else s.pg.evaluate(SEG,[i,v])
    def read(s,ms=100): run(s.pg,ms,50); st=s.pg.evaluate(STATE); return merge(st['texts']),{r.split(' = ')[0].replace('\n',' '):r.split(' = ',1)[1].replace('\n',' ') for r in st['ro']},st
def find(T,pat):
    for t in T:
        m=re.search(pat,t)
        if m: return m
    return None
def rng(a,b,st): return [round(a+i*st,6) for i in range(int(round((b-a)/st))+1)]
def bis(g,a,b,n=300):
    for _ in range(n):
        m=(a+b)/2
        if g(m)>0: b=m
        else: a=m
    return (a+b)/2
bad=[]; cnt=[0]
def chk(c,*info):
    cnt[0]+=1
    if not c: bad.append(info)
def rd(x,n): return float(f'{x:.{n-1}e}')
def complexation(br,w):
    p=P(br,'uc-c06-complexation',w); KS=[1.8e-10,5.0e-13,8.5e-17]; M=[143.32,187.77,234.77]; Kf=1.7e7
    for j in range(3):
        for C in rng(0,6,0.05 if j==0 else 0.25):
            p.set(c0=j,c1=C); T,ro,st=p.read(50); Ks=KS[j]
            g=lambda nh:nh+2*Kf*nh*nh*Ks/math.sqrt(Ks*(1+Kf*nh*nh))-C; nh=bis(g,0,C) if C else 0; s=math.sqrt(Ks*(1+Kf*nh*nh))
            m=find(T,r'^s = ('+NUM+') mol/L'); chk(m and ok(s,m[1]),j,C,'s',s,m and m[0])
            m=find(T,r'K = Ks·Kf = (.+) = ('+NUM+')$'); chk(m and ok(ev(m[1]),m[2]),j,C,'K',m and m[0])
            r=s/math.sqrt(Ks); m=find(T,r'≈ ('+NUM+') fois '); pc=find(T,r'^(?:≈ )?('+NUM+') % du solide dissous')
            if 0<C and s<.1: chk(pc and abs(f(pc[1])-(rd(1000*s,2) if s<.0995 else round(1000*s,1)))<1e-9*f(pc[1]) and abs(fr(ro['Rapport à l’eau pure'])/rd(r,2)-1)<1e-6,j,C,'% dissous',1000*s,pc and pc[0],ro['Rapport à l’eau pure'])
            elif C>0: chk(m and abs(rd(r,2)-f(m[1]))<=0.011*r*(1 if sf(m[1])>1 else 10),j,C,'rapport',r,m and m[0]); chk(m and abs(f(m[1])/rd(r,2)-1)<1e-9,j,C,'rapport 2 chiffres',m and m[0])
            left=(0.1-s)*0.1*M[j]; m=find(T,r'solide : ('+NUM+') g'); 
            if s<0.1: chk(m and ok(left,m[1]),j,C,'masse',left,m and m[0])
            else: chk(find(T,'tout est dissous'),j,C,'dissous')
            # argent total dans le bécher
            tot=min(s,0.1); ag=f(ro['[Ag⁺] libre'].split(' ')[0].replace('10−','10⁻').translate(str.maketrans('','')) ) if False else None
    return p
ns=[]
def ice(br,w):
    p=P(br,'uc-c06-ice-kc-kp',w)
    L=[(t,a,b,T0) for t in (0,1) for a in rng(-3,0.5,0.5) for b in rng(-6,1,0.2) for T0 in (298,)]+[(random.randint(0,1),random.choice(rng(-3,.5,.1)),random.choice(rng(-6,1,.1)),random.randint(250,600)) for _ in range(500)]
    for t,a,b,T0 in L:
        p.set(c0=t,c1=a,c2=b,c3=T0); T,ro,st=p.read(50); c0=rd(10**a,2); K=rd(10**b,2); m0=4 if t==0 else 1; nb=2 if t==0 else 1
        x=max(np.roots([m0,K,-K*c0]).real); x=bis(lambda z:m0*z*z-K*(c0-z),0,c0); inf=(t,a,b,T0)
        m=find(T,r'^x = ('+NUM+') mol/L'); chk(m and ok(x,m[1]),*inf,'x',x,m and m[0]); xs=m[1]
        m=find(T,r'Kc = .*÷ (?:\(c₀ − x\)|\[A\]) = (.+) = ('+NUM+')$'); chk(m and ok(ev(m[1]),m[2]) and ok(K,m[2]),*inf,'Kc',m and m[0],ev(m[1]))
        i=[k for k,z in enumerate(T) if z=='Équilibre']; chk(len(i)==1,*inf,'ligne E'); 
        seq=T[i[0]+1:i[0]+1+(3*2 if t==0 else 9)]
        n=2 if t==0 else 3; I=seq[0:n]; C=seq[n:2*n]; E=seq[2*n:3*n]
        sy=C[0]=='− x'; chk(not sy or C[1:]==(['+ 2x'] if t==0 else ['+ x','+ x']),*inf,'ligne C',C); C=['−'+xs]+list(E[1:]) if sy else C; tot=sy; ct=bool(find(T,r'÷ \[A\] = ')); chk((not sy or x/c0>.9) and (not sy or ct) and (not ct or sy or w<400),*inf,'symbolique',sy,ct,x/c0); ns.append(tot); chk(sf(xs)<=4,*inf,'4 chiffres',xs); chk(tot or ok(f(I[0])+f(C[0]),E[0],0.51) ,*inf,'I+C=E (A)',I[0],C[0],E[0]); chk(f(C[1])==f(E[1]),*inf,'B',C,E); chk(ok(nb*f(xs),E[1]) ,*inf,'2x',xs,E[1]); chk(ok(c0-x,E[0]),*inf,'E A',c0-x,E[0])
        xa=math.sqrt(K*c0/m0); m=find(T,r'√\(Kc·c₀\) = ('+NUM+')$'); chk(m and ok(xa,m[1]),*inf,'xa',xa,m and m[0]); fr0=x/c0
        m=find(T,r'x/c₀ (=|≈)\s?('+NUM+') %'); chk(m and (ok(fr0*100,m[2]) or m[1]=='≈' and fr0>.985),*inf,'x/c0',fr0*100,m and m[0]); chk((f(m[2])<5)==(fr0<.05),*inf,'seuil',m[0])
        v=find(T,r'approximation (permise|interdite)|: (interdite)'); chk(v and ('permise' in v[0])==(fr0<.05),*inf,'verdict',v and v[0])
        e=find(T,r'écart (.*) %$'); xad=f(find(T,r'√\(Kc·c₀\) = ('+NUM+')$')[1]); q=100*(xa/x-1); qd=100*(xad/f(xs)-1); chk(not e or sf(find(T,r'√\(Kc·c₀\) = ('+NUM+')$')[1])==sf(xs),*inf,'chiffres',xs)
        if e and '≈' in e[1]: chk(e[1]=='≈ 0,1' and .095<=q<.2 and qd<.1,*inf,'écart ≈',q,qd)
        elif e:
            chk(('<' in e[1] and abs(qd)<.1 and q<.0951) or ('<' not in e[1] and abs(rd(qd,1 if qd<.95 else 2)/f(e[1])-1)<1e-9),*inf,'écart affiché',qd,e[0],xs,xad); chk(('<' in e[1] and q<.12) or '<' not in e[1] and abs(q-f(e[1]))<=1.5*10**(math.floor(math.log10(f(e[1])*1.0001))-(f(e[1])>=.95)),*inf,'écart exact à une unité près',q,e[0])
        elif fr0>.05: chk(xa>=c0*.9999,*inf,'x>c0')
        kp=fr(ro['Kp (atm)']); chk(abs(kp/rd(K*.0821*T0,2)-1)<1e-9,*inf,'Kp',ro['Kp (atm)']); z=re.search(r'= ('+NUM.replace('(?:·10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?','(?:·10−?\\d+)?')+r') × \(0,0821 × (\d+)\)1 = ([^,]+(?:,\d+)?(?:·10−?\d+)?), pressions',st['nt'].replace('\n','')); chk(z and int(z[2])==T0 and abs(rd(fr(z[1])*.0821*T0,2)/fr(z[3])-1)<1e-9 and abs(fr(z[3])/kp-1)<1e-9,*inf,'Kp note',z and z[0]); c1=find(T,r'^= ('+NUM+r') × \(0,0821 × (\d+)\)¹ = ('+NUM+') atm'); chk(c1 and int(c1[2])==T0 and abs(rd(f(c1[1])*.0821*T0,2)/f(c1[3])-1)<1e-9,*inf,'Kp canevas',c1 and c1[0])
    return p
def precip(br,w):
    p=P(br,'uc-c06-precipitation',w); S={'AgCl':(1,1.8e-10,143.32),'BaSO4':(1,1.1e-10,233.39),'CaF2':(2,3.9e-11,78.08),'PbI2':(2,9.8e-9,461.0),'MgOH2':(2,5.6e-12,58.32)}
    for _ in range(400):
        s=random.choice(list(S)); a=random.choice(rng(-5,-1,.1)); b=random.choice(rng(-5,-1,.1)); v1=random.choice(range(10,201,5)); v2=random.choice(range(10,201,5)); inf=(s,a,b,v1,v2)
        p.set(c0=s,c1=a,c2=b,c3=v1,c4=v2); T,ro,st=p.read(50); n,Ks,M=S[s]; cA=rd(10**a,2); cB=rd(10**b,2); V=v1+v2; m1=cA*v1/V; m2=cB*v2/V; Q=m1*m2**n
        L=[z for z in T if re.search(r'\] = .* ÷ ',z)]; chk(len(L)==2,*inf,'lignes',L)
        for z,val in zip(L,(m1,m2)): m=re.search(r'\] = (.+) = ('+NUM+')',z); chk(m and ok(ev(m[1]),m[2]) and ok(val,m[2]),*inf,z)
        q=find(T,r'(?:\]²? = |^= )([^=]+×[^=]+) = ('+NUM+r') ([<>]) Ks'); chk(q and ok(ev(q[1]),q[2],0.51) and ok(Q,q[2]) and (q[3]=='>')==(Q>Ks),*inf,'Q',q and q[0],Q)
        if Q>Ks:
            h=find(T,r'^Q = Ks = ('+NUM+')$'); w0=find(T,r'juste après mélange : ('+NUM+'), ('+NUM+') fois Ks'); chk(h and ok(Ks,h[1]) and w0 and w0[1]==q[2] and all(abs(rd(v/Ks,sf(w0[2]) if 10<=v/Ks<999.5 else 2)/f(w0[2])-1)<1e-9 for v in (Q,f(q[2]))) and (Q/Ks>=1000 or res(w0[2])<=1),*inf,'fois',f(q[2])/Ks,h and h[0],w0 and w0[0]); chk(abs(fr(ro['Q'].split('=')[1])/Ks-1)<1e-9,*inf,'lecture Q',ro['Q'])
            x=bis(lambda z:Ks-(m1-z)*(m2-n*z)**n if (m2-n*z)>0 and m1>z else 1,0,min(m1,m2/n)); mg=x*V*M; m=find(T,r'solide : ('+NUM+') (mg|µg|g)'); val=mg*{'mg':1,'µg':1000,'g':1e-3}[m[2]]; chk(ok(val,m[1]),*inf,'masse',mg,m[0]); r1=[fr(z) for z in re.findall(r'\] = ([^ ]+) mol/L',st['nt'].replace('\n',' '))]; chk(len(r1)==2 and abs(r1[0]/rd(m1-x,2)-1)<1e-6 and abs(r1[1]/rd(m2-n*x,2)-1)<1e-6,*inf,'reste',r1,m1-x,m2-n*x)
        else:
            chk(find(T,'limpide$'),*inf,'limpide'); h=find(T,r'^Q = ('+NUM+') < Ks'); chk(h and ok(Q,h[1]),*inf,'Q limpide',h and h[0]); mx=max(cA*v1/(v1+w*v2)*(cB*w*v2/(v1+w*v2))**n for w in np.linspace(.001,1,1000)); pas='passager' in st['nt']; chk(pas==(mx>Ks) or abs(mx/Ks-1)<.01,*inf,'passager',mx/Ks,pas)
    return p
def solph(br,w):
    p=P(br,'uc-c06-solubilite-ph',w); S={'MgOH2':(5.6e-12,58.32,11),'CaCO3':(4.5e-9,100.09,10,4.5e-7,4.7e-11),'CaC2O4':(2.3e-9,146.11,7,5.6e-2,5.4e-5),'AgCl':(1.8e-10,143.32,7)}
    for s,d in S.items():
        for ph in rng(0,14,.05):
            p.set(c0=s,c1=ph); T,ro,st=p.read(50); h=10**-ph
            def sol(h):
                if s=='MgOH2': return d[0]/(1e-14/h)**2
                if s=='AgCl': return math.sqrt(d[0])
                return math.sqrt(d[0]*(1+h/d[4]+h*h/(d[3]*d[4])))
            v=sol(h); m=find(T,r'^s (=|>) ('+NUM+') mol/L'); chk(m and (m[1]=='>' and v>1 or ok(v,m[2])),s,ph,'s',v,m and m[0])
            l=find(T,r'^s = .*?= (√?\(?[\d].+?) (= )?(> 1|'+NUM+')$'); chk(l is not None,s,ph,'ligne',[z for z in T if z.startswith('s = ')])
            if l and l[3]!='> 1': chk(ok(ev(l[1]),l[3]) and ok(v,l[3]),s,ph,'op',l[0],ev(l[1]))
            c=find(T,r'solide : ('+NUM+') mg'); 
            if v<1e-3: chk(c and ok((1e-3-v)*d[1]*1000,c[1]),s,ph,'mg',c and c[0])
            else: chk(find(T,'tout est dissous'),s,ph,'dissous')
            r=find(T,r'('+NUM+r') fois (plus|moins) soluble qu'); q=v/sol(10**-d[2]); chk((r is not None) or v>1 or abs(q-1)<.051,s,ph,'rapport absent',q)
            if r: q=q if r[2]=='plus' else 1/q; r=[0,0,r[1]]; chk(abs(f(r[2])/rd(q,2)-1)<1e-9,s,ph,'rapport',q,r[0])
    return p
def vh(br,w):
    p=P(br,'uc-c06-vant-hoff',w); R=8.314
    L=[('endo',t,57.2,175.8) for t in range(273,374,4)]+[('exo',t,-57.2,-175.8) for t in range(273,374,4)]+[('libre',random.randint(273,373),random.randint(-1000,1000)/10,random.randint(-3000,3000)/10) for _ in range(300)]
    for y,t,H,S0 in L:
        p.set(c0=y); 
        if y=='libre': p.set(c2=H,c3=S0)
        p.set(c1=t); T,ro,st=p.read(50); G=H*1000-t*S0; K=math.exp(-G/(R*t)); inf=(y,t,H,S0)
        m=find(T,r'^K = ('+NUM+')$'); chk(m and ok(K,m[1]),*inf,'K',K,m and m[0]); m=find(T,r'ΔG° = ('+NUM+') kJ'); chk(m and ok(G/1000,m[1]),*inf,'G',G,m and m[0])
        m=find(T,r'pente = −ΔH°\s?/R = ('+NUM+') K'); chk(m and (abs(-H*1000/R-f(m[1]))<=.51*res(m[1])),*inf,'pente',m and m[0])
        m=find(T,r'^ΔH° = (.+) = ('+NUM+') J/mol = ('+NUM+') kJ/mol')
        if H and not m:
            m=find(T,r'^ΔH° = (.+) J/mol = ('+NUM+') kJ/mol'); chk(w<400 and m and ok(ev(m[1])/1000,m[2]) and ok(H,m[2]),*inf,'dH court',m and m[0])
        elif H: chk(m and ok(ev(m[1]),m[2]) and ok(f(m[2])/1000,m[3]) and ok(H,m[3]),*inf,'dH',m and m[0],m and ev(m[1]))
        z1=[re.match(r'^= ('+NUM+')$',b) for a,b in zip(T,T[1:]) if a=='Δ(ln K)']; z1=z1[0] if z1 else None; z2=find(T,r'Δ\(1/T\) = ('+NUM+') K'); chk((z1 is None)==(z2 is None) and (y=='libre' or z1 is not None),*inf,'triangle'); 
        if z1: tp=find(T,r'pente = −ΔH°\s?/R = ('+NUM+') K'); chk(ok(-H*1000/R*7e-4,z1[1]) and ok(f(z1[1])/f(z2[1]),tp[1]),*inf,'Δ/Δ',z1[0],z2[0],tp[0])
        if y!='libre':
            Kp=K if y=='endo' else 1/K; a=bis(lambda a:4*a*a/(1-a)*0.010*0.0831446*t-Kp,0,1-1e-12)*100; m=find(T,r'^('+NUM+') %$'); chk(m and ok(a,m[1],.6),*inf,'alpha',a,m and m[0])
        else:
            a=100*K/(1+K) if K<1e300 else 100; m=find(T,r'^(≈ )?('+NUM+') %$'); chk(m and (m[1] or ok(a,m[2])),*inf,'part B',a,m and m[0])
        chk(find(T,'hors du graphe') is None,*inf,'hors')
    return p
def dil(br,w):
    p=P(br,'uc-L12-dilution-particules',w); A={'hf':3.17,'hcooh':3.75,'benz':4.20,'ac':4.76,'nh4':9.25}; Kw=1e-14
    def ph(Ka,c): r=np.roots([1,Ka,-(Kw+Ka*c),-Ka*Kw]); h=max(z.real for z in r if abs(z.imag)<1e-9*abs(z)+1e-30); h=bis(lambda q:q**3+Ka*q*q-(Kw+Ka*c)*q-Ka*Kw,1e-9,20); return -math.log10(h),h
    for _ in range(500):
        k=random.choice(list(A)); a=random.choice(rng(-6,0,.1)); x=random.choice(rng(0,4,.1)); p.set(c0=k,c1=a,c2=x); T,ro,st=p.read(50); c=10**(a-x); Ka=10**-A[k]; P1,h=ph(Ka,c); P0=-math.log10((c+math.sqrt(c*c+4*Kw))/2); al=100*Ka/(Ka+h); inf=(k,a,x)
        m=find(T,r'^c = ('+NUM+') mol/L'); chk(m and ok(c,m[1],.51),*inf,'c',c,m and m[0]); D=[z for z in T if re.match(r'^\d+,\d\d$',z)]; chk(len(D)>=2 and ok(P0,D[0],.51) and ok(P1,D[1],.51),*inf,'pH',P0,P1,D[:3])
        m=[z for z in T if z.startswith('α = ')]; q=m[1][4:-2].replace('≈ ',''); chk(m[0]=='α = 100 %' and ok(al,q,.51) and ('≈' in m[1])==(al>=99.5),*inf,'alpha',al,m)
        m=find(T,r'dilué ('+NUM+') fois'); chk((x<.01 and m is None) or m and abs(f(m[1])/10**x-1)<.06,*inf,'dilué',m and m[0]); m=[re.search(r'dans un volume ('+NUM+') fois plus grand',z) for z in T if 'dans un volume' in z]; chk((x<.01 and not m) or len(m)==2 and all(abs(f(z[1])/10**x-1)<.06 for z in m),*inf,'volume'); m=fr(ro['Formule ½(pKa − log c)']); chk(abs(m-.5*(A[k]-math.log10(c)))<.0051,*inf,'formule',m)
    # dilutions animées
    for k,a in (('ac',-1),('hf',-2),('nh4',-1.5),('ac',-4)):
        p.set(c0=k,c1=a,c2=0)
        for n in range(3):
            p.pg.evaluate(BTN,'Diluer 10'); T,ro,st=p.read(3400); Ka=10**-A[k]; d1=round(ph(Ka,10**(a-n-1))[0],2)-round(ph(Ka,10**(a-n))[0],2); m=find(T,r'Par dilution : (?:pH )?\+(.+?) \(acide fort\), \+(.+?) \(faible\)'); d0=round(-math.log10((10**(a-n-1)+math.sqrt(10**(2*(a-n-1))+4*Kw))/2),2)-round(-math.log10((10**(a-n)+math.sqrt(10**(2*(a-n))+4*Kw))/2),2); chk(m and abs(f(m[2])-d1)<1e-6 and abs(f(m[1])-d0)<1e-6 and find(T,r'^\+'+m[2]+'$'),k,a,n,'ΔpH',d1,m and m[0])
    return p
ART=["l'acide de batterie dilué",'le suc gastrique','le citron','le cola','le vinaigre',"le jus d'orange",'la tomate','le café',"l'eau de pluie",'le lait','la salive',"l'eau pure",'le sang',"l'eau de mer",'le bicarbonate',"l'eau savonneuse",'le lait de magnésie',"l'ammoniaque","l'eau de Javel",'la soude']
def ech(br,w):
    p=P(br,'uc-L12-echelle-ph',w)
    PHS=[0,1.5,2.2,2.5,2.8,3.6,4.4,5.0,5.6,6.6,6.8,7.0,7.4,8.1,8.3,9.5,10.5,11.5,12.5,13.0]
    for tg,pk in ((0,14.0),(1,13.6)):
        p.set(c3=tg)
        for ph in rng(0,14,.05):
            p.set(c0=ph); T,ro,st=p.read(50); m=find(T,r'^\[H₃O⁺\] = ('+NUM+') mol/L'); n=find(T,r'^\[OH⁻\] = ('+NUM+') mol/L'); chk(m and ok(10**-ph,m[1],.51),tg,ph,'H',m and m[0]); chk(n and ok(10**(ph-pk),n[1],.51),tg,ph,'OH',n and n[0]); chk(abs(rd(f(m[1])*f(n[1]),2)/rd(10**-pk,2)-1)<1e-9,tg,ph,'Kw',f(m[1])*f(n[1]))
            chk(abs(f(ro['pOH'])-(pk-ph))<.0051,tg,ph,'pOH',ro['pOH']); nat='neutre' if abs(ph-pk/2)<.02 else 'acide' if ph<pk/2 else 'basique'; chk(ro['Nature']==nat,tg,ph,'nature',ro['Nature'])
    p.set(c3=0)
    for i in range(20):
        for j in range(20):
            if i==j or random.random()>.4: continue
            p.set(c1=str(i),c2=str(j)); T,ro,st=p.read(900); d=abs(PHS[i]-PHS[j]); m=find(T,r'^('+NUM+r') fois plus de H₃O⁺$'); chk(m and abs(f(m[1])/rd(10**d,2)-1)<1e-6 and abs(fr(ro['A comparé à B'].split('est')[1])/rd(10**d,2)-1)<1e-6,i,j,'facteur',10**d,m and m[0]); u=find(T,r'^('+NUM+r') unité'); chk((u is None and d*(w-130)/14<24.5) or u and abs(f(u[1])-d)<1e-6,i,j,'unités',d,u and u[0]); oo=find(T,r'^\[OH⁻\] = '); chk((12 in (i,j))==(oo is None) and (12 in (i,j))==(ro['[OH⁻]']=='—') and (12 in (i,j))==bool(find(T,'pas comparée')),i,j,'OH masquée'); pp=[f(z[3:]) for z in T if re.match(r'^pH '+NUM+'$',z)]; chk(pp==[PHS[i],PHS[j]],i,j,'pH sous objet',pp)
            m=find(T,r'^dans (.+) que dans (.+)$'); a1,b1=(i,j) if PHS[i]<PHS[j] else (j,i); ct=lambda s:s.replace(' dilué','').replace(' savonneuse',''); AB=('A','B') if a1==i else ('B','A'); chk(m and ((m[1],m[2]) in ((ART[a1],ART[b1]),(ct(ART[a1]),ct(ART[b1])),AB)),i,j,'sens',m and m[0])
    return p
if __name__=='__main__':
    random.seed(7); W=int(sys.argv[2]) if len(sys.argv)>2 else 538; F=dict(complex=complexation,ice=ice,precip=precip,solph=solph,vh=vh,dil=dil,ech=ech)
    with sync_playwright() as pw:
        br=pw.chromium.launch()
        for k in (sys.argv[1].split(',') if len(sys.argv)>1 else F):
            bad.clear(); cnt[0]=0; p=F[k](br,W); print(k,'contrôles',cnt[0],'défauts',len(bad),'erreurs JS',p.er[:2],flush=True)
            for b in bad[:12]: print('   ',b)
            p.cx.close()
        br.close()
