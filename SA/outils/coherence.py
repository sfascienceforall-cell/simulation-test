"""Crible de cohérence : à chaque image, le titre, le canevas, les cases et la note doivent dire la même chose.
   1) démo entière : aucune case ni note ne donne une réponse avant son titre ; 2) clic ou commande à des instants quelconques de la démo ; 3) réglages inhabituels.
   python3 coherence.py [ids|-] [largeur]"""
import re,sys,random,itertools,os
_a=sys.argv; sys.argv=['x']; from inter import SETR,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
src=open('/home/claude/vague7/SA/outils/gestes.py',encoding='utf-8').read(); exec(re.search(r'CL=""".*?"""',src,re.S).group(0))
random.seed(5); w=int(sys.argv[2]) if len(sys.argv)>2 else 538; ids=[i for i in IDS if len(sys.argv)<2 or sys.argv[1]=='-' or any(k in i for k in sys.argv[1].split(','))]
f=lambda s: float(re.sub(r'[\u202f\u00a0 %]','',s).replace('−','-').replace(',','.'))
VAL="()=>[...document.querySelectorAll('.simhost .ctl input')].map(e=>e.type==='checkbox'?e.checked:+e.value)"
def lire(pg):
    s=pg.evaluate(STATE); T=sorted([t for t in s['texts'] if t['a']>.3],key=lambda t:(round(t['ym']/6),t['x0'])); tit=''.join(t['t'] for t in sorted([t for t in T if t['ym']<52],key=lambda t:t['x0'])); sub=''.join(t['t'] for t in sorted([t for t in T if 52<=t['ym']<84],key=lambda t:t['x0'])); can=' ¦ '.join(t['t'] for t in T if t['ym']>84)
    return dict(tit=tit,sub=sub,can=can,T=T,ro=[x.split(' = ',1)[1] for x in s['ro']],nt=s['nt'].split('À retenir')[0],val=pg.evaluate(VAL))
def pres(a,b,d=0.0): return abs(a-b)<=d+1e-9
def aberrante(e,demo,t):
    P=[]; m,md,s,q=e['ro']; g=re.search(r'Moyenne ([\d,]+) · médiane ([\d,]+)',e['tit'])
    if g and not demo:
        if f(g.group(1))!=f(m.split(' ')[0]): P.append('titre moyenne ≠ case')
        if f(g.group(2))!=f(md.split(' ')[0]): P.append('titre médiane ≠ case')
    g=re.search(r'moyenne ([\d,]+) min',e['can'])
    if g and (m=='?' or f(g.group(1))!=f(m.split(' ')[0])): P.append(f'image moyenne {g.group(1)} ≠ case {m}')
    g=re.search(r'médiane = .*?([\d,]+) min',e['can'])
    if g and f(g.group(1))!=f(md.split(' ')[0]): P.append('image médiane ≠ case')
    g=re.search(r'(?<!avant l\'oubli : moyenne ± s, )(?:s ≈|écart-type) ([\d,]+) min',e['can'])
    if g and 'avant' not in e['can'] and (s=='?' or f(g.group(1))!=f(s.split(' ')[0])): P.append('image s ≠ case')
    if demo and t<1.95 and [x for x in e['ro'] if x!='?']: P.append('case avant le 1er titre')
    if demo and t<10.7 and re.search(r'58,5',e['nt']+m) or demo and t<19.7 and '66,3' in e['nt']+s: P.append('réponse en avance')
    v=[int(x['t']) for x in e['T'] if re.fullmatch(r'\d+',x['t']) and 125<x['ym']<165]
    if len(v)==10 and not demo:
        z=sorted(v); q1,q3=z[2],z[7]; hi=q3+1.5*(q3-q1); lo=q1-1.5*(q3-q1); n=sum(x>hi or x<lo for x in z)
        if (n>0)!=('barrière de Tukey' in e['nt']): P.append(f'atypique {z} note')
        if abs(sum(v)/10-f(m.split(' ')[0]))>.051: P.append('file ≠ moyenne')
    return P
