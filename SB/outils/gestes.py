"""Chaque objet annoncé comme cliquable ou glissable, un par un (coordonnées logiques), à 360, 538 et 1280 px"""
import sys,re,math; _a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
import numpy as np
from alea import *
E0="""const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/c.offsetWidth; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{};"""
CL="([x,y,a,b])=>{"+E0+"E('pointermove',x,y); const cur=c.style.cursor; E('pointerdown',x,y); if(a!=null){for(let i=1;i<=6;i++)E('pointermove',x+(a-x)*i/6,y+(b-y)*i/6);} E('pointerup',a==null?x:a,b==null?y:b); return cur}"
CUR="([x,y])=>{"+E0+"E('pointermove',x,y); return c.style.cursor}"
VAL="i=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input');return e.type==='checkbox'?e.checked:+e.value}"
def T(pg): s=pg.evaluate(STATE); return ' ¦ '.join(t['t'] for t in sorted(s['texts'],key=lambda t:(round(t['ym']/6),t['x0']))),dict(x.split(' = ',1) for x in s['ro']),s
def num(s): return float(re.sub(r'[^\d,−-]','',s).replace('−','-').replace(',','.'))
def zone(pg,x0,x1,y0,y1,pas,cu):
    return [(x,y) for y in np.arange(y0,y1,pas) for x in np.arange(x0,x1,pas) if pg.evaluate(CUR,[float(x),float(y)])==cu]
