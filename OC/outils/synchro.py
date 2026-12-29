"""synchro.py [largeur] : tendances-periodiques, image par image (16,7 et 50 ms) sur la boucle entière, puis sur les 15 parcours libres :
le titre du canevas, la carte du bas, l'étiquette sous l'atome et les cases à côté du canevas disent-ils la même chose à chaque image ?"""
import sys, re
from lib import *
W=int(sys.argv[1]) if len(sys.argv)>1 else 538
TAB={'Li':(3,128,520.2,.98),'Be':(4,96,899.5,1.57),'B':(5,84,800.6,2.04),'C':(6,76,1086.5,2.55),'N':(7,71,1402.3,3.04),'O':(8,66,1313.9,3.44),'F':(9,57,1681.0,3.98),'Na':(11,166,495.8,.93),'Mg':(12,141,737.7,1.31),'Al':(13,121,577.5,1.61),'Si':(14,111,786.5,1.90),'P':(15,107,1011.8,2.19),'S':(16,105,999.6,2.58),'Cl':(17,102,1251.2,3.16),'K':(19,203,418.8,.82),'Ca':(20,176,589.8,1.0),'Ga':(31,122,578.8,1.81),'Ge':(32,120,762.0,2.01),'As':(33,119,944.5,2.18),'Se':(34,120,941.0,2.55),'Br':(35,120,1139.9,2.96),'Rb':(37,220,403.0,.82),'Sr':(38,195,549.5,.95),'In':(49,142,558.3,1.78),'Sn':(50,139,708.6,1.96),'Sb':(51,139,830.6,2.05),'Te':(52,138,869.3,2.10),'I':(53,139,1008.4,2.66)}
ION={'Na':(102,1),'Mg':(72,2),'K':(138,1),'Ca':(100,2),'O':(140,-2),'F':(133,-1),'Cl':(181,-1),'S':(184,-2)}
J=r"""([n,ms])=>{const V=window.__V,o=[];for(let i=0;i<n;i++){__S.step(ms);const T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3),z=Math.min(1,document.querySelector('.simhost canvas').offsetWidth/335),L=[];const G={};T.filter(t=>!t.rot).sort((a,b)=>a.ym-b.ym).forEach(t=>{L.push([t.t,t.x0,t.x1,t.ym/z])});o.push([L,[...document.querySelectorAll('.simhost .read .ro b')].map(b=>b.innerText)])}return o}"""
def lignes(L):
    """regroupe les morceaux d'une même ligne (indices et exposants compris)"""
    out=[]
    for t,a,b,y in sorted(L,key=lambda q:q[1]):
        for o in out:
            if abs(o[3]-y)<11 and -3<a-o[2]<9: o[0]+=t; o[2]=b; break
        else: out.append([t,a,b,y])
    return out
nb=lambda t: float(re.sub(r'[^\d,]','',t).replace(',','.'))
def lire(im):
    L,ro=im; G=lignes(L); ti=' '.join(o[0] for o in G if o[3]<52); bas=[o for o in G if o[3]>394]
    ro=[q.replace('\u00a0',' ') for q in ro]; d={'titre':ti,'ro':ro}
    for o in bas:
        t=o[0]
        if m:=re.match(r'([A-Z][a-z]?) : (\d+) protons',t): d['el']=(m[1],int(m[2]))
        if m:=re.search(r'(?:ionisation :|Ei =) (.*) kJ',t): d['e']=nb(m[1])
        if m:=re.search(r'(?:électronégativité :|χ =) ([\d,]+)',t): d['x']=nb(m[1])
    d['esp']=[o[0] for o in bas if re.fullmatch(r'[A-Z][a-z]?\d?[+−]?',o[0]) and o[3]<450]; d['nel']=[int(re.sub(r'\D','',o[0])) for o in bas if o[0].startswith('électrons :')]
    d['lab']=[o[0] for o in sorted(G,key=lambda q:q[1]) if 250<o[3]<416 and re.search(r' : \d+ pm$',o[0])]
    return d