def etes(e,demo,t):
    P=[]; s,es,ic,tt=e['ro']; n=int(e['val'][0]); g=re.match(r'(\d+) patients : s ≈ ([\d,]+) ; ES ≈ ([\d,]+)',e['tit'])
    if g and not demo:
        k=int(g.group(1)); c=re.search(r'n = (\d+) patients',e['can'])
        if not c or int(c.group(1))!=k: P.append('n titre ≠ image')
        if f(g.group(2))!=f(s.split(' ')[0]): P.append('s titre ≠ case')
        if not pres(f(g.group(3)),f(es.split(' ')[0]),.051): P.append('ES titre ≠ case')
        c=re.search(r'Avec n = (\d+)',e['nt'])
        if c and int(c.group(1))!=k: P.append('n note ≠ titre')
        c=re.search(r'(\d+) échantillons',e['sub']); d=re.search(r'les (\d+) moyennes',e['can'])
        if c and d and c.group(1)!=d.group(1): P.append('nombre d\'échantillons')
        if c and n!=k: P.append(f'plusieurs échantillons : n titre {k} ≠ curseur {n}')
        c=re.search(r'écart-type des moyennes ≈ ([\d,]+)',e['sub']); d=re.search(r'moyennes : ± ([\d,]+)',e['can'])
        if c and d and c.group(1)!=d.group(1): P.append('écart-type des moyennes')
    if ic!='—':
        a,b=map(f,ic.split(' à ')); dedans=a<=120<=b
        if 'Cet IC' in e['nt'] and dedans==('ne contient pas' in e['nt']): P.append(f'IC {ic} contre note')
    if demo and re.search(r'n = (\d+) patients',e['can']) and t<19 and t>.9 and int(re.search(r'n = (\d+) patients',e['can']).group(1))!=n: P.append('démo : n image ≠ curseur')
    if demo and t<19 and 'elle va de' in e['nt']: P.append('note ES trop tôt')
    return P
def arbre(e,demo,t):
    P=[]; R,B,w=e['val'][:3]; u=['R']*int(R)+['B']*int(B); L=[u[i]+u[j] for i in range(len(u)) for j in range(len(u)) if w or i!=j]; p={k:L.count(k)/len(L) for k in ('RR','RB','BR','BB')}; at=[p['RR'],p['RB']+p['BR'],p['BB'],p['RR']+p['BR']]
    for x,y,t1 in zip(e['ro'],at,(8.4,15.4,13.8,15.4)):
        if x=='?':
            if not demo or t>t1+.06: P.append('case ? hors démo')
        elif demo and t<t1-.06: P.append('case en avance')
        elif not pres(f(x),y,.00005001): P.append('case fausse')
    if demo and t<15.3 and re.search(r'0,625|0,357',e['nt']): P.append('note en avance')
    o=[f(x) for x in re.findall(r'observé ([\d,]+) %'.replace(' %','\u00a0%'),e['can'])]
    g=re.search(r'2 rouges : ([\d,]+)\u00a0% observé',e['tit'])
    if g and o and f(g.group(1))!=o[0]: P.append('observé titre ≠ barre')
    if o and abs(sum(o)-100)>.21: P.append('somme observée')
    g=re.search(r'sur ([\d\u202f]+) paires',e['sub']); c=re.search(r'sur ([\d\u202f]+) paires :',e['can'])
    if g and c and not demo and g.group(1)!=c.group(1): P.append('nombre de paires')
    if demo and t<25.85 and 186/5 in o and 'fois sur 500' not in e['tit'] and t>25.5: P.append('observé final avant son titre')
    g=re.match(r'(2 rouges|rouge puis bleue|bleue puis rouge|2 bleues) : ([\d,]+)',e['tit'])
    if g and 'observé' not in e['tit'] and not demo and not pres(f(g.group(2)),100*p[{'2 rouges':'RR','rouge puis bleue':'RB','bleue puis rouge':'BR','2 bleues':'BB'}[g.group(1)]],.051): P.append('titre chemin')
    return P
