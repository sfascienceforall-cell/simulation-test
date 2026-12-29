"""Vérification indépendante : lit ce que la page affiche (canevas, lectures, note) et recalcule avec numpy/scipy à partir des tirages refaits en Python (même graine).
Aucune formule de la page n'est reprise : tests par scipy.stats (ttest_rel, ttest_ind Welch, fisher_exact, chi2_contingency, hypergeom), corrélation partielle par résidus de régression.
python3 verif.py"""
import re,sys,math
import numpy as np
from scipy import stats
from alea import *
_a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
KO=[]; N=[0]
def net(s): return re.sub(r'[\u202f\u00a0 %]','',s).replace('mmHg','').replace('mg/L','').replace('ln:','').replace('pt','').replace('−','-').replace('+','').replace(',','.').rstrip('.')
def egal(nom,aff,vrai):
    N[0]+=1; vrai=float(vrai); a=net(aff)
    if a.startswith('<'): ok=vrai<float(a[1:])
    elif a.startswith('>'): ok=vrai>float(a[1:])
    else: d=len(a.split('.')[1]) if '.' in a else 0; ok=abs(float(a)-vrai)<=.5*10**-d*(1+1e-6)+1e-9
    if not ok: KO.append((nom,aff,vrai))
    return ok
def vrai(nom,c,*x):
    N[0]+=1
    if not c: KO.append((nom,)+x)
def T(pg):
    s=pg.evaluate(STATE); L=sorted([t for t in s['texts'] if t['a']>.3],key=lambda t:(round(t['ym']/6),t['x0'])); return ' ¦ '.join(t['t'] for t in L),dict(x.split(' = ',1) for x in s['ro']),s['nt'],L
