"""Crible de cohérence (modèle : SA/outils/coherence.py) : à chaque image, titre, canevas, cases, curseurs et note disent la même chose.
1) démo entière, réponses jamais en avance ; 2) clic ou commande à un instant quelconque de la démo, puis gestes au hasard ; 3) toutes les combinaisons.  python3 coherence.py [ids|-] [largeur]"""
import re,sys,random,itertools,os,math
_a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from cas import CL,agir; from lib import *; sys.argv=_a
random.seed(5); w=int(sys.argv[2]) if len(sys.argv)>2 else 538; ids=[i for i in IDS if len(sys.argv)<2 or sys.argv[1]=='-' or any(k in i for k in sys.argv[1].split(','))]
f=lambda s: float(re.sub(r'[\u202f\u00a0 %]','',s).replace('−','-').replace(',','.'))
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.type==='checkbox'?i.checked:i.tagName==='SELECT'?i.value:+i.value; return [...c.querySelectorAll('.seg button')].findIndex(b=>b.classList.contains('on'))})"
OUT="()=>[...document.querySelectorAll('.simhost .ctl output')].map(o=>o.textContent).join(' ¦ ')"
def lire(pg):
    s=pg.evaluate(STATE); k=min(1,s['w']/335); T=[t for t in s['texts'] if t['a']>.3]; li=lambda a,b:''.join(t['t'] for t in sorted([t for t in T if a*k<=t['ym']<b*k],key=lambda t:t['x0'])); can=' ¦ '.join(t['t'] for t in T if t['ym']>84*k)
    return dict(tit=li(0,52),sub=li(52,84),can=can,T=T,k=k,W=s['w'],ro=[x.split(' = ',1)[1].replace('\n',' ') for x in s['ro']],nt=s['nt'].split('À retenir')[0],val=pg.evaluate(VAL),out=pg.evaluate(OUT))
def gameto(e,demo,t):
    P=[]; st,pl,ad,ce=e['ro']; m=e['val'][0]; tit,can=e['tit'],e['can']; st=st.replace('\u00ad','')
    if m==2:
        g=re.search(r'cellule : (≈ )?(\d+) µm',can); n={'1':1,'2':2,'4':4,'8':8,'16':16,'32':32}.get(ce)
        if g and n and int(g.group(2))!=round(120/n**(1/3)): P.append(f'diamètre {g.group(2)} pour {n} cellules')
        if g and not n and int(g.group(2)) not in (26,30): P.append('diamètre du blastocyste')
        J=[x for x in re.findall(r'J\d',tit)]; 
        h=re.search(r': (\d+) cellules?$|zygote, (\d+) cellule',tit)
        if h and not demo and int(h.group(1) or h.group(2))!=n: P.append('nombre titre ≠ case')
        if 'à 32 cellules' in tit and n not in ((16,32) if not demo else (8,16,32)): P.append(f'morula : case {ce}')
        if tit.startswith('J0 à J3') and n not in (1,2,4,8): P.append('compteur en avance sur le titre')
        if 'blastocyste' in tit and (ce!='≈ 60 à 100' or 'J5–J6' not in st): P.append('blastocyste : case')
        if 'cavité' in tit and not (ce=='64 à 100' or demo and ce=='32') : P.append(f'cavité : case {ce}')
        if 'éclosion' in e['sub'] and ce!='≈ 100': P.append('éclosion : case')
        if not demo and J and not any(j in st for j in J): P.append(f'jour titre {J} ≠ stade {st}')
        if re.search(r'≈ 100 cellules$',tit): P.append('J5 annoncé à 100')
    else:
        g=re.search(r'^(?:\d+ )?[^:]*: (2n|n), (\d)c$',tit)
        if g and not demo and (g.group(1)!=pl or (g.group(2)+'c')!=ad): P.append('ploïdie ou ADN titre ≠ case')
        v=re.findall(r'(?:^| ¦ )(\d(?:,\d)?)c(?= ¦)',can); v=v[0] if v else None
        if v and '→' not in ad and ',' not in v and v+'c'!=ad and not demo: P.append(f'ADN image {v}c ≠ case {ad}')
        g=re.match(r'(\d) sperm',tit)
        if g and not demo and g.group(1)!=ce: P.append('nombre titre ≠ case')
        if m==1:
            nb=3 if e['val'][2] else 2; z=re.search(r'1 ovule, (\d) globules',tit); y=re.search(r'(\d) globules ¦ polaires',can); x=re.search(r'1 \+ (\d) globules',ce)
            for q in (z,y,x):
                if q and int(q.group(1))!=nb: P.append('nombre de globules')
            if 'grossit' in tit and 'croissance' not in st or 'pause' in tit and '(bloqué)' not in st and not (demo and t<11.1): P.append(f'stade {st}')
            if '35 µm' in e['sub'] and 'grossit' in tit and False: P.append('')
    return P