def anniv(e,demo,t):
    P=[]; n=int(e['val'][0]); pa,a,b,ob=e['ro']; g=re.match(r'(\d+) personnes : ([\d,]+)\u00a0% ; toi : ([\d,]+)\u00a0%',e['tit']); c=re.search(r'n = (\d+)',e['can'])
    if g and not demo:
        k=int(g.group(1))
        if k<2: P.append('titre à 0 ou 1 personne')
        if c and int(c.group(1))!=k: P.append('n titre ≠ image')
        if f(pa)!=k*(k-1)/2: P.append('paires')
        if f(g.group(2))!=f(a.split('\u00a0')[0]) or f(g.group(3))!=f(b.split('\u00a0')[0]): P.append('P titre ≠ case')
        c=re.search(r'Avec (\d+) personnes',e['nt'])
        if c and int(c.group(1))!=k: P.append('n note ≠ titre')
    h=re.search(r'(\d+) / (\d+) sur ([\d\u202f]+)',ob); s=re.search(r'(?:sur|tout,) ([\d\u202f]+) groupes : ([\d,]+)\u00a0% et ([\d,]+)',e['sub']); N=re.search(r'Observé sur ([\d\u202f]+) groupes',e['nt'])
    if h:
        H,M,T=map(f,h.groups())
        if s and (f(s.group(1))!=T or not pres(f(s.group(2)),100*H/T,.051) or not pres(f(s.group(3)),100*M/T,.051)): P.append('observé titre ≠ case')
        if N and f(N.group(1))!=T: P.append('observé note ≠ case')
        z=re.search(r'(?:même date|un doublon) : (\d+) sur (\d+)',e['can'])
        if z and (int(z.group(2))>T or int(z.group(1))>H): P.append('grille ≠ case')
        if z and T==int(z.group(2)) and int(z.group(1))!=H: P.append('grille ≠ case (doublons)')
        z=re.search(r'(\d+)/200 · toi : (\d+)/200',e['tit'])
        if z and (int(z.group(1)),int(z.group(2)))!=(H,M): P.append('titre final ≠ case')
        if demo and T==200 and not z: P.append('200 groupes comptés avant le titre')
    if 'Un groupe de' in e['tit'] and h is not None and False: pass
    if demo and (a!='?' and t<11.44 or b!='?' and t<14.84): P.append('case en avance')
    if not demo and '?' in a+b: P.append('case ?')
    return P
def tests(e,demo,t):
    P=[]; pr,se,sp,dep=e['val'][:4]; rv,a1,a2,need=e['ro']; g=re.match(r'(\d) tests? positifs? : (.*?) de malades',e['tit']); pc=[x['t'] for x in sorted([x for x in e['T'] if '%' in x['t'] and x['x0']>.55*max(z['x1'] for z in e['T']) and 200<x['ym']<450 and x['fs']>17],key=lambda x:x['ym'])]
    p=pr/100; O=[p/(1-p)]; r=(se/100)/(1-sp/100)
    for j in range(3): O.append(O[-1]*(r if not dep or j==0 else 1))
    V=[o/(1+o) for o in O]
    def bon(tx,v): return v>.9995 if '99,9\u00a0%' in tx and '>' in tx else pres(f(tx.replace('%','')),100*v,.051 if ',' in tx else .51)
    for j,x in enumerate(pc):
        if not bon(x,V[j+1]): P.append(f'image étage {j+1} {x}')
    if g:
        d=int(g.group(1))
        if d!=len(pc) or g.group(2).replace(' ','\u00a0')!=pc[d-1].replace(' ','\u00a0'): P.append(f'titre {e["tit"]} ≠ image {pc}')
    for j,x in ((1,a1),(2,a2)):
        if (x=='?')!=(len(pc)<j): P.append(f'case « après {j} » {x} pour {len(pc)} étages')
        elif x!='?' and not bon(x,V[j]): P.append('case fausse')
    c=re.search(r'cote \(malades / sains\).*? : ?(?:¦ )?([^¦]*→[^¦]*|[\d,]+)',e['can'])
    if c:
        k=len([z for z in c.group(1).split('→')])-1; att=len(pc) if not dep else min(1,len(pc))
        if k!=att: P.append(f'cote : {k} sauts pour {att}')
    g=re.search(r'Prix à payer après (\d) test',e['nt'])
    if g and int(g.group(1))!=len(pc): P.append('note : nombre de tests')
    if ('Erreurs identiques' in e['nt'])!=bool(dep): P.append('note : erreurs identiques')
    if re.search(r'¦ 0 sain',e['can']): P.append('0 sain')
    if demo and (t<12.3 or 19.7<t<24) and need!='?': P.append('case besoin en avance')
    return P
