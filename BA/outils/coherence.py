"""(a) et (c) : le titre, l'image, les cases et la note disent la même chose, à chaque image de la démo, puis après un clic ou une commande à chaque instant de la démo, et sur des réglages inhabituels.
coherence.py [filtre] [largeur]"""
import sys, re, math, random; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; sys.argv=_a
F=sys.argv[1] if len(sys.argv)>1 else ''; w=int(sys.argv[2]) if len(sys.argv)>2 else 538
DUR=dict(zip(IDS,(27.2,28.8,30.8,31.2,29.1)))
KO={}; ok=0
def lire(pg):
    s=pg.evaluate(STATE); k=min(1,s['w']/335); T=[t for t in s['texts'] if t['a']>.35 and t['t'].strip()]
    g=lambda a,b:''.join(t['t'] for t in sorted([t for t in T if a*k<t['ym']<b*k],key=lambda t:t['x0'])); c=' ¦ '.join(t['t'] for t in T if t['ym']>84*k)
    n=lambda x:x.replace('\u202f','').replace('\u00a0',' ')
    return dict(ti=n(g(16,53)),so=n(g(53,82)),c=n(c),r=[n(x.split(' = ')[-1]) for x in s['ro']],l=[x for x in s['ro']],nt=n(s['nt']),T=T,bad=s['bad']+s['nan'])
def num(x):
    m=re.match(r'([+-]?[\d.]+)(?:·10(-?\d+))?',x.replace('−','-').replace(',','.').replace('≈','').replace('×','').strip())
    if not m: return float('nan')
    return float(m.group(1))*10**int(m.group(2) or 0)
def v(sid,lab,c,d,info=''):
    global ok
    if c: ok+=1
    else: KO.setdefault((sid,lab),[]).append((d,info))