def caryo(e,demo,t):
    P=[]; an,ch,ka,nb=e['ro']; pr,pa,dv,xy,sx=e['val']; tit,can=e['tit'],e['can']; de='de la mère' if pa==0 else 'du père'
    g=re.match(r'(4[5-7],[XY]+(?:,[+−]21)?) : (.*)',tit)
    if g:
        if g.group(1)!=ka or not ka.startswith(nb): P.append('caryotype titre ≠ case')
        if not re.search(nb+r' chrom',can) or 'Caryotype du zygote' not in can: P.append('caryotype image')
        z=re.search(r'(2n(?: [+−] 1)?) ¦',can); a={'47':'2n + 1','46':'2n','45':'2n − 1'}[nb]
        if not z or z.group(1)!=a: P.append('2n ± 1')
        nom={'47,XX,+21':'trisomie 21','47,XY,+21':'trisomie 21','47,XXY':'Klinefelter','45,X':'Turner','47,XXX':'triple X','47,XYY':'un Y de plus','46,XX':'sans anomalie','46,XY':'sans anomalie'}.get(ka,'non viable')
        if g.group(2)!=nom: P.append(f'nom {ka} {g.group(2)}')
        if {'47':'n + 1','46':'n (normale)','45':'n − 1'}[nb]!=ch: P.append('cellule choisie')
    elif ka!='…': P.append('case caryotype sans son titre')
    if ka=='…' and (not re.search(r'46 chrom',can) or 'zygote 'in can): P.append('46 attendu avant la fécondation')
    if an!='…':
        if tit.startswith('Aucune cellule')!=(an=='4 / 4') and 'cellule' in tit.lower() and 'normale' in tit: P.append('cellules normales titre ≠ case')
        if (an=='4 / 4')!=(dv==0): P.append('nombre anormal')
        L=[x['t'] for x in e['T'] if x['t'] in ('n + 1','n − 1','n') and x['ym']<330*e['k']]
        if len(L)>=3 and (L.count('n')!=(0 if dv==0 else 2)) and len(L)==4: P.append('étiquettes des cellules')
    elif 'normale' in tit and not (demo): P.append('titre avant la case')
    if ('Caryotype de' in can or 'Caryotype du père' in can) and de not in can: P.append('parent')
    if tit.startswith('Méiose d') and de not in tit: P.append('parent titre')
    if ('âge de l\'ovocyte' in e['nt'])!=(ka.endswith('+21') and pa==0): P.append('note âge')
    if ('45,X' in e['nt'])!=(ka=='45,X'): P.append('note Turner')
    if ('globules polaires' in e['nt'])!=(pa==0): P.append('note globules')
    if ('× 2,5' in can)!=(pr==0) or ('agrandie' in e['nt'])!=(pr==0): P.append('case 21')
    if pa==1 and 'ovule' in tit: P.append('ovule du père')
    return P