def juge(d):
    t=d['titre']; pb=[]
    m=re.search(r'([A-Z][a-z]?) : rayon (\d+) pm$',t) 
    if m and m[1] in TAB and 'el' in d:
        z,r,e,x=TAB[m[1]]
        if int(m[2])!=r: pb.append('rayon du titre')
        if d['el']!=(m[1],z): pb.append(f"titre {m[1]}, bas {d['el'][0]}")
        if abs(d.get('e',-1)-round(e+1e-6))>1 or abs(d.get('x',-1)-x)>.006: pb.append(f"titre {m[1]}, courbes {d.get('e')} {d.get('x')}")
        if d['ro'][0]!=f'{r} pm': pb.append(f"titre {m[1]}, case {d['ro'][0]}")
    if t.startswith('F, le plus') and (d.get('el')!=('F',9) or d.get('x')!=3.98 or d['ro'][0]!='57 pm'): pb.append(f"titre F, bas {d.get('el')} {d.get('x')}, case {d['ro'][0]}")
    if d['nel']:
        a=re.match(r'([A-Z][a-z]?) (cède|gagne)',t); i=re.match(r'([A-Z][a-z]?)(\d?)([+−]) :',t); S=[re.match(r'[A-Z][a-z]?',q)[0] for q in d['esp']]
        etat=[(q[-1] in '+−') for q in d['esp']]; voulu=[False,False] if a and a[2]=='cède' else [True,False] if (a or i and i[3]=='+') else [True,True]
        if etat!=voulu: pb.append(f"titre « {t} », bas {d['esp']}")
        for k in (0,1):
            z,r=TAB[S[k]][:2]; ri,q=ION[S[k]]
            if d['nel'][k]!=(z-q if voulu[k] else z): pb.append(f"titre « {t} », électrons {d['nel']}")
            if not d['lab'][k].endswith(f' : {ri if voulu[k] else r} pm'): pb.append(f"titre « {t} », étiquette {d['lab'][k]}")
            if f'{ri if voulu[k] else r} pm' not in d['ro'][0]: pb.append(f"titre « {t} », case {d['ro'][0]}")
    return pb
with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for ms in (1000/60,50):
        errs=[]; cx,pg=open_page(br,IDS[1],W,errs=errs); pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); n=int(30000/ms); R=[]
        while len(R)<n: R+=pg.evaluate(J,[min(120,n-len(R)),ms])
        D=[lire(q) for q in R]; P={}; prev=None
        for k,d in enumerate(D):
            for x in juge(d): P.setdefault(x,[]).append(k)
            cle=(d.get('el'),tuple(d['esp']),tuple(d['nel']))
            if prev and d['titre']!=prev[0]: print(f"   {ms:4.1f} ms  {k*ms/1000:5.2f} s  {d['titre'][:44]:<46} bas {d.get('el') or list(zip(d['esp'],d['nel']))}")
            prev=(d['titre'],cle)
        print(f'boucle {ms:.1f} ms :',len(D),'images,',sum(len(v) for v in P.values()),'désaccords',errs[:2]); tot+=len(P)
        for x,v in P.items(): print('      ',x,len(v),'images, dès',round(v[0]*ms/1000,2),'s')
        cx.close()
    for ms in (1000/60,50):
        cx,pg=open_page(br,IDS[1],W); P={}; N=0
        for v in pg.evaluate("()=>[...document.querySelector('.simhost select').options].map(o=>o.value)"):
            pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",v)
            for d in map(lire,pg.evaluate(J,[int(10500/ms),ms])):
                N+=1
                for x in juge(d): P[v+' '+x]=P.get(v+' '+x,0)+1
        print(f'parcours libres {ms:.1f} ms :',N,'images,',sum(P.values()),'désaccords',list(P.items())[:6]); tot+=len(P); cx.close()
    print('TOTAL',tot); br.close()