F=dict(zip(IDS,(aberrante,etes,arbre,anniv,tests))); DUR=dict(zip(IDS,(27.5,31,30,27.2,29)))
def W0(pg): return min(600,max(335,pg.evaluate("document.querySelector('.simhost canvas').offsetWidth")))
def hasard_canevas(pg):
    W=W0(pg); x,y=random.uniform(14,W-14),random.uniform(95,605); pg.evaluate(CL,[x,y,None,None] if random.random()<.6 else [x,y,min(W-14,max(14,x+random.uniform(-150,150))),y])
def hasard(pg):
    r=random.random()
    if r<.45: hasard_canevas(pg)
    elif r<.75:
        B=[b for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)") if 'Relancer' not in b]; b=random.choice(B); pg.evaluate("t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText===t).click()",b)
    else:
        L=[c for c in pg.evaluate(LIST) if c['vis']]; c=random.choice(L)
        if c['k']=='check': pg.evaluate(CHK,c['i'])
        else: pg.evaluate(SETR,[c['i'],random.choice([c['min'],c['max'],c['min']+c['step'],round(random.uniform(c['min'],c['max'])/c['step'])*c['step']])])
if __name__=='__main__':
    tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            pb={}; n=0; errs=[]
            def note(lab,demo,t):
                global n
                e=lire(pg); n+=1
                for x in F[sid](e,demo,t): pb.setdefault(x,[]).append((lab,round(t,2),e['tit'][:60],e['sub'][:60],e['ro']))
            cx,pg=open_page(br,sid,w,errs=errs); pg.evaluate(BTN,'Relancer'); t=0
            while t<DUR[sid]-.1: run(pg,50,50); t+=.05; note('démo',True,t)
            cx.close()
            for k in range(int(os.environ.get('KN','26'))):   # interruption de la démo à un instant quelconque, puis cinq actions
                cx,pg=open_page(br,sid,w,errs=errs); pg.evaluate(BTN,'Relancer'); t=random.uniform(.05,DUR[sid]-.5); run(pg,round(t*1000/50)*50,50); v=0; act=[]
                B=[b for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)") if 'Relancer' not in b]; L=[c for c in pg.evaluate(LIST) if c['vis']]
                if k%2: b=random.choice(B); pg.evaluate("t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText===t).click()",b); act.append(b)
                else:
                    c=random.choice(L)
                    if c['k']=='check': pg.evaluate(CHK,c['i'])
                    else: pg.evaluate(SETR,[c['i'],random.choice([c['min'],c['max'],c['min']+c['step']])])
                    act.append(c['lab'].split('\n')[0])
                for q in range(6):
                    for d in (20,60,100,200,400,700,1100): run(pg,d,20); note(f'interruption à {t:.1f} s, {act}, geste {q}',False,t)
                    hasard(pg)
                cx.close()
            tot+=len(pb)+len(errs); print(f'== {sid} {w} : {n} images lues, {len(pb)} incohérences, erreurs {errs[:2]}',flush=True)
            for k,v in sorted(pb.items(),key=lambda z:-len(z[1]))[:14]: print('   ',len(v),'×',k,'|',v[0])
        br.close()
    print('TOTAL',tot)