SEL=sys.argv[1] if len(sys.argv)>1 else '123456'
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538,1280):
        lw="Math.min(600,Math.max(335,document.querySelector('.simhost canvas').offsetWidth))"
        # 1. chaque tube tiré à mi-hauteur, bouton d'échelle
        if '1' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[0],w,errs=errs); W=pg.evaluate(lw); mob=W<420; W=pg.evaluate(lw); from scipy.stats import norm; ok=0; r=rng(1859); xs=np.sort(8*np.exp(.7*np.array([gauss(r) for _ in range(24)]))); L2,R2,T2,B2=50,W-24,374,567
            for i in range(24):
                pg.evaluate(BTN,'Relancer'); pg.evaluate(SETR,[0,.7]); run(pg,900); X=L2+6+(norm.ppf((i+.5)/24)+2.3)/4.6*(R2-L2-12); m0=num(T(pg)[1]['Moyenne']); c=pg.evaluate(CL,[float(X),450,float(X),T2+(B2-T2)*.25]); run(pg,900); m1=num(T(pg)[1]['Moyenne']); att=(30-xs[i])/24; ok+=c=='ns-resize' and abs(m1-m0-att)<.12
            a=pg.evaluate(CL,[W-22-26,111,None,None]); run(pg,1500); b=T(pg)[1]['Moyenne']; pg.evaluate(CL,[W-22-78,111,None,None]); run(pg,1500); print(w,'tubes tirés à 30 mg/L',ok,'/24 ; bouton ln',a,b,'→',T(pg)[1]['Moyenne'],errs[:2]); cx.close()
        # 2. seuil glissé, patients cliqués
        if '2' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[1],w,errs=errs); W=pg.evaluate(lw); mob=W<420; pg.evaluate(SETR,[1,10]); run(pg,1500); r=rng(196276); A=np.array([gauss(r) for _ in range(300)]).reshape(100,3); H=125+15*math.sqrt(.6)*A[:,0]; X=np.floor(H+15*math.sqrt(.4)*A[:,1]+.5); Y=np.floor(H+15*math.sqrt(.4)*A[:,2]+.5); mob=W<420; a0,a1=(72.5,176.5) if mob else (73.5,175.5); XX=lambda v:28+(v-a0)/(a1-a0)*(W-56); s=np.sort(X)[::-1]; cut=(s[9]+s[10])/2; g=[]
            for v in (150.5,140.5,130.5): c=pg.evaluate(CL,[float(XX(cut)),150,float(XX(v)),150]); run(pg,200); n=pg.evaluate(VAL,1); g.append((c,n,max(5,min(50,int((X>v).sum()))))); s2=np.sort(X)[::-1]; cut=(s2[int(n)-1]+s2[int(n)])/2
            pg.evaluate(SETR,[1,10]); run(pg,1500); Lg=54; Rg=54+W*(.56 if mob else .6)-44; vus=set(); P=zone(pg,24,W-24,130,232,5,'pointer')[::4]
            for q in P:
                pg.evaluate(CL,[*map(float,q),None,None]); run(pg,60); t=T(pg)[0]; z=re.search(r'(\d+) puis (\d+)(?: mmHg)? ¦',t[t.index('cerclé'):]+' ¦') if 'cerclé' in t else None; vus.add(z.groups() if z else None)
            bons=sum(1 for z in vus if z and any(X[i]==int(z[0]) and Y[i]==int(z[1]) for i in range(100))); print(w,'seuil glissé (obtenu, attendu)',g,'; patients cliqués',len(P),'→',len(vus),'patients différents dont justes',bons,errs[:2]); cx.close()
        # 3. quatre lignes, enquêteur en 6 places
        if '3' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[2],w,errs=errs); W=pg.evaluate(lw); mob=W<420; pg.evaluate(BTN,'Effacer'); g=[]
            for j in range(4): c=pg.evaluate(CL,[W/2,408+34+(610-408-60)/4*(j+.5),None,None]); run(pg,1500); g.append((c,pg.evaluate("document.querySelector('.simhost select').value")))
            mob=W<420; bw=34 if mob else 50; gx=20+bw+(7 if mob else 12); cw=(W-18-gx)/25; r=rng(3); pop=np.array([1 if r()<.78-.56*i/24 else 0 for j in range(16) for i in range(25)]).reshape(16,25); xe=gx+4*cw; h=[]; yl=90+36+16*14.1+15
            for v in (17,12,8,3,0): x2=gx+(v+4)*cw; c=pg.evaluate(CL,[float(xe),float(yl+3),float(x2),float(yl+3)]); run(pg,700); m=num(T(pg)[1]['Moyenne des sondages']); h.append((c,v,m,round(100*pop[:,v:v+8].mean(),1))); xe=x2
            print(w,'lignes',g,'; enquêteur (place, moyenne de 200 sondages, attendue)',h,'justes',sum(abs(q[2]-q[3])<2.5 for q in h),'/5',errs[:2]); cx.close()
        # 4. chaque rond bleu tiré de 20 px vers le bas
        if '4' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[3],w,errs=errs); W=pg.evaluate(lw); mob=W<420; pg.evaluate(SETR,[1,5]); run(pg,900); ok=0; ok2=0; r=rng(14*9973+12); Z=np.array([randn(r) for _ in range(36)]).reshape(12,3); b=140+15*math.sqrt(.8)*Z[:,0]; x=b+15*math.sqrt(.2)*Z[:,1]; y=b-5+15*math.sqrt(.2)*Z[:,2]; T1,B1=132,318; YY=lambda v:B1-(v-100)/70*(B1-T1)
            for vue in (0,2):
                for i in range(12):
                    pg.evaluate(BTN,'Annuler'); pg.evaluate(SEG,[0,vue]); run(pg,1500); m0=num(T(pg)[1]['Écart moyen d̄ (après − avant)']); X0=54+(i+.5)*(W-80)/12; yy=YY(y[i]-(x[i]-x.mean() if vue else 0)); c=pg.evaluate(CL,[float(X0),float(yy),float(X0),float(yy+18)]); run(pg,200); m1=num(T(pg)[1]['Écart moyen d̄ (après − avant)']); att=-18/(B1-T1)*70/12; v=c=='ns-resize' and abs(m1-m0-att)<.2; ok+=v and not vue; ok2+=v and vue==2
            print(w,'ronds tirés, par patient',ok,'/12 ; départs alignés',ok2,'/12',errs[:2]); cx.close()
        # 5. chaque patient cliqué
        if '5' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[4],w,errs=errs); W=pg.evaluate(lw); mob=W<420; pg.evaluate(BTN,'Essai observé'); run(pg,500); P=zone(pg,62,W-44,130,296,6,'pointer'); vu={}
            for q in P: pg.evaluate(SETR,[0,8]); pg.evaluate(SETR,[1,2]); pg.evaluate(SETR,[2,3]); pg.evaluate(SETR,[3,7]); pg.evaluate(CL,[*map(float,q),None,None]); run(pg,30); k=tuple(int(pg.evaluate(VAL,i)) for i in range(4)); vu[k]=vu.get(k,0)+1
            print(w,'patients cliqués : tableaux obtenus',vu,errs[:2]); cx.close()
        # 6. boutons des flèches, personnes
        if '6' in SEL:
            errs=[]; cx,pg=open_page(br,IDS[5],w,errs=errs); W=pg.evaluate(lw); mob=W<420; pg.evaluate(SETR,[1,.7]); run(pg,900); P=zone(pg,20,W-20,100,220,5,'grab'); gr=[]
            for q in P:
                for z in gr:
                    if min(math.dist(q,u) for u in z)<12: z.append(q); break
                else: gr.append([q])
            ce=[tuple(np.mean(z,0)) for z in gr]; res=[]
            for (a,b) in sorted(ce): v0=[pg.evaluate(VAL,i) for i in (1,2,3)]; d=(22 if b>185 else (18 if a>W/2 else -18)); pg.evaluate(CL,[float(a),float(b),float(a+d),float(b+(0 if b>185 else 10))]); run(pg,300); res.append([pg.evaluate(VAL,i)-u for i,u in zip((1,2,3),v0)])
            n=0; pg.evaluate(BTN,'Relancer'); pg.evaluate(SETR,[1,.7]); run(pg,1500); P=zone(pg,40,W-24,320,560,7,'pointer')[::6]
            for q in P: pg.evaluate(CL,[*map(float,q),None,None]); run(pg,40); n+='tasses · score' in T(pg)[0]; pg.evaluate(CL,[*map(float,q),None,None]); run(pg,40)
            print(w,'boutons de flèche',len(ce),'effets',[[round(v,2) for v in r] for r in res],'; personnes cliquées',n,'/',len(P),errs[:2]); cx.close()
    br.close()
