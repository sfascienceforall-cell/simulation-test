"""coherence.py [ids] [largeur] : après un clic ou un réglage à n'importe quel instant de la démo, le titre, l'image (textes), les cases, la note et les réglages disent-ils la même chose ?
Règles écrites d'après la chimie, pas d'après le code ; chaque état est relevé 0,1 s, 0,5 s, 1,5 s, 3 s et 6 s après le geste."""
import sys,re,math
from lib import *
from axe import if97,isub
def cvp(T): x=1-T/304.1282; return 7.3773/.101325*math.exp(304.1282/T*(-7.0602087*x+1.9391218*x**1.5-1.6463597*x**2-3.2995634*x**4))
def csu(T): x=1-T/216.592; return .51795/.101325*math.exp(216.592/T*(-14.740846*x+2.4327015*x**1.9-5.3061778*x**2.9))
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS; W=int(sys.argv[2]) if len(sys.argv)>2 else 538
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
BTN="t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()"
CTL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('select'),o=c.querySelector('output'),b=c.querySelector('.seg .on');return i?i.value+'|'+i.selectedOptions[0].text:o?o.innerText.replace(/\\n/g,''):b?b.innerText:''})"""
NT="()=>document.querySelectorAll('.simhost .note')[0].innerText"
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
def num(s): return float(re.sub(r'[^\d,−-]','',s).replace('−','-').replace(',','.'))
NB=r'[−+]?\d[\d\u202f]*(?:,\d+)?'
def etat(pg):
    s=pg.evaluate(STATE); T=[t for t in s['texts'] if t['a']>.4]; z=s['w']/335 if s['w']<335 else 1
    L=[]; x=None; y=0
    for t in T:
        if x is not None and abs(t['x0']-x)<1.2 and abs(t['ym']-y)<9: L[-1][0]+=t['t']
        else: L.append([t['t'],t['x0'],t['ym']/z])
        x=t['x1']; y=t['ym']
    ro=dict((r.split(' = ')[0].replace('\n',''),r.split(' = ',1)[1].replace('\n','')) for r in s['ro'])
    return dict(big=''.join(t['t'] for t in T if t['ym']/z<48 and t['y1']/z<84),sm=''.join(t['t'] for t in T if 48<=t['ym']/z<84),L=[l[0] for l in L if l[2]>=84],P=L,ro=list(ro.values()),rn=list(ro),nt=pg.evaluate(NT),c=pg.evaluate(CTL),z=z)
BAD=[]; N=0
def ko(lab,c,msg,e):
    global N; N+=1
    if not c:
        k=(lab.split('|')[0],msg.split(' (')[0])
        BAD.append((lab,msg)); 
        if sum(1 for b in BAD if b[1].split(' (')[0]==k[1])<=4: print('   INCOHÉRENT',lab,'→',msg,'|',e['big'],'|',e['sm'],'|',e['ro'],'|',e['nt'][:70],'|',e['c'],flush=True)
# ---------------- règles
def r_cin(l,e):
    b=e['big']; o=e['c'][0]; n=int(o[-1]) if o.startswith('Ordre') else None; tx=' '.join(e['L'])
    if 'Le graphe' in b: ko(l,n is None,'bilan : aucun ordre ne doit être choisi',e); ko(l,'Ordre 0' in e['nt'] and 'Ordre 2' in e['nt'],'bilan : la note cite les trois ordres',e); return
    ko(l,n is not None,'un ordre est choisi',e)
    m=re.search(r'(?:ordre|Ordre) (\d)',b); 
    if m: ko(l,int(m[1])==n,f"titre et choix de l'ordre ({b} / {o})",e)
    m=re.search(r'Ordre (\d)',e['nt']); 
    if m: ko(l,int(m[1])==n,'note et choix de l’ordre',e)
    NM=['[A]','ln[A]','1/[A]']
    if e['ro'][3]!='—': ko(l,e['ro'][3]==NM[n],'case « graphe droit »',e)
    if 'est une droite' in b: ko(l,b.split(' est')[0]==NM[n],'titre : le graphe droit',e)
    if 'une courbe' in b: ko(l,b.split(' :')[0]!=NM[n],'titre : une courbe',e)
    A=[x for x in e['L'] if re.fullmatch(NB,x)]; lcd=next((e['L'][i+1] for i,x in enumerate(e['L'][:-1]) if re.fullmatch(NB+' s',x)),None)
    m=re.search(r'A : (\d+) sur (\d+)',tx); a=num(e['ro'][2].split(' mol')[0]); ko(l,abs(int(m[1])-40*a)<=.52+.1,f"molécules et [A] ({m[0]} / {e['ro'][2]})",e)
    m=re.search(r'\[A\] = ('+NB+') mol',e['sm']); 
    if m: ko(l,abs(num(m[1])-a)<1e-9,'[A] du sous-titre et case',e)
    if '|' : 
        k=num(re.split('s|L|m',e['c'][1])[0]); u=['mol·L','s−1','L·mol'][n]; ko(l,u in e['c'][1].replace('⁻¹','−1'),f"unité de k du curseur ({e['c'][1]})",e)
        if b.startswith('k ='): ko(l,abs(num(re.search(NB,b)[0])-k)<1e-9,'k du titre et du curseur',e)
        if e['ro'][0]!='—': ko(l,abs(num(re.match(NB,e['ro'][0])[0])-k)<1e-9 and u in e['ro'][0],'k de la case',e)
S0=dict(H2=130.68,O2=205.14,N2=191.61,CO2=213.74,H2O=69.91,NH3=192.45,CaCO3=92.9,CaO=39.75,O3=238.93,H2O2=109.6)
RE=dict(ca=(178.3,160.6),nh=(-92.2,-198.75),ho=(-196.0,125.8),oz=(285.4,-137.6),gl=(6.01,22.0))
TOT=dict(me=-890.3,co=-221.0,ch=-74.8,so=-197.8)
def r_th(l,e):
    v,t=e['c'][0].split('|'); b=e['big']; tx=' | '.join(e['L'])
    if 'ΔG° (kJ)' in e['L']:
        ko(l,v in RE,f'liste sur Hess, image du four ({t})',e)
        if v not in RE: return
        H,S=RE[v]; T=num(e['c'][1].replace('K','')); G=H-T*S/1000; ko(l,any(x.replace('\u202f','')==f'{T:.0f} K' for x in e['L']),'température du four et curseur',e)
        g=num(e['ro'][3].replace('kJ','')); ko(l,abs(g-G)<.13,f'ΔG° de la case ({g} / {G:.2f})',e); ko(l,abs(num(e['ro'][0].replace('kJ',''))-H)<.06,'ΔH° de la case',e)
        if 'ΔG° < 0' in b or 'se décompose' in b: ko(l,G<.13,'titre ΔG° < 0',e)
        if 'ΔG° > 0' in b: ko(l,G>-.13,'titre ΔG° > 0',e)
        m=re.search('ΔG° = ('+NB+') kJ',b)
        if m: ko(l,abs(num(m[1])-G)<.13,'ΔG° du titre',e)
        if v=='ca' and l.endswith('6'): 
            if G<-.2: ko(l,'(CaO)' in tx,'four : il reste CaO',e)
            if G>.2: ko(l,'CO32−' in tx or 'CO₃' in tx,'four : calcaire intact',e)
    else:
        ko(l,v in TOT,f'liste sur ΔG°, image des ascenseurs ({t})',e)
        if v not in TOT: return
        for m in re.findall('(?:somme|direct|Direct) : ('+NB+') kJ',b): ko(l,abs(num(m)-TOT[v])<.05,'total du titre',e)
        if e['ro'][0]!='—': ko(l,abs(num(e['ro'][0].replace('kJ',''))-TOT[v])<.05,'ΔH° de la case',e)
        ko(l,(e['ro'][1]!='—')==('Même somme' in b or any(x[0] in '+−' and ' = ' in x and x.endswith('kJ') for x in e['L'])),'somme affichée et titre',e)
IO=dict(NaCl=2,glucose=1,uree=1,CaCl2=3,KBr=2); NOM=dict(NaCl='NaCl',glucose='glucose',uree='urée',CaCl2='CaCl2',KBr='KBr')
def r_co(l,e):
    v=e['c'][0].split('|')[0]; C=num(e['c'][1].replace('mol/L','')); T=num(e['c'][2].replace('°C','')); b=e['big']; o=IO[v]*C; tg=e['L'][0]; tx=' | '.join(e['L'])
    if C>0: m=re.match('(.+) ('+NB+') mol/L',tg); ko(l,bool(m) and m[1]==NOM[v] and abs(num(m[2])-C)<.0006,f'étiquette de la solution et réglages ({tg})',e)
    else: ko(l,tg=='eau pure','étiquette eau pure',e)
    ko(l,abs(num(e['ro'][0].replace('osmol/L',''))-o)<.0016*IO[v],'osmolarité de la case',e); P=o*.0821*(T+273.15); d=num(e['ro'][1].replace('atm','')); ko(l,abs(d-P)<=.006*P+.03,'Π dehors',e)
    m=re.search('('+NB+') mol/L',e['sm']); 
    if m and 'on dilue' not in e['sm']: ko(l,abs(num(m[1])-C)<.0006,'concentration du sous-titre',e)
    ef=0 if v=='uree' else o; ton='isotonique' if abs(ef-.3)<=.0201 else 'hypotonique' if ef<.3 else 'hypertonique'; t=e['ro'][3]
    if t!='—' and 'on dilue' not in e['sm']: ko(l,t==ton,f'tonicité de la case ({t}, attendu {ton})',e)
    if 'Hypotonique' in b or 'gonfle' in b or 'éclate' in b: ko(l,t=='hypotonique','titre hypotonique',e)
    if 'Hypertonique' in b or 'se plisse' in b: ko(l,t=='hypertonique','titre hypertonique',e)
    if 'Isotonique' in b: ko(l,t=='isotonique','titre isotonique',e)
    ko(l,('éclaté' in tx)==('éclate :' in b or 'quand même' in b or 'mais hypotonique' in b),'globule éclaté et titre',e)
    di=e['ro'][2]
    if di!='—' and 'garde sa forme' in b: ko(l,abs(num(di.replace('atm',''))-d)<.1*d,'isotonique : Π égales à 10 %',e)
    if di!='—' and ('se plisse' in b or 'eau sort' in b): ko(l,num(di.replace('atm',''))<=d*1.01,'hypertonique : Π dehors plus grande',e)
    if di!='—' and 'gonfle' in b: ko(l,num(di.replace('atm',''))>=d*.99,'il gonfle : Π dedans plus grande',e)
    n=e['nt']; 
    if t=='hypertonique': ko(l,'eau sort' in n,'note hypertonique',e)
    if t=='hypotonique': ko(l,'eau entre' in n or 'urée' in n,'note hypotonique',e); ko(l,('urée traverse' in n)==(v=='uree' and C>0),'note : urée',e)
    if t=='isotonique': ko(l,'autant' in n,'note isotonique',e)
W1='solide|liquide|gaz|supercritique'
def r_di(l,e):
    b=e['big']; st=e['ro'][2]; T=num(e['ro'][0].replace('°C','')); P=num(re.sub('atm','',e['ro'][1])); co2='−120' in e['L']; tx=' | '.join(e['L']); se=e['c'][0].split('|')[0]
    ko(l,abs(num(e['c'][1].replace('°C',''))-T)<=.3 and abs(math.log10(num(e['c'][2].replace('atm',''))/P))<.01,'curseurs et cases',e)
    ko(l,any(x.replace('fluide ','')==st.replace('fluide ','') for x in e['L']),f'état écrit à l’image ({st})',e)
    if se[0]=='c': ko(l,co2,'liste CO₂, image eau',e)
    if se[0]=='e': ko(l,not co2,'liste eau, image CO₂',e)
    ph=set(re.findall(W1,st))
    m=re.match('(Solide|Liquide|Gaz|Fluide supercritique)(?: :|$)',b)
    if m: ko(l,ph=={m[1].lower().replace('fluide ','')},f'titre et état ({b} / {st})',e)
    for w,a in (('fusion',{'solide','liquide'}),('la glace fond',{'solide','liquide'}),('solidification',{'solide','liquide'}),('ébullition',{'liquide','gaz'}),("l'eau bout",{'liquide','gaz'}),('liquéfaction',{'liquide','gaz'}),('sublim',{'solide','gaz'}),('condensation',{'solide','gaz'}),('trois phases',{'solide','liquide','gaz'}),('plus de limite',{'supercritique'}),('densités',{'liquide','gaz'})):
        if w in b.replace('’',"'"): ko(l,ph<=a and (len(ph)==len(a) or len(a)==2),f'titre et état ({b} / {st})',e)
    if '⇌' in b: ko(l,ph==set(re.findall(W1,b)),'titre équilibre et état',e)
    if '⇌' in b or 'trois phases' in b:
        K=T+273.15; d=[]   # écart à la courbe réelle, en P (relatif) ou en T
        if ph=={'liquide','gaz'} and K<(304.1 if co2 else 647): d=[abs((cvp if co2 else if97)(K)/P-1)/.02]
        elif ph=={'solide','gaz'}: d=[abs((csu if co2 else isub)(K)/P-1)/.02]
        elif ph=={'solide','liquide'}: d=[abs(T-(-56.56+.1108*(P/5.11-1)*5.11/5.11 if co2 else .01-(P-.006)/133))/.3]
        else: d=[abs(T-(-56.56 if co2 else .01))/.06, abs(P/(5.11 if co2 else .00604)-1)/.01]
        if d: d.append(0); ko(l,max(d)<=1.35 or ph=={'solide','gaz'} and max(d)<=2.6,f'équilibre annoncé hors de la courbe ({T} °C, {P} atm, écart {max(d):.2f})',e)
    m=re.match('('+NB+') (°C|atm) :',b)
    if m: ko(l,abs(num(m[1])-(T if m[2]=='°C' else P))<=(.11 if m[2]=='°C' else .006*P+.01) or 'plus de limite' in b,'valeur du titre et case',e)
    if m and 'triple' not in b:
        K=T+273.15; f=(cvp if co2 else if97) if re.search('ébullition|bout|liquéfaction',b) else (csu if co2 else isub) if 'sublim' in b or 'condensation' in b else None
        if f and K<(304 if co2 else 647): ko(l,abs(f(K)/P-1)<.03,f'palier : point hors de la courbe réelle ({T} °C, {P} atm, attendu {f(K):.3g})',e)
        if not f and not co2 and P<300: ko(l,abs(T-(.01-(P-.006)/133))<.12,f'palier : température de fusion ({T} °C, {P} atm)',e)
    for m in re.findall('('+NB+') °C, ('+NB+') atm',e['sm']): 
        if 'critique' not in e['sm']: ko(l,abs(num(m[0])-T)<.06 and abs(num(m[1])-P)<.006*P+1e-5,'sous-titre et cases',e)
    m=re.search('sous ('+NB+') atm',e['sm']); 
    if m: ko(l,abs(num(m[1])-P)<.006*P+1e-5,'pression du sous-titre',e)
    if 'on chauffe' in b.lower(): ko(l,'chauffage' in tx,'on chauffe : plaque',e)
    if 'on refroidit' in b: ko(l,'refroidissement' in tx,'on refroidit : plaque',e)
    if 'comprime' in b+e['sm'] or 'on détend' in b: ko(l,'plaque' in tx,'plaque neutre',e)
    n=e['nt']; ko(l,('CO₂' in n)<=co2 and ('l’eau,' in n)<=(not co2),'note et corps pur',e); ko(l,('Volume bloqué' in n)==('volume bloqué' in tx or 'plus dense' in tx or len(ph)==2 and 'piston bloqué' in b.lower() or 'densités' in b) or 'supercritique' in st,'note : volume bloqué',e)
    if 'supercritique' in st: ko(l,'point critique' in n,'note supercritique',e)
R=dict(zip(IDS,(r_cin,r_th,r_co,r_di)))
DUR={'cinetique':31,'thermochimie':28,'proprietes-colligatives':26,'diagramme-phases':27.6}
def gestes(sid,g):
    """gestes à faire en pleine démo, puis suites inhabituelles"""
    if sid=='cinetique': return [[('t','[A]')],[('t','ln[A]')],[('t','1/[A]')],[('s',0,0)],[('s',0,2)],[('s',1,.31)],[('s',2,.25)],[('b','Pause')],[('s',0,0),('s',1,.29),('s',2,1.35)],[('t','[A]'),('b','Lecture')],[('t','1/[A]'),('s',1,.05)],[('a',50)],[('a',97)]]
    if sid=='thermochimie': return [[('d',.2,.3,.55)],[('d',.2,.3,.95)],[('d',.55,.3,.45)],[('d',.55,.3,.98)],[('d',.8,.85,.85)],[('s',1,700)],[('s',1,1400)],[('b','Pause')],[('s',0,'nh')],[('s',0,'oz'),('s',1,900)],[('s',0,'co'),('s',1,1300)],[('s',0,'gl'),('s',1,273)],[('s',0,'gl'),('s',1,290),('b','Lecture')],[('d',.55,.3,.6),('b','Lecture')],[('s',1,1200),('b','Lecture')],[('a',30)],[('a',90)],[('s',0,'so'),('a',99)]]
    if sid=='proprietes-colligatives': return [[('d',.45,.935,.15)],[('d',.45,.935,.45)],[('d',.45,.935,.52)],[('d',.45,.935,.9)],[('s',0,'uree')],[('s',0,'CaCl2')],[('s',1,0)],[('s',1,.4)],[('s',1,.14)],[('s',1,.16)],[('s',2,5)],[('b','Pause')],[('b','Eau pure')],[('b','NaCl 0,9')],[('b','Urée')],[('s',0,'CaCl2'),('s',1,.4),('b','NaCl 0,9')],[('s',1,.1),('w',3),('s',1,.13)],[('s',0,'uree'),('s',1,0)],[('s',0,'uree'),('s',1,.02)],[('b','Eau pure'),('w',5),('s',1,.35)],[('a',20)],[('a',95)]]
    return [[('d',.25,.8,.3)],[('d',.45,.8,.45)],[('d',.8,.9,.8)],[('d',.95,.68,.95)],[('b','Chauffer')],[('b','Refroidir')],[('b','Comprimer')],[('b','Détendre')],[('b','Pause')],[('s',1,-30)],[('s',2,-1)],[('s',2,2.5)],[('s',0,'libre')],[('d',.4,.7,.5)],[('d',.33,.66,.36)],[('s',1,4)],[('s',1,96)],[('s',1,92),('s',2,-.04)],[('p',)],[('p',),('b','Comprimer')],[('p',),('b','Chauffer')],[('s',0,'demo')],[('s',0,'c3'),('w',3),('b','Chauffer')],[('s',0,'e1'),('w',3),('b','Refroidir')],[('s',0,'e1'),('w',2.5),('b','Chauffer')],[('s',0,'c5'),('w',5),('b','Détendre')],[('b','Chauffer'),('w',20),('b','Chauffer')],[('d',.6,.7,.62),('b','Chauffer')],[('d',.6,.7,.62),('b','Refroidir')],[('d',.6,.7,.62),('b','Comprimer')],[('d',.6,.7,.62),('b','Détendre')],[('d',.12,.86,.12),('b','Chauffer')],[('d',.4,.7,.4),('b','Lecture')],[('a',45)],[('a',88)]]
def fait(pg,sid,g,w,h):
    if g[0]=='s': pg.evaluate(SET,[g[1],g[2]])
    elif g[0]=='b':
        try: pg.evaluate(BTN,g[1])
        except Exception:
            if g[1] in('Pause','Lecture'): pass
            else: raise
    elif g[0]=='p':
        t=[t for t in pg.evaluate(STATE)['texts'] if t['t']=='point triple']
        if t: z=w/335 if w<335 else 1; x=t[0]['x0']-10*z; y=(t[0]['y0']+t[0]['y1'])/2-13*z; ev(pg,'down',x+3,y+2); ev(pg,'up',x+3,y+2)
    elif g[0]=='w': run(pg,g[1]*1000)
    elif g[0]=='a': i=[i for i,t in enumerate(pg.evaluate("()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>c.innerText)")) if 'Avancement' in t][0]; pg.evaluate(SET,[i,g[1]])
    elif g[0]=='t':
        for t in pg.evaluate(STATE)['texts']:
            if t['t']==g[1] and t['y0']>300*w/335 if w<335 else t['t']==g[1] and t['y0']>300: ev(pg,'down',(t['x0']+t['x1'])/2,(t['y0']+t['y1'])/2+40); ev(pg,'up',(t['x0']+t['x1'])/2,(t['y0']+t['y1'])/2+40); break
    elif g[0]=='d':
        x=g[1]*w; y=g[2]*h
        if sid=='thermochimie' and g[1]<.7: P=[(x,y),(x,(y+g[3]*h)/2),(x,g[3]*h)]
        else: P=[(x,y),((x+g[3]*w)/2,y),(g[3]*w,y)]
        ev(pg,'down',*P[0]); [(ev(pg,'move',*q),run(pg,50)) for q in P[1:]]; ev(pg,'up',*P[-1])
class Anc:
    """ANC=<dossier> : rejoue le crible sur d'anciens scene.js (contrôle du contrôle)"""
    def __init__(s,br,sid): s.b=br; s.i=sid
    def new_context(s,**k):
        c=s.b.new_context(**k); f=open(f"{os.environ['ANC']}/{s.i}.js",encoding='utf-8').read(); c.route('**/'+s.i+'/scene.js',lambda r:r.fulfill(status=200,content_type='text/javascript; charset=utf-8',body=f)); return c
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        errs=[]
        cx,pg=open_page(br if not os.environ.get('ANC') else Anc(br,sid),sid,W,errs=errs); s=pg.evaluate(STATE); w,h=s['w'],s['h']; n0=N; f=R[sid]
        t=.3
        while t<DUR[sid]: run(pg,250); t+=.25; f(f'démo {t:.2f}s',etat(pg))
        INST=[2.2+i*(DUR[sid]-3)/9 for i in range(10)]; G=gestes(sid,0)
        for a,g in enumerate(G):
            for t0 in ([INST[a%10],INST[(a*3+4)%10],INST[(a*7+8)%10]]):
                pg.evaluate(BTN,'Relancer'); run(pg,t0*1000,100)
                for q in g: fait(pg,sid,q,w,h)
                t=0
                for d in (.1,.5,1.5,3,6): run(pg,(d-t)*1000,50); t=d; f(f'{g} à {t0:.1f}s|+{d}',etat(pg))
        print(sid,N-n0,'règles, erreurs',errs[:2],flush=True); cx.close()
    br.close()
print(N,'règles vérifiées,',len(BAD),'incohérences')
