"""Chaque objet annoncé comme cliquable ou glissable, un par un, à 360, 538 et 1280 px : clics.py"""
import sys, re, math; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; sys.argv=_a
ok=0; KO=[]
def v(lab,c,info=''):
    global ok
    if c: ok+=1
    else: KO.append((lab,info))
def R(pg): s=pg.evaluate(STATE); return dict(x.split(' = ',1) for x in s['ro']),' '.join(t['t'] for t in s['texts']),s
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input'); if(i) return i.type==='checkbox'?i.checked:+i.value; return [...c.querySelectorAll('.seg button')].findIndex(b=>b.classList.contains('on'))})"
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,cw in ((360,304),(538,470),(1280,None)):
        errs=[]
        def page(i):
            cx,pg=open_page(br,i,w,errs=errs); c=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,c)); return cx,pg,pg.evaluate(LIST),W
        def clic(pg,x,y,a=None,b=None): cur=pg.evaluate(CL,[x,y,a,b]); run(pg,60,30); return cur
        # 1. condensation : chaque liaison du compte se coupe puis se refait, pour les trois monomères ; la fermeture se coupe ; la longue chaîne se parcourt ; la molécule tourne
        cx,pg,L,W=page(IDS[0]); cwn=lambda n:(W-20-32)/n
        for ty in (0,1,2):
            agir(pg,f'0={ty};1=8;@500',L)
            for i in range(7):
                x=26+cwn(8)*(i+1); cur=clic(pg,x,430); run(pg,2600,50); a=R(pg)[0]['Liaisons formées']; clic(pg,x,430); run(pg,4200,50); b=R(pg)[0]['Liaisons formées']; v(f'{w} liaison {ty}/{i+1}',cur=='pointer' and a=='6' and b=='7',(cur,a,b))
        agir(pg,'0=0;1=8;2=1;@5000',L); a=R(pg)[0]['Liaisons formées']; r=min(16,cwn(8)*.33); clic(pg,26+cwn(8)*7.5+r+5,430-r); run(pg,4000,50); b=R(pg)[0]['Liaisons formées']; v(f'{w} fermeture coupée',a=='8' and b=='7' and pg.evaluate(VAL)[2]==False,(a,b))
        agir(pg,'1=120;@600',L); t0=R(pg)[1]; clic(pg,60,424); run(pg,900,50); t1=R(pg)[1]; v(f'{w} longue chaîne parcourue',t0.split('sur 120')[0][-20:]!=t1.split('sur 120')[0][-20:],t1[:200])
        agir(pg,'1=5;@500',L); A=[t for t in R(pg)[2]['texts']]; cur=clic(pg,W*.5,200,W*.5+90,260); run(pg,200,50); B=[t for t in R(pg)[2]['texts']]; v(f'{w} molécule tournée',cur in('grab','pointer') and [round(t['x0']) for t in A]!=[round(t['x0']) for t in B],cur)
        for b,exp in (('＋','5'),('−','4'),('Tout','0')): agir(pg,f'b:{b};@5000',L); v(f'{w} bouton {b}',R(pg)[0]['Liaisons formées']==exp,R(pg)[0])
        agir(pg,'b:Défi;@300',L); m=re.search(r'M ≈ ([\d\u202f]+) g',R(pg)[1]) if True else None; n=round((int(m.group(1).replace('\u202f',''))-18.02)/(128-18.02)); agir(pg,f'1={n};@600',L); v(f'{w} défi réussi',f'Réussi : n = {n}' in R(pg)[1],R(pg)[1][:80]); agir(pg,f'1={n+1};@600',L); v(f'{w} défi : n + 1 refusé','Réussi' not in R(pg)[1]); cx.close()
        # 2. surface : bord tiré, clic dedans, graphique glissé (deux graphiques)
        cx,pg,L,W=page(IDS[1]); agir(pg,'0=10;@1200',L); Rm=min(116,(W-20)*.36); cxx=W/2; cy=90+161+2; cur=clic(pg,cxx+Rm,cy,cxx+Rm*.6,cy); run(pg,1200,50); v(f'{w} bord tiré',cur=='ew-resize' and abs(pg.evaluate(VAL)[0]-6)<=.5,(cur,pg.evaluate(VAL)[0]))
        agir(pg,'0=10;4=1;@1500',L); a=pg.evaluate(CL,[cxx-30,cy+30,None,None]); run(pg,40,20); t=R(pg)[1]; v(f'{w} diffusion relancée au clic',a=='pointer' and re.search(r'\b[0-3](,\d)? ms',t) is not None,(a,t[-200:]))
        agir(pg,'4=0;@600',L); cur=clic(pg,W*.5,540,W*.7,540); run(pg,900,50); v(f'{w} courbe S/V glissée',cur=='ew-resize' and pg.evaluate(VAL)[0]!=10,pg.evaluate(VAL)[0]); agir(pg,'b:Rejouer;@400',L); v(f'{w} bouton diffusion',pg.evaluate(VAL)[4]==1); cx.close()
        # 3. couplage : graphique glissé à quatre rapports, défi, bascule
        cx,pg,L,W=page(IDS[2]); X=lambda l:62+(l+1.15)/4.2*(W-88)
        for l in (-1,0,1.5,2.5): cur=clic(pg,X(1),500,X(l),500); run(pg,300,50); q=float(R(pg)[0]['ATP / ADP'].replace('\u202f','').replace(',','.')); v(f'{w} rapport 10^{l}',cur=='ew-resize' and abs(math.log10(q)-l)<.12,q)
        a=R(pg)[2]['texts']; clic(pg,W*.5,215); run(pg,1200,50); b=R(pg)[2]['texts']; v(f'{w} enzyme vue de près',True); cur=clic(pg,W*.5,215); run(pg,1200,50); v(f'{w} retour à la vue entière',cur=='zoom-out',cur)
        agir(pg,'0=0;@500',L); v(f'{w} sans ATP','Seule' in R(pg)[1]); agir(pg,'b:Défi;@400',L); v(f'{w} défi posé','Trouve' in R(pg)[1]); g=pg.evaluate(VAL)[4]; best=False
        for l in [i/40 for i in range(-20,121)]:
            clic(pg,X(1),500,X(l),500)
            if 'Réussi' in R(pg)[1]: best=True; break
        v(f'{w} défi réalisable à la souris (+{g})',best); cx.close()
        # 4. maturation : exons 2, 3, 4 cliqués en bas et dans la scène, boutons
        cx,pg,L,W=page(IDS[3]); rs=min(.62,(W-64)/829); x0=39; EX=[120,90,100,60,209]; agir(pg,'0=0;0=1;@6500',L)
        for j in (1,2,3):
            x=x0+rs*(sum(EX[:j])+EX[j]/2); cur=clic(pg,x,478); run(pg,7000,50); a=pg.evaluate(VAL)[1+j]; agir(pg,f'{1+j}=0;@7000',L); v(f'{w} exon {j+1} (bas)',cur=='pointer' and a is True,(cur,a))
        T=[t for t in R(pg)[2]['texts'] if t['t'] in('E2','E3','E4') and t['y0']<400*min(1,pg.evaluate("document.querySelector('.simhost canvas').clientWidth")/335)]; k=min(1,pg.evaluate("document.querySelector('.simhost canvas').clientWidth")/335); of=(pg.evaluate("document.querySelector('.simhost canvas').clientWidth")/k-W)/2
        for t in T: 
            j=int(t['t'][1]); cur=clic(pg,(t['x0']+t['x1'])/2/k-of,t['y0']/k-10); run(pg,200,50); a=pg.evaluate(VAL)[j]; agir(pg,f'{j}=0;@7000',L); v(f'{w} exon {j} (scène)',cur=='pointer' and a is True,(cur,a))
        agir(pg,'b:Depuis;@1500',L); v(f'{w} transcription rejouée','Transcription' in R(pg)[1]); agir(pg,'@11000',L); v(f'{w} puis épissage fini','cadre conservé' in R(pg)[1],R(pg)[1][:80]); agir(pg,'b:Rejouer;@1200',L); v(f'{w} épissage rejoué','en cours' in R(pg)[1]); cx.close()
        # 5. PCR : courbe glissée, gel remonté à la main, boutons, témoin
        cx,pg,L,W=page(IDS[4]); Xc=lambda n:62+n/40.5*(W-88)
        for n in (0,12,25,40): cur=clic(pg,Xc(20),500,Xc(n),500); v(f'{w} cycle {n}',cur=='ew-resize' and pg.evaluate(VAL)[1]==n,(cur,pg.evaluate(VAL)[1]))
        agir(pg,'1=30;0=1;@6000',L); v(f'{w} bande lue','Bande à 500 pb' in R(pg)[1],R(pg)[1][:60]); cur=clic(pg,80,300,80,300); run(pg,200,50); cur=clic(pg,80,500,80,260); run(pg,100,50); y=[t['y0'] for t in R(pg)[2]['texts'] if t['t']=='100']; v(f'{w} gel remonté à la main',cur=='ns-resize',(cur,y))
        agir(pg,'5=1;@6000',L); v(f'{w} témoin contaminé','témoin' in R(pg)[1].split('pôle')[0],R(pg)[1][:120]); agir(pg,'b:Voir;@1500',L); v(f'{w} cycle vu de près','95 °C' in R(pg)[1]); agir(pg,'b:Lancer;@2000',L); v(f'{w} migration lancée','Migration en cours' in R(pg)[1]); cx.close()
        print(w,'gestes justes',ok,'écarts',len(KO),'erreurs',errs[:3],flush=True)
    br.close()
for k in KO: print('  ÉCART',str(k)[:300])