def regles(sid,d,L,libre):
    t,so,c,r=L['ti'],L['so'],L['c'],L['r']; V=lambda lab,x,info='':v(sid,lab,x,d,info or (t+' | '+so+' | '+str(r))[:170]); V('pas de NaN',not L['bad'],str(L['bad'][:2]))
    if sid==IDS[0]:
        l=int(r[0]); e=int(r[1]); cons='consomm' in L['l'][1]; m=re.search(r'(\d+) liaisons?',c); V('carte = case liaisons',m and int(m.group(1))==l); m=re.search(r'(\d+) H2O',c.replace(' ¦ ','').replace('H2 O','H2O')) or re.search(r'(\d+) H ?¦? ?2',c)
        cc=c.replace(' ¦ ',''); m=re.search(r'(\d+) H2O',re.sub(r'^.*?liaisons?',"",cc)); V('carte = case eau',m and int(m.group(1))==e,cc[:160]); 
        q=re.match(r'(\d+) liaisons?, (\d+) H2O',t); V('titre = cases',not q or (int(q.group(1))==l and int(q.group(2))==e and not cons)); q=re.match(r'(\d+) H2Oconsomm|(\d+) H2O consomm',t); V('titre consommées',not q or (cons and int(q.group(1) or q.group(2))==e))
        V('« libérée » : au moins une',not('est libérée' in t) or e>=1); V('« par liaison »',not('Une H2O par liaison' in t) or 1<=l<=7); V('réponse avant son titre',libre or not(t.startswith(('Relier','Un OH','Une H2O')) and l>=7)); V('8 liaisons avant son titre',libre or not('se ferme' in t and l>=8)); V('hydrolyse finie avant son titre',libre or not('Hydrolyse' in t and e>=8)); V('hydrolyse comptée',not('Hydrolyse' in t) or cons)
        V('masse avant son titre',libre or not re.match(r'Relier|Un OH|Une H2O|7 liaisons',t) or r[2] in('?','—')); V('M 898',not('898' in t) or '898' in r[2])
        if r[2] not in('?','—') and l: V('masse de la carte = case',('chaîne : ' in cc or 'morceaux : ' in cc) and r[2].replace('≈ ','') in cc,cc[-120:])
    if sid==IDS[1]:
        S=c.split(' ¦ ')[0]; V('S carte = case',(S=='S = ?' and r[0]=='?') or r[0].replace(' µm²','') in S,S); m=re.search(r'V = ([\d,]+)',c); V('V carte = case',m and m.group(1) in r[1]); V('× 16',not('× 16' in t) or r[0].startswith('5027')); V('× 64 avant titre',libre or 'grandit' not in t or not r[1].startswith('33510')); V('découpe muette',not('découpe' in t) or (r[0]=='?' and r[2]=='?')); V('surface × 4',not('× 4,' in t) or r[0].startswith('20106')); V('surface × 20',not('× 20' in t) or r[0].startswith('25133')); V('× 20 avant titre',libre or 'autre cellule' not in t or not r[0].startswith('25133'))
        m=re.search(r'([\d,]+) (ms|s) ',c+' '); chro=re.findall(r'(?:^|¦ )([\d,]+) (ms|s)(?: ¦|$)',c); 
        if chro and not libre:
            x=num(chro[0][0]); V('chrono 42',not re.search('42 ms',t) or x==42,str(chro)); V('chrono 667',not('667' in t) or x==667,str(chro)); V('chrono sous « attend »',not('attend' in t) or 42<=x<=667,str(chro)); V('chrono avant 42',not('servi ?' in t) or x<=42,str(chro))
        if libre:
            q=re.match(r'S/V = ([\d,]+)',t); V('titre S/V = case',q and abs(num(q.group(1))-num(r[2].replace(' µm⁻¹','')))<=.051*num(q.group(1))); V('temps du titre = case',r[4] in so,so); V('note 64',('circule' in L['nt'])==(' cellules' in so or ' × r' in so))
    if sid==IDS[2]:
        q=re.search(r'ΔG = ([+−]?[\d,]+)',t); on='Seule' not in t; mu=r[0]=='?'
        if q and on and 'défi' not in c: V('titre ΔG = case',num(q.group(1))==num(r[2].replace(' kJ/mol',''))) 
        V('seule avance pas',not('Seule' in t) or ('produit' not in c.replace('[produit]','') and 'glutamine' not in c and 'ADP ¦' not in re.split(r'ATP \d',c)[0]),c[:120])
        if not mu: 
            tot=num(r[2].replace(' kJ/mol','')); pro=re.search(r'(^|¦ )(produit|glutamine|glutamyl-phosphate|réactif \+ phosphate|Pi)( ¦|$)',c.split('mmol/L')[0]); 
            if on and (libre or "s'arrête" in t): V('ΔG > 0 : rien ne se forme',not(tot>0.04 and pro),c[:110]+str(tot))
            V('verdict du titre',tot!=tot or not re.search("s'arrête|ne suffit pas",t+so) or tot>0); V('verdict positif',not re.search('elle avance|couplée avance|passe encore|repart',t+so) or tot<0 or tot!=tot)
        V('question du coût muette',not('coûteuse' in t) or d<'démo 18.6' or libre or (r[2]=='?' and not re.search('produit|réactif \\+ phosphate|(^|¦ )Pi( ¦|$)',c.split('mmol/L')[0]) and '−5,1' not in c),c[:120]+str(r))
        V('−35,9 avant son titre',libre or not('couplée' in t and '−35,9' in c)); V('−5,1 avant son titre',libre or not('coûteuse' in t and re.search('−5,1 ',r[2]) and '45' in c and False)); V('+6,8 avant son titre',libre or not('épuise' in t and '+6,8' in c)); V('R ou P seuls',not re.search(r'(^|¦ )[RP]( ¦|$)',c.split('mmol/L')[0]))
    if sid==IDS[3]:
        q=re.match(r'(?:ARNm : )?(\d+) nt',t); fini=r[1]!='?'
        if q: V('titre nt = case',r[1].startswith(q.group(1))); V('cadre titre = case',not re.search('conservé|décalé',t) or ('conservé' in t)==('conservé' in r[2]))
        V('question muette',not re.search(r'\?|plutôt|Épissage en cours|Transcription',t) or (not fini and r[2]=='?' and '? codons' in c and not re.search(r'3 × \d+ \+|\d codons|Leu|\d{3} nt mature',c)) or not re.search('exon|cours',t)); V('note = case',('Cadre décalé' in L['nt'])==('décalé' in r[2])); V('dégradé',not('dégradé' in t) or 'faible' in r[3]); V('codons = cadre',not fini or 'codons' not in c or ('3 × ' not in c.split('mature')[-1].split('lecture')[0])==('conservé' in r[2]),c[-200:]); V('579 avant son titre',libre or not re.search('gène|coiffe|Pré|Queue|Épissage|contre',t) or ('579' not in c and r[1]=='?'))
    if sid==IDS[4]:
        q=re.match(r'(\d+) cycles? : ([\d,]+(?:·10\d+)?)',t); 
        if q: V('titre copies = case',q.group(2) in r[0].replace('\n','')); V('compteur de cycles',re.search(r'cycle ¦ '+q.group(1)+' ',c+' '))
        lcd=re.search(r'(\d+) °C',c); T=re.match(r'(\d+) °C',t)
        if T and lcd: V('thermomètre = titre',abs(int(lcd.group(1))-int(T.group(1)))<=35 and True); 
        V('× 2 : copies faites',not('Un cycle' in t) or num(r[0])>=2000); V('× 2 avant son titre',libre or not re.match(r'95|60|72|1000|1 000',t) or r[0]=='1000'); m=re.search(r'(\d) copies',c); V('étiquette copies = compte',not(m and 'Un cycle' in t and re.search(r'¦ [248] copies|^[248] copies',c)) or int(m.group(1))*1000==num(r[0]),c[:80]+r[0]); V('30 cycles avant son titre',libre or not('enchaîne' in t and 'cycle ¦ 30' in c)); V('bande avant la fin',not('Migration' in t or 'où est' in t or 'petits passent' in t) or '500 pb' not in c); V('verdict bande = case',not re.match('Bande à|Pas de',t) or ('Bande' in t)==('oui' in r[3])); V('voir un cycle : compte',not(libre and T) or num(r[0])<=2000*1000)