def liaison(e,demo,t):
    P=[]; a,b,db,itf=e['ro']; d1,d2,co,N=e['val'][:4]; tit,can,nt=e['tit'],e['can'],e['nt']; k=e['k']; sw=(e['W']/k if e['W']/k<600 else 600)
    L=[x for x in e['T'] if re.fullmatch(r'[\d\u202f]+',x['t']) and 428*k<x['ym']<444*k]; E=[int(f(x['t'])) for x in sorted(L,key=lambda x:x['x0'])]
    if len(E)!=8 and (t<.25 or t>31): return []
    if len(E)!=8: return ['huit effectifs non lus '+str(len(E))]
    g=re.search(r'([\d\u202f ]+) descendants?',can); n=int(f(g.group(1))); my='ta carte' in can
    if abs(sum(E)-n)>(3 if my else 0): P.append(f'somme {sum(E)} ≠ {n}')
    if not my:
        G=[int(f(x['t'])) for x in sorted([x for x in e['T'] if re.fullmatch(r'[\d\u202f]+',x['t']) and x['ym']>575*k],key=lambda x:x['x0'])]
        if G!=[E[0]+E[1],E[2]+E[3],E[4]+E[5],E[6]+E[7]]: P.append(f'groupes {G}')
        r1,r2,dd=[(E[2]+E[3]+E[6]+E[7])/n*100 if n else 0,(E[4]+E[5]+E[6]+E[7])/n*100 if n else 0,E[6]+E[7]]; at=r1*r2/1e4*n
        for x,y in ((a,r1),(b,r2)):
            if x!='…' and abs(f(x[:-3])-y)>.0501: P.append('distance case')
        if db!='…' and (int(db.split(' / ')[0])!=dd or abs(f(db.split(' / ')[1])-at)>(.0501 if at<9.95 else .501)): P.append(f'doubles {db} {at}')
        if itf not in('…','trop peu de doubles') and abs(f(itf)-(1-dd/at))>.00501: P.append('interférence')
        g=re.match(r'Mesuré : ([\d,]+) et ([\d,]+) cM',tit)
        if g and (g.group(1)+' cM'!=a or g.group(2)+' cM'!=b): P.append('titre ≠ cases')
        q=[x['t'] for x in e['T'] if re.fullmatch(r'[\d,]+\u00a0?\s?%',x['t'])]
        if len(q)>1 and a!='…' and b!='…' and (abs(f(q[0])-f(a[:-3]))>.01 or abs(f(q[1])-f(b[:-3]))>.01): P.append('image ≠ cases')
        if 'Tirage en cours' in tit and a!='…': P.append('case pendant le tirage')
        if not demo and f'Distance A–C : {d1+d2} cM' not in nt: P.append('note A–C')
        if not demo and f'{d1} cM' not in can: P.append('règle ≠ curseur')
        if co==0 and dd and not demo: P.append('double avec coïncidence 0')
    else:
        H=re.findall(r'juste|trop court|trop long|trop faible|trop forte',can)
        if ('Réussi' in tit)!=(H==['juste']*3) or ('Carte retrouvée' in nt)!=('Réussi' in tit): P.append(f'défi {H} {tit}')
        if 'Réussi' in tit and (f'{d1} cM et {d2} cM' not in tit): P.append('défi : nombres')
    if demo:
        tout=can+' '+e['sub']+' '+tit+' '+nt+' '+e['out']+' '.join(e['ro'])
        if t<20.35 and re.search(r'\b12(,0)? (cM|%)',tout): P.append('12 cM en avance')
        if t<23.55 and re.search(r'\b(18|30)(,0)? (cM|%)',tout): P.append('18 cM en avance')
        if t<26.75 and re.search(r'\b43\b|28,7',e['sub']+tit+nt+' '.join(e['ro'])): P.append('43 en avance')
        if t<28.95 and (re.search(r'0,60?\b',e['out']+tit+e['sub']) or itf!='…'): P.append('coïncidence en avance')
        if t<17.15 and '26' in tit: P.append('26 en avance')
    return P
