"""chaque objet cliquable ou glissable, un par un, à 360 et 538 px ; bouton par bouton ; puis « Relancer la démo » depuis un réglage non par défaut"""
from lib import *
import sys
VAL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''})"""
BTN="t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()"
TXT="()=>{const V=window.__V;return (V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3).map(t=>t.t).join('')}"
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
class G:
    def __init__(s,pg): s.pg=pg; w=pg.evaluate(STATE)['w']; s.z=w/max(335,w); s.W=max(335,w); s.mob=s.W<420
    def tap(s,x,y): ev(s.pg,'down',x*s.z,y*s.z); ev(s.pg,'up',x*s.z,y*s.z)
    def drag(s,P):
        ev(s.pg,'down',P[0][0]*s.z,P[0][1]*s.z)
        for q in P[1:]: ev(s.pg,'move',q[0]*s.z,q[1]*s.z); run(s.pg,60)
        ev(s.pg,'up',P[-1][0]*s.z,P[-1][1]*s.z)
R=[]
def ok(c,m): R.append(bool(c)); print('  ','ok ' if c else 'RATÉ',m,flush=True)
def pos(pg,t):
    """centre du texte t dans le canevas, en px logiques"""
    for z in pg.evaluate(STATE)['texts']:
        if z['t']==t and z['a']>.3: w=pg.evaluate(STATE)['w']; q=w/max(335,w); return (z['x0']+z['x1'])/2/q,(z['y0']+z['y1'])/2/q
def commun(pg,g,rep):
    """pause, lecture, avancement, relancer"""
    pg.evaluate(BTN,'Relancer'); run(pg,2500); pg.evaluate(BTN,'Pause'); run(pg,200); a=pg.evaluate(VAL); run(pg,1500); ok(a==pg.evaluate(VAL),'pause'); pg.evaluate(BTN,'Lecture'); run(pg,2500); ok(a!=pg.evaluate(VAL),'lecture')
    n=[i for i,t in enumerate(pg.evaluate("()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>c.innerText)")) if 'Avancement' in t][0]
    vus=set()
    for v in (5,30,55,80,100): pg.evaluate(SET,[n,v]); run(pg,200); vus.add(pg.evaluate(TXT)[:60])
    ok(len(vus)>=4,f'curseur d’avancement : {len(vus)} images différentes'); pg.evaluate(BTN,'Lecture'); run(pg,600); ok(float(pg.evaluate(VAL)[n])<20,'lecture après la fin : repart du début')
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538):
        print('=====',w); errs=[]
        cx,pg=open_page(br,'cinetique',w,errs=errs); g=G(pg); run(pg,3000)
        for i,(n,r) in enumerate((('ln[A]','droite'),('1/[A]','courbe'),('[A]','courbe'))): g.tap(*pos(pg,n)); run(pg,1500); T=pg.evaluate(TXT); ok((n+' est une droite' in T) if r=='droite' else (n+' : une courbe' in T),f'toucher {n} : {T[:40]}')
        T0=pg.evaluate(TXT); g.drag([(80,500),(120,500),(150,500)]); run(pg,200); ok('t = ' in pg.evaluate(TXT) and pg.evaluate(TXT)!=T0,'glisser sur le graphe : '+pg.evaluate(TXT)[14:60])
        for o in (0,2,1): pg.evaluate(SET,[0,o]); run(pg,600); ok(pg.evaluate(VAL)[0]==f'Ordre {o}','choisir l’ordre '+str(o)); run(pg,9500 if w==538 else 9500); ok(f'ordre {o}' in pg.evaluate(TXT).lower() or 'k = ' in pg.evaluate(TXT),'la règle trouve l’ordre '+str(o))
        pg.evaluate(SET,[1,.3]); run(pg,300); ok('0,30' in pg.evaluate("()=>document.querySelectorAll('.simhost output')[0].innerText"),'k = 0,30'); g.tap(*pos(pg,'1/[A]')); run(pg,300); commun(pg,g,''); pg.evaluate(BTN,'Relancer'); run(pg,10500); ok('ordre 1' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'thermochimie',w,errs=errs); g=G(pg); run(pg,1200); x1=76 if g.mob else 132; x2=165 if g.mob else 278
        g.drag([(x1,190),(x1,300),(x1,560)]); run(pg,200); ok('Chemin direct' in pg.evaluate(TXT) or 'Direct :' in pg.evaluate(TXT),'glisser la cabine 1 : '+pg.evaluate(TXT)[:30])
        g.drag([(x2,190),(x2,250),(x2,330)]); run(pg,200); T=pg.evaluate(TXT); ok('étape' in T,'glisser la cabine 2 : '+T[:60]); pg.evaluate(BTN,'Relancer'); run(pg,600); g.drag([(x2,190),(x2,400),(x2,590)]); run(pg,200); ok('Même somme' in pg.evaluate(TXT),'cabine 2 jusqu’en bas')
        for r in ('co','ch','so','me','ca','nh','ho','oz','gl'): pg.evaluate(SET,[0,r]); run(pg,1000); ok(pg.evaluate(VAL)[0]==r,'réaction '+r)
        pg.evaluate(SET,[0,'ca']); run(pg,2000); g.drag([(120,480),(200,480),(g.W-40,480)]); run(pg,300); v=float(pg.evaluate(VAL)[1]); ok(v>1300,f'glisser sur le graphe : {v} K'); run(pg,1800); g.drag([(200,480),(100,480)]); run(pg,1800); ok('+' in pg.evaluate(TXT)[:16],'retour sous 1 110 K : '+pg.evaluate(TXT)[:24])
        pg.evaluate(SET,[0,'me']); run(pg,500); pg.evaluate(SET,[1,1200]); run(pg,300); ok(pg.evaluate(VAL)[0]=='ca' and pg.evaluate(VAL)[1]=='1200' and 'ΔG' in pg.evaluate(TXT)[:6],'curseur T depuis Hess : passe à ΔG°'); commun(pg,g,''); pg.evaluate(BTN,'Relancer'); run(pg,12500); ok('Même somme' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'proprietes-colligatives',w,errs=errs); g=G(pg); run(pg,1500); a=lambda o:26+o/.7*(g.W-54)
        for o,m in ((.1,'ypotonique'),(.3,'sotonique'),(.6,'ypertonique')): g.drag([(a(.3),568),(a((.3+o)/2),568),(a(o),568)]); run(pg,900); ok(m in pg.evaluate(TXT)[:20] and abs(float(pg.evaluate(VAL)[1])*2-o)<.03,f'glisser le repère à {o} : {pg.evaluate(TXT)[:26]}')
        for b,m in (('Eau pure','éclate'),('NaCl 0,9','garde'),('Urée','éclate')): pg.evaluate(BTN,b); run(pg,1000); run(pg,5200); ok(m in pg.evaluate(TXT)[:60],f'bouton {b}')
        for s in ('glucose','CaCl2','KBr','uree','NaCl'): pg.evaluate(SET,[0,s]); run(pg,500); ok(pg.evaluate(VAL)[0]==s,'soluté '+s)
        commun(pg,g,''); pg.evaluate(BTN,'Relancer'); run(pg,9500); ok('éclate' in pg.evaluate(TXT)[:30],'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'diagramme-phases',w,errs=errs); g=G(pg); run(pg,1000); L=61 if g.mob else 62; Rr=g.W-22
        for x,y,m in ((L+20,430,'Solide'),(L+(Rr-L)*.42,410,'Liquide'),(L+(Rr-L)*.8,520,'Gaz'),(L+(Rr-L)*.95,370,'Fluide')): g.drag([(L+30,430),(x,y)]); run(pg,900); ok(m in pg.evaluate(TXT)[:16],f'glisser le point : {pg.evaluate(TXT)[:22]}')
        for r in ('e1','e2','e3','c1','c2','c3','c4','c5'): pg.evaluate(SET,[0,r]); run(pg,900); ok(pg.evaluate(VAL)[0]==r,'parcours '+r)
        pg.evaluate(SET,[0,'c1']); run(pg,400); v=pg.evaluate(VAL); cw=158 if g.mob else min(320,g.W*.47); cxp=24+cw/2; g.drag([(cxp+30,205),(cxp+30,225),(cxp+30,270)]); run(pg,200); ok(float(pg.evaluate(VAL)[2])>float(v[2])+.3,f'pousser le piston : log P {v[2]} → {pg.evaluate(VAL)[2]}')
        for b,k,d in (('Chauffer',1,1),('Refroidir',1,-1),('Comprimer',2,1),('Détendre',2,-1)):
            pg.evaluate(SET,[0,'c2']); run(pg,300); pg.evaluate(BTN,'Pause'); a0=float(pg.evaluate(VAL)[k]); pg.evaluate(BTN,b); run(pg,1600); ok((float(pg.evaluate(VAL)[k])-a0)*d>0,f'{b} : {a0} → {pg.evaluate(VAL)[k]}')
        pg.evaluate(SET,[1,-100]); run(pg,200); pg.evaluate(SET,[2,0]); run(pg,900); ok('Solide' in pg.evaluate(TXT)[:8],'curseurs T et P'); commun(pg,g,''); pg.evaluate(BTN,'Relancer'); run(pg,12000); ok('sublime' in pg.evaluate(TXT)[:30],'relancer la démo'); print('   erreurs',errs); cx.close()
    br.close()
print(sum(R),'sur',len(R))