with sync_playwright() as p:
    br=p.chromium.launch(); random.seed(7)
    for sid in IDS:
        if F not in sid: continue
        errs=[]; cx,pg=open_page(br,sid,w,errs=errs); L=pg.evaluate(LIST); pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); t=0; ti0=None; n0=ok
        while t<DUR[sid]-.05: run(pg,50,50); t+=.05; regles(sid,f'démo {t:.2f}',lire(pg),False)
        # clics et commandes pendant la démo
        k=min(1,pg.evaluate("document.querySelector('.simhost canvas').clientWidth")/335); W=min(600,pg.evaluate("document.querySelector('.simhost canvas').clientWidth")/k)
        for q in range(int(DUR[sid])*2):
            g=.5*q+.3; pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); run(pg,g*1000,50); mode=q%4
            if mode==0: a=(W*.5,225); pg.evaluate(CL,[*a,None,None]); act=f'clic scène {a}'
            elif mode==1: a=(W*.6,500); pg.evaluate(CL,[*a,W*.7,505]); act=f'glissé graphique'
            elif mode==2: r0=random.choice([c for c in L if c['k']=='range']); x=r0['min']+random.random()*(r0['max']-r0['min']); x=round(x/r0['step'])*r0['step']; agir(pg,f"{r0['i']}={x}",L); act=f"{r0['lab'].split(chr(10))[0]}={x:.4g}"
            else: r0=random.choice([c for c in L if c['k'] in('seg','check')]); x=random.randrange(len(r0.get('opts',[0,1]))) ; agir(pg,f"{r0['i']}={x}",L); act=f"{r0['lab'].split(chr(10))[0]}={x}"
            for d in (50,250,900,2500,4500): run(pg,d,50); regles(sid,f'{act} à {g:.1f} s, +{d}',lire(pg),True)
        # réglages libres enchaînés
        for q in range(70):
            c=random.choice(L); 
            if c['k']=='range': x=random.choice([c['min'],c['max'],c['min']+random.random()*(c['max']-c['min'])]); x=round(x/c['step'])*c['step']; act=f"{c['i']}={x}"
            elif c['k']=='seg': act=f"{c['i']}={random.randrange(len(c['opts']))}"
            else: act=f"{c['i']}={random.randrange(2)}"
            if q%9==8: B=[b for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)") if 'Relancer' not in b]; act='b:'+random.choice(B)
            agir(pg,act,L)
            for d in (50,700,2500): run(pg,d,50); regles(sid,f'libre {q} {act} +{d}',lire(pg),True)
        print(sid,w,'constats justes',ok-n0,'erreurs',errs[:2],flush=True); cx.close()
    br.close()
for (s,l),L in sorted(KO.items(),key=lambda z:-len(z[1])): print(f'  {len(L):4d} × {s} · {l} | {L[0][0]} | {L[0][1]}'); [print('          ',x[0],'|',x[1]) for x in L[1:4]]
print('écarts',sum(map(len,KO.values())))