def risque(e,demo,t):
    P=[]; tit,can,nt,sub=e['tit'],e['can'],e['nt'],e['sub']; v=e['val'][0]; R=e['ro']; A,Ga,Fi,Po=R
    T={'r1':(1,1,1),'r2':(2,2,2),'r3':(0,0,0),'d1':(2,2,2),'d2':(3,3,3),'x1':(1,2,0),'x2':(0,0,0),'x3':(2,2,2)}
    if v!='r4':
        c={0:'0',1:'1/4',2:'1/2',3:'3/4',4:'tous'}; att=[c[x] for x in T[v]]
        for x,y in zip((A,Ga,Fi),att):
            if x!='…' and x.split(' ')[0]!=y: P.append(f'case {x} ≠ {y}')
        g=re.match(r'(\d+) atteints? sur ([\d\u202f]+)$',tit); h=re.search(r'([\d\u202f]+) naissances?',can); z=re.search(r'atteints : ([\d,]+)\s?%',can); y=re.search(r'probabilité : (\d+)\s?%',can)
        if g and (not h or f(g.group(2))!=f(h.group(1)) or not z or abs(f(z.group(1))-100*int(g.group(1))/f(g.group(2)))>.0501): P.append('naissances titre ≠ image')
        if y and int(y.group(1))!=T[v][0]*25: P.append('probabilité')
        g=re.match(r'Ici, (\d) atteints sur (\d)',tit)
        if g and (not h or h.group(1)!=g.group(2) or not z or abs(f(z.group(1))-100*int(g.group(1))/int(g.group(2)))>.0501): P.append('démo : naissances')
        g=re.match(r'Risque : (\S+) par enfant',tit)
        if g and A!='…' and g.group(1)!=A.split(' ')[0]: P.append('risque titre ≠ case')
        g=re.match(r'Garçons (\S+), filles (\S+)',tit)
        if g and (g.group(1)!=Ga.split(' ')[0] or g.group(2)!=Fi.split(' ')[0]): P.append('titre X ≠ cases')
        if tit=='Aucun enfant atteint' and T[v][0]: P.append('aucun atteint')
        if re.match(r'Ovule ',tit) and not demo and '' : P.append('')
        if (v[0]=='x')!=('le Y du père' in nt) or (v[0]=='d')!=('pénétrance' in nt): P.append('note')
        if A=='…' and re.search(r'^(Risque|Garçons|Aucun)',tit): P.append('titre avant la case')
        if 'enfants possibles' in can and v[0]!='x': P.append('enfants possibles hors X')
    else:
        F=e['val'][1]; n=6*F; g=re.match(r'Risque : 1 sur ([\d\u202f]+)',tit); h=re.search(r'([\d\u202f]+) couples',can)
        if not h or f(h.group(1))!=n: P.append('couples')
        if g and (f(g.group(1))!=n or f(A[2:])!=n or f'1/{F} ' not in sub+' '): P.append('risque 1/n')
        if g and '1 enfant atteint' not in can: P.append('titre avant l\'image')
        if not g and A!='…' and 'éfi' not in tit: P.append('case avant le titre')
        if A!='…' and '1 enfant atteint' not in can: P.append('case avant l\'image')
    g=re.match(r'Réussi : défi (\d)',tit)
    if g and f'Défi {g.group(1)} réussi' not in nt: P.append('défi titre ≠ note')
    g=re.match(r'Défi (\d) :',tit)
    if g and f'Défi {g.group(1)}' not in nt: P.append('défi note')
    if 'avis médical' not in nt: P.append('avis médical')
    return P
F=dict(zip(IDS,(gameto,caryo,liaison,risque))); DUR=dict(zip(IDS,(31.8,31.4,31.2,31.6)))
def hasard(pg,net=False):
    r=random.random() if not net else .5+.5*random.random(); W=min(600,max(335,pg.evaluate("document.querySelector('.simhost canvas').offsetWidth")))
    if r<.4: x,y=random.uniform(14,W-14),random.uniform(95,605); pg.evaluate(CL,[x,y,None,None] if random.random()<.6 else [x,y,min(W-14,max(14,x+random.uniform(-150,150))),y+random.uniform(-60,60)])
    elif r<.65: B=[b for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].filter(b=>b.offsetParent).map(b=>b.innerText)") if 'Relancer' not in b]; pg.evaluate("t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText===t).click()",random.choice(B))
    else:
        c=random.choice([c for c in pg.evaluate(LIST) if c['vis']])
        if c['k']=='check': pg.evaluate(CHK,c['i'])
        elif c['k']=='seg': pg.evaluate(SEG,[c['i'],random.randrange(len(c['opts']))])
        elif c['k']=='select': pg.evaluate(SETS,[c['i'],random.choice(c['opts'])])
        else: pg.evaluate(SETR,[c['i'],random.choice([c['min'],c['max'],c['min']+c['step'],round(random.uniform(c['min'],c['max'])/c['step'])*c['step']])])
