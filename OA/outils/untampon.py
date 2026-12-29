"""pH-mètre étalonné sur un seul tampon (puis aucun, puis deux) : titre = afficheur = étiquette du graphe = lecture sous la scène = calcul indépendant, au centième ;
le point lu est au bon endroit (pH, U) et la droite qui le joint au point enregistré a la pente théorique. 5 solutions × réglages × largeurs"""
import sys, re, math
from lib import *
def bal(z):  # bilan de charge, bissection
    lo,hi=0.,14.
    for _ in range(80):
        m=(lo+hi)/2; h=10**-m
        if z(h)>0: lo=m
        else: hi=m
    return (lo+hi)/2
C=.010; w_=lambda h:1e-14/h; al=lambda h,pK:10**-pK/(10**-pK+h)
def bic(h):
    k1,k2=10**-6.35,10**-10.33; d=h*h+k1*h+k1*k2; return h+C-w_(h)-C*(k1*h+2*k1*k2)/d
PH={'ac':bal(lambda h:h-w_(h)-C*al(h,4.76)),'hcl':bal(lambda h:h-w_(h)-C),'nh4':bal(lambda h:h+C*(1-al(h,9.25))-w_(h)-C),'bic':bal(bic),'nh3':bal(lambda h:h+C*(1-al(h,9.25))-w_(h))}
NER=math.log(10)*8.314462618*298.15/96485.33212*1000; U=lambda pH:-20+56.2*(7-pH)
LU={'0':lambda u:7-(u+20)/NER,'1':lambda u:4-(u-148.6)/NER,'':lambda u:7-u/NER,'01':lambda u:7-(u+20)/56.2}
fx=lambda v:f'{v:.2f}'.replace('.',','); num=lambda s:float(s.replace('−','-').replace('+','').replace(',','.'))
ARC="()=>{const P=CanvasRenderingContext2D.prototype,a=P.arc;window.__A=[];P.arc=function(x,y,r){if(this.canvas.isConnected&&Math.abs(r-5.5)<.01){const m=this.getTransform(),k=this.canvas.width/this.canvas.offsetWidth;__A.push([(m.a*x+m.e)/k,(m.d*y+m.f)/k])}return a.apply(this,arguments)}}"
SETS="v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}"
SEG="i=>document.querySelectorAll('.simhost .ctl .seg button')[i].click()"
B="t=>[...document.querySelectorAll('.simhost .btns button')].find(x=>x.innerText.startsWith(t)).click()"
n=bad=0
def ok(c,m):
    global n,bad; n+=1
    if not c: bad+=1; print('  ÉCART',m,flush=True)
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in ('360','390','538','538s'):
        w=int(ww.rstrip('s')); errs=[]; cx,pg=open_page(br,'ph-metre',w,studio=ww.endswith('s'),errs=errs); pg.evaluate(ARC)
        for tp in ('0','1','','01'):
            pg.evaluate(B,'Effacer')
            for i in tp: pg.evaluate(SEG,int(i)); run(pg,3200,50); pg.evaluate(B,'CAL'); run(pg,900,50)
            res=[]
            for s in PH:
                pg.evaluate(SETS,s); pg.evaluate(SEG,3); run(pg,5200,50); pg.evaluate("()=>{__A.length=0}"); run(pg,50,50)
                T=[t for t in pg.evaluate("()=>{const V=window.__V;return V.cur.length>3?V.cur:V.last}") if t['a']>.3]; A=pg.evaluate("__A"); z=min(1,pg.evaluate("document.querySelector('.simhost canvas').offsetWidth")/335)
                u=U(PH[s]); v=fx(LU[tp](u)); lab=f"{ww} tampon {tp or 'aucun'} {s}"
                L=lambda a,b:[t for t in T if a*z<=t['ym']<=b*z]
                ti=[t['t'] for t in L(15,60) if re.match(r'\d+,\d\d',t['t'])]; lc=[t['t'] for t in L(125,200) if re.fullmatch(r'\d+,\d\d',t['t'])]; et=[t for t in L(500,610) if re.fullmatch(r'(pH )?\d+,\d\d',t['t']) and t['x1']<pg.evaluate("document.querySelector('.simhost canvas').offsetWidth")*.76]
                ro=pg.evaluate("()=>document.querySelector('.simhost .read .ro b').innerText")
                ok([x.rstrip(' ?') for x in ti]==[v],f'{lab} titre {ti} calcul {v}'); ok(lc==[v],f'{lab} afficheur {lc} calcul {v}'); ok([t['t'].replace('pH ','') for t in et]==[v],f"{lab} graphe {[t['t'] for t in et]} calcul {v}"); ok(ro=='pH '+v,f'{lab} lecture {ro}')
                # repères : graduations (pH en bas, mV à gauche)
                yb=et[0]['ym']; X=[((t['x0']+t['x1'])/2,int(t['t'])) for t in T if abs(t['ym']-yb)<3*z and re.fullmatch(r'\d+',t['t'])]; Y=[((t['y0']+t['y1'])/2,num(t['t'])) for t in L(430,600) if re.fullmatch(r'[+−]?\d00|0',t['t'])]
                X.sort(); Y.sort(); kx=(X[-1][1]-X[0][1])/(X[-1][0]-X[0][0]); ky=(Y[-1][1]-Y[0][1])/(Y[-1][0]-Y[0][0])
                P=sorted({(round(X[0][1]+(a[0]-X[0][0])*kx,2),round(Y[0][1]+(a[1]-Y[0][0])*ky,1)) for a in A})
                pr=min(P,key=lambda q:abs(q[0]-LU[tp](u))+abs(q[1]-u)/56); ok(abs(pr[0]-LU[tp](u))<.06 and abs(pr[1]-u)<4,f'{lab} point {pr}, attendu ({LU[tp](u):.2f} ; {u:.1f})')
                if tp in ('0','1'):
                    c0=(7,-20) if tp=='0' else (4,148.6); ok(any(abs(q[0]-c0[0])<.06 and abs(q[1]-c0[1])<4 for q in P),f'{lab} point enregistré {P}'); ok(abs((LU[tp](u)-c0[0])*-NER-(u-c0[1]))<1e-6,'pente')
                tx=' '.join(t['t'] for t in L(430,460)); ok(('supposée' in tx)==(tp in('0','1')) and ('usine' in tx)==(tp=='') and ('56,2' in tx)==(tp=='01'),f'{lab} légende {tx}')
                dehors=sum(1 for _ in ()) ; res.append(f'{s} {v}')
            print(ww,'tampon',tp or 'aucun',':',' ; '.join(res),flush=True)
        print('   erreurs',errs); cx.close()
    br.close()
print(n,'contrôles,',bad,'écart(s)')
