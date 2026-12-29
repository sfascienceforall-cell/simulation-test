"""Chaque objet annoncé comme cliquable ou glissable, un par un : clics.py [largeurs]"""
import sys, re, math; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; sys.argv=_a
ok=0; KO=[]
def v(lab,c,info=''):
    global ok
    if c: ok+=1
    else: KO.append((lab,info))
def R(pg): s=pg.evaluate(STATE); return dict(x.split(' = ',1) for x in s['ro']),' '.join(t['t'] for t in s['texts']),s
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.type==='checkbox'?i.checked:i.tagName==='SELECT'?i.value:+i.value; return [...c.querySelectorAll('.seg button')].findIndex(b=>b.classList.contains('on'))})"
BT="()=>[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)"
WS=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else [360,538,1280]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in WS:
        errs=[]
        def page(i):
            cx,pg=open_page(br,i,w,errs=errs); c=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); return cx,pg,pg.evaluate(LIST),min(600,max(335,c))
        def clic(pg,x,y,a=None,b=None): cur=pg.evaluate(CL,[x,y,a,b]); run(pg,60,30); return cur
        # 1. gamétogenèse : graphique glissé dans les trois filières, embryon tourné, lecture et pause, démo relancée
        cx,pg,L,W=page(IDS[0])
        for m in (0,1,2):
            agir(pg,f'0={m};1=10;@200',L)
            for f in (.25,.5,.8): cur=clic(pg,W*.4,520,58+f*(W-90),520); a=pg.evaluate(VAL)[1]; run(pg,2000,50); b=pg.evaluate(VAL)[1]; v(f'{w} graphique filière {m} à {f}',cur=='ew-resize' and a==b and a>4,(cur,a,b))
        agir(pg,'0=2;1=30;@200',L); cur=clic(pg,W/2,250,W/2+80,280); v(f'{w} embryon tourné',cur=='grab',cur); a=pg.evaluate(VAL)[1]; agir(pg,'b:Lecture;@2000',L); b=pg.evaluate(VAL)[1]; v(f'{w} lecture',b>a+5,(a,b)); agir(pg,'b:Pause;@1500',L); c=pg.evaluate(VAL)[1]; v(f'{w} pause',abs(c-b)<=2,(b,c))
        agir(pg,'1=100;@200;b:Lecture;@1000',L); v(f'{w} lecture depuis la fin',pg.evaluate(VAL)[1]<20,pg.evaluate(VAL)[1]); agir(pg,'0=1;2=1;1=84;@200',L); v(f'{w} 1er globule divisé','3 globules' in R(pg)[1]); agir(pg,'b:Relancer;@3000',L); x=pg.evaluate(VAL); v(f'{w} démo relancée',x[0]==0 and 'Méiose I' in R(pg)[1] and x[2] is False,x)
        agir(pg,'@1000;b:Pause;@1500',L); v(f'{w} pause pendant la démo','Lecture' in ' '.join(pg.evaluate(BT))); cx.close()
        # 2. caryotype : les quatre gamètes, les deux paires du caryotype, boutons
        cx,pg,L,W=page(IDS[1]); g2=(W-20)/8; rf=min(38,g2-5.5); sl=(W-48)/12; ZR=lambda n:24+sl*(n+.5)
        for (a,b,d,x,s) in ((0,0,0,0,0),(1,0,1,0,1),(1,1,1,1,0),(1,1,0,0,0)):
            agir(pg,f'0={a};1={b};2={d};3={x};4={s};b:Rejouer;@14000',L)
            for i in range(4): cur=clic(pg,W/2+(2*i-3)*g2,90+12+rf); run(pg,3600,50); r=R(pg)[0]; v(f'{w} gamète {i} de {(a,b,d,x,s)}',cur=='pointer' and '…' not in r['Caryotype du zygote'],(cur,r))
        Yp=398+212-60; cur=clic(pg,ZR(8),Yp); v(f'{w} paire 21 du caryotype',cur=='pointer' and pg.evaluate(VAL)[0]==0,(cur,pg.evaluate(VAL))); cur=clic(pg,ZR(10)+sl*.4,Yp); v(f'{w} paire X/Y du caryotype',cur=='pointer' and pg.evaluate(VAL)[0]==1,cur); agir(pg,'@9000;b:Rejouer;@700',L); v(f'{w} méiose rejouée','métaphase I' in R(pg)[1]); agir(pg,'b:Relancer;@1000',L); v(f'{w} démo relancée',pg.evaluate(VAL)[0]==0 and 'Un chromosome en trop' in R(pg)[1]); cx.close()
        # 3. liaison : B et C glissés, tirage, méiose choisie, défi réussi à la souris
        cx,pg,L,W=page(IDS[2]); mob=W<420; cxx=150 if mob else W*.46; lx=78 if mob else cxx-118; yA=148; agir(pg,'b:Nouveau;@3000',L); Y=lambda c:yA+4*c
        for x0,nm in ((lx,'règle'),(cxx,'chromosome')):
            agir(pg,'0=12;1=18;@100',L); cur=clic(pg,x0,Y(12),x0,Y(20)); a=pg.evaluate(VAL); v(f'{w} B glissé ({nm})',cur=='ns-resize' and a[0]==20 and a[1]==10,(cur,a[:2])); cur=clic(pg,x0,Y(30),x0,Y(40)); a=pg.evaluate(VAL); v(f'{w} C glissé ({nm})',cur=='ns-resize' and a[0]==20 and a[1]==20,(cur,a[:2])); cur=clic(pg,x0,Y(20),x0,Y(200)); a=pg.evaluate(VAL); v(f'{w} B borné ({nm})',a[0]==25 and a[1]==15,a[:2])
        a=R(pg)[0]['A–B mesurée']; agir(pg,'b:Nouveau;@300',L); v(f'{w} tirage en cours','Tirage en cours' in R(pg)[1]); agir(pg,'@2500',L); v(f'{w} tirage fini','Mesuré' in R(pg)[1])
        for n in range(3):
            agir(pg,'b:Défi;@200',L); v(f'{w} défi posé','Où sont B et C' in R(pg)[1]); d=pg.evaluate(VAL); lo=[1,1,0]; hi=[25,25,10]; cur3=[13,13,5]
            # l'élève ne suit que les indices affichés
            for _ in range(8):
                agir(pg,f'0={cur3[0]};1={cur3[1]};2={cur3[2]/10};@60',L); T=R(pg)[1]
                if 'Réussi' in T: break
                h=[z for z in re.findall(r'juste|trop court|trop long|trop faible|trop forte',T)]
                for k in range(3):
                    if h[k] in('trop court','trop faible'): lo[k]=cur3[k]+1
                    elif h[k] in('trop long','trop forte'): hi[k]=cur3[k]-1
                    if h[k]!='juste': cur3[k]=(lo[k]+hi[k])//2
            T=R(pg)[1]; v(f'{w} défi réalisable avec les indices',f'Réussi : {cur3[0]} cM et {cur3[1]} cM' in T,(cur3,T[:120])); agir(pg,'b:Quitter;@2500',L)
        agir(pg,'b:Relancer;@1000',L); a=pg.evaluate(VAL); v(f'{w} démo relancée',a[:4]==[12,18,.6,2000] and '3 gènes liés' in R(pg)[1],a); cx.close()
        # 4. risque : quatre cases, naissance au clic, défis
        cx,pg,L,W=page(IDS[3]); mob=W<420; w0=W-20; hx=78 if mob else 104; ch=(342-74-10)/2; cw=min(150,(w0-hx-10)/2); gx=10+hx+(w0-hx-10-2*cw)/2
        for s in ('r1','x3','d2'):
            agir(pg,f'0={s};@8000',L)
            for i in range(2):
                for j in range(2): cur=clic(pg,gx+(j+.5)*cw,90+74+(i+.5)*ch-6); run(pg,1700,50); T=R(pg)[1]; v(f'{w} case {i}{j} de {s}',cur=='pointer' and 'chance sur 4' in T,(cur,T[:80]))
            cur=clic(pg,W/2,500); v(f'{w} naissance au clic {s}',cur=='pointer' and '1 naissance' in R(pg)[1],cur); agir(pg,'b:100;@200',L); v(f'{w} 100 naissances','101 naissances' in R(pg)[1]); agir(pg,'b:Nouvelle;@200',L); v(f'{w} nouvelle famille',('enfants possibles' if s=='x3' else 'la famille') in R(pg)[1] and 'naissance' not in R(pg)[1].replace('clique : une naissance',''))
        rep=[('0=r1',1),('0=x1',2),('0=x2',3),('1=25',4)]
        for a,n in rep: agir(pg,'b:Défi;@7500',L); v(f'{w} défi {n} posé',f'Défi {n} :' in R(pg)[1],R(pg)[1][:60]); agir(pg,a+';@7500',L); v(f'{w} défi {n} réussi',f'Réussi : défi {n} sur 4' in R(pg)[1],R(pg)[1][:60])
        agir(pg,'b:Quitter;@300',L); v(f'{w} défis quittés','Défi' not in R(pg)[1]); agir(pg,'b:Relancer;@1000',L); v(f'{w} démo relancée',pg.evaluate(VAL)[0]=='r1' and 'quel risque' in R(pg)[1]); cx.close()
        print(w,'gestes justes',ok,'écarts',len(KO),'erreurs',errs[:3],flush=True)
    br.close()
for k in KO: print('  ÉCART',str(k)[:300])