g1=lambda p,t,k=1: re.search(p,t).group(k)
with sync_playwright() as p:
    br=p.chromium.launch()
    # ---- 1. droite de Henry
    cx,pg=open_page(br,IDS[0],538)
    for n,s,ln in ((24,.7,0),(24,.35,0),(24,.35,1),(24,1,0),(24,.7,1),(240,.7,1),(240,.45,0),(240,1,0),(240,.1,1)):
        pg.evaluate(SEG,[1,0 if n==24 else 1]); pg.evaluate(SETR,[0,s])
        if pg.evaluate("()=>document.querySelectorAll('.simhost .ctl')[2].querySelector('input').checked")!=bool(ln): pg.evaluate(CHK,2)
        run(pg,2600); r=rng(1859); x=8*np.exp(s*np.array([gauss(r) for _ in range(n)])); y=np.log(x) if ln else x; t,ro,nt,L=T(pg); k=f'henry n={n} σ={s} ln={ln}'
        egal(k+' moyenne',ro['Moyenne'],y.mean()); egal(k+' médiane',ro['Médiane'],np.median(y)); egal(k+' g1',ro['Asymétrie (g₁)'],stats.skew(y)); egal(k+' m−2s',ro['Moyenne − 2s'],y.mean()-2*y.std(ddof=1)); egal(k+' moyenne canevas',g1(r'moyenne ([\d,]+)',t),y.mean()); egal(k+' g1 canevas',g1(r'Asymétrie g ¦? ?1? ?¦? ?1? ?≈ ([−\d,]+)',t) if re.search(r'Asymétrie g ¦? ?1? ?¦? ?1? ?≈ ([−\d,]+)',t) else ro['Asymétrie (g₁)'],stats.skew(y))
        if ln: egal(k+' géométrique',g1(r'≈ ([\d,]+) mg/L, la moyenne géométrique',nt),stats.gmean(x))
    q=pg.evaluate("[.001,.0208333333,.1,.3125,.5,.75,.9791666667].map(p=>SFA.st.invPhi(p))"); vrai('quantiles normaux',np.allclose(q,stats.norm.ppf([.001,.0208333333,.1,.3125,.5,.75,.9791666667]),atol=1e-7),q)
    # niveaux : chaque point est-il à (quantile, valeur) ? lu sur les ronds blancs des niveaux
    cx.close(); cx,pg=open_page(br,IDS[0],538); pg.evaluate("""()=>{window.__A=[];const P=CanvasRenderingContext2D.prototype,a=P.arc;P.arc=function(x,y,r,b,c){if(Math.abs(r-3.4)<1e-6&&this.canvas.isConnected){const m=this.getTransform(),k=this.canvas.width/this.canvas.offsetWidth;__A.push([(m.a*x+m.e)/k,(m.d*y+m.f)/k])}return a.apply(this,arguments)}}"""); run(pg,11700); pg.evaluate('__A=[]'); run(pg,50); A=pg.evaluate('__A'); t,ro,nt,L=T(pg); pts=np.array(sorted({(round(a,3),round(b,3)) for a,b in A})); r=rng(1859); x=np.sort(8*np.exp(.7*np.array([gauss(r) for _ in range(24)]))); z=stats.norm.ppf((np.arange(1,25)-.5)/24)
    vrai('24 niveaux',len(pts)==24,len(pts)); lab={u['t']:u for u in L if u['ym']>330}; X=lambda v:(lab[v]['x0']+lab[v]['x1'])/2; x0,x1=X('0'),None
    zt=[u for u in L if u['t'] in('−2','−1','1','2') and u['ym']>560]; ax={u['t']:(u['x0']+u['x1'])/2 for u in zt}; ech=(ax['2']-ax['−2'])/4; milieu=(ax['2']+ax['−2'])/2; ygr={u['t']:u['ym'] for u in L if u['t'] in('0','10','20','30','40') and u['x1']<46 and u['ym']>330}; ey=(ygr['0']-ygr['40'])/40
    vrai('place des tubes = quantiles normaux',np.abs((pts[:,0]-milieu)/ech-z).max()<.02,np.abs((pts[:,0]-milieu)/ech-z).max()); vrai('hauteur = dosage trié',np.abs((ygr['0']-pts[:,1])/ey-x).max()<.25,np.abs((ygr['0']-pts[:,1])/ey-x).max()); cx.close()
    # ---- 2. régression vers la moyenne
    cx,pg=open_page(br,IDS[1],538); r=rng(196276); A=np.array([gauss(r) for _ in range(300)]).reshape(100,3)
    def reg(ro_,q,bas):
        H=125+15*math.sqrt(ro_)*A[:,0]; X=np.floor(H+15*math.sqrt(1-ro_)*A[:,1]+.5); Y=np.floor(H+15*math.sqrt(1-ro_)*A[:,2]+.5); o=np.lexsort((np.arange(100),X if bas else -X))[:q]; return X[o].mean(),Y[o].mean(),H[o].mean(),X.mean(),Y.mean(),np.corrcoef(X,Y)[0,1]
    pg.evaluate(SETR,[0,.6]); run(pg,1500)
    for ro_ in (.6,.35,.9,0,1):
        for q in (10,5,25,50,37):
            for bas in (0,1):
                pg.evaluate(SETR,[0,ro_]); pg.evaluate(SETR,[1,q]); pg.evaluate(SEG,[2,bas]); pg.evaluate(SEG,[3,1]); run(pg,1800); m1,m2,h,*_=reg(ro_,q,bas); t,ro,nt,L=T(pg); k=f'régression ρ={ro_} q={q} bas={bas}'
                egal(k+' m1',ro['Retenus, 1re mesure'],m1); egal(k+' m2',ro['Retenus, 2e mesure'],m2); egal(k+' écart',ro['Changement moyen'],m2-m1); egal(k+' prévu',ro['Prévu : 125 + ρ(m₁ − 125)'],125+ro_*(m1-125)); g=re.search(r'écart du jour moyen : ([+− \d,]+) la 1re fois, ([+− \d,]+) la 2e',t); egal(k+' jour 1',g.group(1),m1-h); egal(k+' jour 2',g.group(2),m2-h)
    cx.close(); cx,pg=open_page(br,IDS[1],538); m1,m2,h,mx,my,rr=reg(.6,10,0); run(pg,12600); t=T(pg)[0]; g=re.search(r"les 100(?: patients)? : ([\d,]+) puis ([\d,]+)",t); egal('démo ensemble 1',g.group(1),mx); egal('démo ensemble 2',g.group(2),my); run(pg,8000); t=T(pg)[0]; print('régression démo :',m1,m2,'habitude',h-125,'écarts',m1-h,m2-h,'r',rr); cx.close()
    # ---- 3. biais de sélection
    cx,pg=open_page(br,IDS[2],538); r=rng(3); pop=[1 if r()<.78-.56*i/24 else 0 for j in range(16) for i in range(25)]; vrai('vraie proportion cachée au départ',T(pg)[1]['Vraie proportion']=='—')
    def tir(m,nb,r):
        a=[q for q in range(400) if m=='alea' or q%25<8]; L=[]
        for q in range(nb): z=q+int(r()*(len(a)-q)); a[q],a[z]=a[z],a[q]; L.append(a[q])
        return sum(pop[q] for q in L)/nb
    def serie(m,nb,g,q): r=rng(g); return np.array([tir(m,nb,r) for _ in range(q)])
    c40,a40,c100,a100=serie('conv',40,140,201),serie('alea',40,618,201),serie('conv',100,141,200),serie('alea',100,619,200)
    run(pg,5900); t=T(pg)[0]; g=re.search(r'(\d+) sportifs sur 40 : ([\d,]+)',t); vrai('démo devant la salle',int(g.group(1))==round(c40[0]*40),g.group(0),c40[0]); egal('idem %',g.group(2),c40[0]*100)
    run(pg,8000); t=T(pg)[0]; g=re.search(r'(\d+) sportifs sur 40 : ([\d,]+)',t); vrai('démo au hasard',int(g.group(1))==round(a40[0]*40),g.group(0),a40[0]); egal('vraie proportion',T(pg)[1]['Vraie proportion'],sum(pop)/4); run(pg,6000); t=T(pg)[0]; G=list(zip(re.findall(r'moyenne ([\d,]+)\s?%',t),re.findall(r'écart-type ([\d,]+)',t))); [egal('démo 200 '+k,a,b) for k,a,b in zip(('alea m','alea s','conv m','conv s'),sum(G,()),(a40.mean()*100,a40.std(ddof=1)*100,c40.mean()*100,c40.std(ddof=1)*100))]; vrai('4 valeurs',len(G)==2,t[-300:])
    run(pg,5200); t=T(pg)[0]; G=list(zip(re.findall(r'moyenne ([\d,]+)\s?%',t),re.findall(r'écart-type ([\d,]+)',t))); [egal('démo n=100 '+k,a,b) for k,a,b in zip(('alea m','alea s','conv m','conv s'),sum(G,()),(a100.mean()*100,a100.std(ddof=1)*100,c100.mean()*100,c100.std(ddof=1)*100))]; vrai('n affichés',t.count('n = 100')==2,t[-200:]); egal('titre biais',g1(r'devant la salle : ([\d,]+)\s% en moyenne',t),c100.mean()*100)
    run(pg,3400); t=T(pg)[0]; G=list(zip(re.findall(r'moyenne ([\d,]+)\s?%',t),re.findall(r'écart-type ([\d,]+)',t))); vrai('fin : n = 40 au hasard, 100 devant la salle','n = 40' in t and 'n = 100' in t and '40 au hasard valent mieux' in t,t[-260:]); [egal('démo fin '+k,a,b) for k,a,b in zip(('alea m','alea s','conv m','conv s'),sum(G,()),(a40.mean()*100,a40.std(ddof=1)*100,c100.mean()*100,c100.std(ddof=1)*100))]
    pv,pc=sum(pop)/400,np.mean([pop[q] for q in range(400) if q%25<8]); eq=lambda b,n:math.sqrt(np.mean((np.where(np.array(b)<.4825,.4825-np.array(b),np.array(b)-.4825))**2)); print('biais : erreur quadratique moyenne, 40 au hasard',round(eq(a40,40)*100,1),'points ; 100 devant la salle',round(eq(c100,100)*100,1),'points ; théorie',round(100*math.sqrt(pv*(1-pv)/40*360/399),1),round(100*math.sqrt((pc-pv)**2+pc*(1-pc)/100*28/127),1))
    col=np.array(pop).reshape(16,25); pg.evaluate(SETR,[1,40])
    for m,moy,sd in (('alea',pv,math.sqrt(pv*(1-pv)/40*360/399)),('conv',pc,math.sqrt(pc*(1-pc)/40*88/127)),('syst',pv,col.mean(0).std()),('grap',pv,col.mean(1).std()/2*math.sqrt(12/15))):
        pg.evaluate(SETS,[0,m]); pg.evaluate(BTN,'Effacer')
        for _ in range(5): pg.evaluate(BTN,'200'); run(pg,2300)
        ro=T(pg)[1]; a=float(net(ro['Moyenne des sondages']))/100; b=float(net(ro['Écart-type des sondages']))/100; vrai('vrai hasard '+m,abs(a-moy)<4.5*sd/math.sqrt(1000)+.0006 and abs(b/sd-1)<.13,a,moy,b,sd); print('  ',m,'1 000 sondages : moyenne',a,'théorie',round(moy,4),'; écart-type',b,'théorie',round(sd,4))
    cx.close()
    # ---- 4. Student apparié
    cx,pg=open_page(br,IDS[3],538); pg.evaluate(SETR,[1,5])
    def app(d,ro_,n):
        r=rng(14*9973+n); Z=np.array([randn(r) for _ in range(3*n)]).reshape(n,3); b=140+15*math.sqrt(ro_)*Z[:,0]; return b+15*math.sqrt(1-ro_)*Z[:,1],b-d+15*math.sqrt(1-ro_)*Z[:,2]
    for d,ro_,n in ((5,.8,12),(5,.1,12),(8,.5,20),(0,.8,12),(12,.95,40),(2.5,.3,6),(6,0,33),(10,.65,17)):
        pg.evaluate(SETR,[3,n]); pg.evaluate(SETR,[1,d]); pg.evaluate(SETR,[2,ro_]); pg.evaluate(SEG,[0,1]); run(pg,2200); x,y=app(d,ro_,n); t,ro,nt,L=T(pg); k=f'apparié d={d} ρ={ro_} n={n}'; A=stats.ttest_rel(y,x); W=stats.ttest_ind(y,x,equal_var=False)
        egal(k+' d̄',ro['Écart moyen d̄ (après − avant)'],(y-x).mean()); egal(k+' s_d',ro['Écart-type des différences'],(y-x).std(ddof=1)); egal(k+' p apparié',ro['p, test apparié'],A.pvalue); egal(k+' p Welch',ro['p, deux groupes indépendants'],W.pvalue)
        P=re.findall(r'p ([≈<>=] ?[\d,]+)',t); vrai(k+' p canevas',len(P)>=4,P); [egal(k+' p canevas',a.replace('≈','').replace('=',''),b) for a,b in zip(sorted(set(P[:2]),key=P.index)+P[-2:],([A.pvalue,W.pvalue] if P[0]!=P[1] else [A.pvalue])+[W.pvalue,A.pvalue])]
        g=re.search(r'avant : ([\d,]+) ± ([\d,]+) ¦ après : ([\d,]+) ± ([\d,]+)',t); [egal(k+' groupe',a,b) for a,b in zip(g.groups(),(x.mean(),x.std(ddof=1),y.mean(),y.std(ddof=1)))]
    # barres d'IC : longueurs lues au pixel sur les losanges et les embouts, comparées à scipy
    cx.close(); cx,pg=open_page(br,IDS[3],538); pg.evaluate("""()=>{window.__B=[];const P=CanvasRenderingContext2D.prototype,m=P.moveTo,l=P.lineTo;let q;P.moveTo=function(x,y){q=[x,y];return m.apply(this,arguments)};P.lineTo=function(x,y){if(this.canvas.isConnected&&Math.abs(this.lineWidth-5.5)<1e-6&&y===q[1])__B.push([q[0],x,y]);return l.apply(this,arguments)}}"""); run(pg,17700); pg.evaluate('__B=[]'); run(pg,50); B=pg.evaluate('__B'); W=pg.evaluate("Math.min(600,document.querySelector('.simhost canvas').offsetWidth)"); val=lambda X:-25+(X-30)/(W-60)*40; x,y=app(5,.8,12); a=stats.ttest_ind(y,x,equal_var=False).confidence_interval(.95); b=stats.ttest_rel(y,x).confidence_interval(.95); vrai('IC deux groupes',abs(val(B[0][0])-a.low)<.02 and abs(val(B[0][1])-a.high)<.02,[val(v) for v in B[0][:2]],a); vrai('IC apparié',abs(val(B[1][0])-b.low)<.02 and abs(val(B[1][1])-b.high)<.02,[val(v) for v in B[1][:2]],b); print('IC deux groupes',a,'apparié',b)
    es=(y-x).std(ddof=1)/12**.5; ei=math.sqrt(x.var(ddof=1)/12+y.var(ddof=1)/12); run(pg,4000); t=T(pg)[0]; vrai('formules',all(z in t for z in (f'{ei:.3f}'.replace('.',','),f'{es:.3f}'.replace('.',','),f'{abs((y-x).mean()):.2f}'.replace('.',','),f'{abs((y-x).mean()/ei):.2f}'.replace('.',','),f'{abs((y-x).mean()/es):.2f}'.replace('.',','))),t); print('t :',(y-x).mean()/ei,(y-x).mean()/es,'ES',ei,es,'rapport',ei/es,'baisses',(y<x).sum()); run(pg,7000); x,y=app(5,.1,12); t=T(pg)[0]; egal('démo ρ=0,1',g1(r'p ≈ ([\d,]+)',t),stats.ttest_rel(y,x).pvalue); egal('rapport des ES',g1(r'([\d,]+) fois plus petite',t),math.sqrt(x.var(ddof=1)/12+y.var(ddof=1)/12)/((y-x).std(ddof=1)/12**.5)); cx.close()
    # ---- 5. Fisher
    cx,pg=open_page(br,IDS[4],538); pg.evaluate(SETR,[0,8])
    for tb in ((8,2,3,7),(6,1,2,5),(3,12,9,6),(1,0,0,1),(25,0,0,25),(12,13,20,5),(0,5,4,1),(2,20,7,15),(15,10,8,17),(25,25,25,25),(9,1,5,5)):
        for i,v in enumerate(tb): pg.evaluate(SETR,[i,v])
        run(pg,1200); t,ro,nt,L=T(pg); M=[[tb[0],tb[1]],[tb[2],tb[3]]]; f=stats.fisher_exact(M)[1]; c=stats.chi2_contingency(M,correction=False); y=stats.chi2_contingency(M,correction=True); k=f'fisher {tb}'
        egal(k+' p',ro['Fisher exact (bilatéral)'],f); egal(k+' χ²',ro['χ² sans correction'],c[1]); egal(k+' Yates',ro['χ² avec Yates'],y[1]); egal(k+' min',ro['Effectif théorique minimal'],c[3].min())
        egal(k+' p canevas',g1(r'Fisher : p ¦? ?([≈<>=] ?[\d,]+)',t).replace('≈','').replace('=',''),f)
    # probabilités des barres, une par une
    for i,v in enumerate((8,2,3,7)): pg.evaluate(SETR,[i,v])
    run(pg,600); W=pg.evaluate("Math.min(600,document.querySelector('.simhost canvas').offsetWidth)"); lb=(W-48)/10
    for kk in range(1,11):
        pg.evaluate("""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(); for(const t of ['pointerdown','pointerup']) c.dispatchEvent(new PointerEvent(t,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[24+(kk-.5)*lb,520]); run(pg,200); t=T(pg)[0]; g=re.search(r'P\((\d+)\) ([≈<=] ?[\d,]+)',t); vrai(f'barre {kk}',g and int(g.group(1))==kk,t[-200:]); egal(f'P({kk})',g.group(2).replace('≈',''),stats.hypergeom.pmf(kk,20,11,10))
    pg.evaluate(BTN,'Essai observé')
    for _ in range(6): pg.evaluate(BTN,'1 000'); run(pg,2600)
    nt=T(pg)[2]; g=re.search(r'([\d\u202f]+) mélanges sur ([\d\u202f]+)',nt); a,b=int(net(g.group(1))),int(net(g.group(2))); pf=stats.fisher_exact([[8,2],[3,7]])[1]; vrai('vrais mélanges',b==6000 and abs(a/b-pf)<4.5*math.sqrt(pf*(1-pf)/b),a,b,pf); print('6 000 mélanges au hasard :',a,'tableaux rares, soit',a/b,'; exact',pf); cx.close()
    cx,pg=open_page(br,IDS[4],538); run(pg,15000); t,ro,nt,L=T(pg); r=rng(417); K=[]
    for _ in range(1000):
        a=list(range(20))
        for i in range(10): z=i+int(r()*(20-i)); a[i],a[z]=a[z],a[i]
        K.append(sum(q<11 for q in a[:10]))
    egal('attendus',g1(r'pour ([\d,]+) attendus',nt),1000*stats.fisher_exact([[8,2],[3,7]])[1]); egal('p démo',g1(r'p ≈ ([\d,]+)',t),stats.fisher_exact([[8,2],[3,7]])[1]); run(pg,8000); t=T(pg)[0]; v=re.findall(r'≈ ([\d,]+)',t[t.index('p de Fisher'):]); [egal('ligne des p',a,b) for a,b in zip(v,(stats.fisher_exact([[8,2],[3,7]])[1],stats.chi2_contingency([[8,2],[3,7]],correction=False)[1],stats.chi2_contingency([[8,2],[3,7]])[1]))]; vrai('trois p',len(v)==3,v)
    vrai('démo 1 000',f'({sum(q<=3 or q>=8 for q in K)} pour ' in nt,nt); cx.close()
    # ---- 6. corrélation et causalité
    cx,pg=open_page(br,IDS[5],538); pg.evaluate(SETR,[1,.7])
    def cau(a,b,d,n,al):
        u=mat([5142],7*n)[0].reshape(n,7); z=np.floor(u[:,0]*3)-1; Z=z*1.5**.5; g=lambda i:np.sqrt(-2*np.log(1-u[:,i]))*np.cos(2*np.pi*u[:,i+1]); x=g(5) if al else a*Z+math.sqrt(1-a*a)*g(1); y=50+10*(b*Z+d*x+.7*g(3)); return z,4+x,y
    for a,b,d,n in ((.7,.7,0,200),(.7,.7,.3,200),(.4,.9,.15,120),(.95,.95,.6,400),(0,.5,.25,50),(.25,0,0,300)):
        for i,v in ((1,a),(2,b),(3,d),(4,n)): pg.evaluate(SETR,[i,v])
        for vue in (0,1,2):
            pg.evaluate(SEG,[0,vue]); run(pg,4500); t,ro,nt,L=T(pg); z,x,y=cau(a,b,d,n,vue==2); k=f'cause a={a} b={b} d={d} n={n} vue={vue}'; M=np.c_[np.ones(n),z]; rs=lambda v:v-M@np.linalg.lstsq(M,v,rcond=None)[0]; ex,ey=rs(x),rs(y); reg2=np.linalg.lstsq(np.c_[np.ones(n),x,z],y,rcond=None)[0]
            egal(k+' r',ro['r (X, Y)'],stats.pearsonr(x,y)[0]); egal(k+' r partiel',ro['r ajusté sur Z'],stats.pearsonr(ex,ey)[0]); egal(k+' pente',ro['Pente (points par tasse)'],stats.linregress(x,y).slope); egal(k+' pente ajustée',ro['Pente ajustée sur Z'],reg2[1])
            if vue==1: R=[q.replace('−','-') for q in re.findall(r'r ≈ ([−\d,]+)',t)][-3:]; [egal(k+f' r groupe {j}',R[j],stats.pearsonr(x[z==j-1],y[z==j-1])[0]) for j in range(3)]
    cx.close(); br.close()
print('valeurs comparées :',N[0],'; écarts :',len(KO)); [print('  KO',k) for k in KO[:40]]