def combos(sid):
    if 'gameto' in sid: return [f'0={m};1={x}'+(f';2={g}' if m==1 else '') for m in (0,1,2) for g in ((0,1) if m==1 else (0,)) for x in range(0,101,2)]
    if 'caryo' in sid: return [z for a,b,d,x,s in itertools.product((0,1),repeat=5) if not(x and not(a and b and d)) and not(a and b and s) for z in [f'0={a};1={b};2={d};3={x};4={s};b:Rejouer;@900','@1700','@2800','@2300','@2600']+[f'c:G{g};@{q}' for g in range(4) for q in (300,3000)]]
    if 'liaison' in sid: return [f'0={a};1={b};2={c};3={n};b:Nouveau;@{q}' for a,b in ((1,1),(1,25),(25,1),(25,25),(12,18),(5,9)) for c in (0,.6,1) for n in (500,5000) for q in (500,2600)]+['b:Défi;@300','0=1;1=1;@200','2=0;@200','2=1;0=25;1=25;@200','b:Quitter;@2600']
    return [f'0={v};@{q}' for v in ('r1','r2','r3','d1','d2','x1','x2','x3') for q in (500,3500,7500)]+[z for v in ('r2','d2','x1','x2','x3') for z in [f'0={v};@8000']+[f'c:C{n};@{q}' for n in range(4) for q in (300,1500)]+['b:Faire;@500','b:100;@200']]+['0=r4;@300']+[f'1={n};@{q}' for n in (10,25,45,500) for q in (300,2500,3000)]
if __name__=='__main__':
    tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            pb={}; n=0; errs=[]; ETATS=[]
            def note(lab,demo,t):
                global n
                e=lire(pg); n+=1
                if not demo: ETATS.append(e)
                for x in F[sid](e,demo,t): pb.setdefault(re.sub(r'\d+','#',x),[]).append((lab,round(t,2),x,e['tit'][:60],e['sub'][:60],e['ro']))
            cx,pg=open_page(br,sid,w,errs=errs); pg.evaluate(BTN,'Relancer'); t=0
            while t<DUR[sid]-.15: run(pg,50,50); t+=.05; note('démo',True,t)
            W=min(600,max(335,pg.evaluate("document.querySelector('.simhost canvas').offsetWidth"))); g2=(W-20)/8; mob=W<420; w0=W-20; hx=78 if mob else 104; ch=129; cw=min(150,(w0-hx-10)/2); gx=10+hx+(w0-hx-10-2*cw)/2; L=pg.evaluate(LIST); n1=n
            for c in combos(sid):
                c=re.sub(r'G(\d)',lambda m:f'{W/2+(2*int(m.group(1))-3)*g2},{102+min(38,g2-5.5)}',c); c=re.sub(r'c:C(\d)',lambda m:f'c:{gx+(int(m.group(1))%2+.5)*cw},{164+(int(m.group(1))//2+.5)*ch-6}',c); agir(pg,c,L); note(c,False,0)
            cx.close(); n2=n
            for k in range(int(os.environ.get('KN','24'))):
                cx,pg=open_page(br,sid,w,errs=errs); pg.evaluate(BTN,'Relancer'); t=random.uniform(.05,DUR[sid]-.5); run(pg,round(t*20)*50,50)
                dem=True
                for q in range(6):
                    net=q==0 and k%3<2 or q==1; hasard(pg,net); dem=dem and not net   # une commande arrête toujours la démo ; un clic sur l'image, pas forcément
                    for d in (20,60,100,200,400,700,1100): run(pg,d,20); note(f'interruption à {t:.1f} s, geste {q}',dem,99 if dem else 0)
                cx.close()
            vus=att=0
            for _ in range(6000):
                a,b=random.choice(ETATS),random.choice(ETATS)
                if a['ro']==b['ro'] or '…' in a['ro'][:3] or '…' in b['ro'][:3]: continue
                att+=1
                try: vus+=bool(F[sid](dict(a,ro=b['ro']),False,0))
                except ValueError: vus+=1
                if att>=100: break
            print(f'   témoin : {vus} mélanges détectés sur {att}'); tot+=len(pb)+len(errs); print(f'== {sid} {w} : {n} images lues (démo {n1}, combinaisons {n2-n1}, gestes {n-n2}), {len(pb)} incohérences, erreurs {errs[:2]}',flush=True)
            for k,v in sorted(pb.items(),key=lambda z:-len(z[1]))[:12]: print('   ',len(v),'×',v[0][2],'|',v[0])
        br.close()
    print('TOTAL',tot)
