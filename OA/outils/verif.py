"""Vérification indépendante : tout est recalculé ici à partir des lois (scipy / fractions), puis comparé aux textes lus sur le canevas et dans les lectures."""
import re, itertools, math
from scipy.optimize import brentq
from lib import *
def num(s):
    s=s.replace('\u202f','').replace(' ','').replace('−','-').replace(',','.').replace('+','')
    m=re.fullmatch(r'(-?[\d.]+)·10(-?\d+)',s); return float(m[1])*10**int(m[2]) if m else float(s)
N=r'[+−]?\d[\d\u202f]*(?:,\d+)?(?:·10[−]?\d+)?'
def arrondi(v,txt):
    """le nombre écrit txt est-il l'arrondi de v ? (une demi-unité du dernier chiffre écrit)"""
    t=txt.replace('\u202f','').replace('−','-').replace('+',''); m=re.fullmatch(r'(-?)(\d+)(?:,(\d+))?(?:·10(-?\d+))?',t); d=len(m[3] or ''); u=10**(-d+int(m[4] or 0)); return abs(num(txt)-v)<=0.5*u*(1+1e-6)+1e-12*abs(v)
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
TXT="()=>{const V=window.__V;return (V.cur.length>3?V.cur:V.last).map(t=>t.t).join('')}"
RO="()=>[...document.querySelectorAll('.simhost .read .ro b')].map(b=>b.innerText.replace(/\\n/g,''))"
BTN="n=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(n)).click()"
bad=[]; nb=0
def ok(c,msg):
    global nb; nb+=1
    if not c: bad.append(msg); print('  ECART',msg,flush=True)
# ---------- lois ----------
def frac(pH,pK):
    h=10**-pH; t=[1.0]
    for p in pK: t.append(t[-1]*10**-p/h)
    s=sum(t); return [x/s for x in t]
def pHeq(C,pK=(),z0=0,cat=0,an=0):
    f=lambda p:10**-p-1e-14/10**-p+cat*C-an*C+(C*sum(a*(z0-i) for i,a in enumerate(frac(p,pK))) if pK else 0)
    return brentq(f,-1,15,xtol=1e-12)
SOLS={'ac':pHeq(.01,(4.76,),0),'hcl':pHeq(.01,an=1),'nh4':pHeq(.01,(9.25,),1,an=1),'bic':pHeq(.01,(6.35,10.33),0,cat=1),'nh3':pHeq(.01,(9.25,),1)}
with sync_playwright() as p:
    br=p.chromium.launch()
    # ===== pH-mètre =====
    cx,pg=open_page(br,'ph-metre',538); ner=math.log(10)*8.314462*298.15/96485.33*1000
    print('pente de Nernst à 25 °C :',round(ner,3),'mV ; pH à 0,010 mol/L :',{k:round(v,3) for k,v in SOLS.items()})
    old=pg.evaluate("()=>['ac','hcl','nh4cl','nahco3','nh3'].map(s=>{__sim.set({sp:s,C:0.01});return __sim.get().pH})"); print('outil de la page :',[round(x,3) for x in old])
    for a,b in zip(old,SOLS.values()): ok(abs(a-b)<2e-3,f'pH scène/outil {a} {b}')
    for s,ph in SOLS.items():
        pg.evaluate(SET,[0,s]); pg.evaluate(BTN,'Effacer'); U=-20+56.2*(7-ph)
        pg.evaluate(SET,[1,3]); run(pg,3500); T=pg.evaluate(TXT); R=pg.evaluate(RO); m=re.search(r'pH affiché : ('+N+')',T); ok(m and arrondi(7-U/ner,m[1]),f'{s} non étalonné {m and m[1]} attendu {7-U/ner:.4f}'); ok(arrondi(U,re.search(N,R[1])[0]),f'{s} U {R[1]} {U:.3f}')
        print(s,'pH vrai',round(ph,3),'U',round(U,2),'mV ; non étalonné',m[1])
        for i,pt in ((0,7),(1,4)):
            pg.evaluate(SET,[1,2]); run(pg,2500); pg.evaluate(SET,[1,i]); run(pg,3500); pg.evaluate(BTN,'CAL'); run(pg,300)
            if i==0:   # un seul point : décalage corrigé, pente théorique
                pg.evaluate(SET,[1,2]); run(pg,2500); pg.evaluate(SET,[1,3]); run(pg,3500); m=re.search(r'pH affiché : ('+N+')',pg.evaluate(TXT)); ok(arrondi(7-(U+20)/ner,m[1]),f'{s} un point {m[1]} {7-(U+20)/ner}')
        pg.evaluate(SET,[1,2]); run(pg,2500); pg.evaluate(SET,[1,3]); run(pg,5000); T=pg.evaluate(TXT); m=re.search(r'pH = ('+N+')',T); ok(m and arrondi(ph,m[1]),f'{s} étalonné {m and m[1]} {ph}')
        m=re.search(r'7,00 − \(('+N+r') ([+−]) ('+N+r')\) ÷ ('+N+')',T); ok(m and arrondi(7-(num(m[1])+num(m[3]))/num(m[4]),re.search(r'pH = ('+N+')',T)[1]),f'{s} opération {m and m[0]}')
    cx.close(); cx,pg=open_page(br,'ph-metre',538); run(pg,21000); T=pg.evaluate(TXT); m=re.search(r'\[HO\] ('+N+')',re.sub(r'\[H3O\+\]','[HO]',T)); f=10**(7-(-20+56.2*(7-SOLS['ac']))/ner-SOLS['ac']); print('facteur sur [H3O+] :',m and m[1],'exact',round(f,3)); ok(m and arrondi(f,m[1]),'facteur'); cx.close()
    # ===== acide aminé =====
    AA={'gly':((2.34,9.60),1),'ala':((2.35,9.87),1),'asp':((1.88,3.65,9.60),1),'lys':((2.18,8.95,10.53),2)}
    cx,pg=open_page(br,'predominance-pi',538)
    for k,(pk,z0) in AA.items():
        q=lambda x:sum(a*(z0-i) for i,a in enumerate(frac(x,pk))); pI=brentq(q,0,14); print(k,'pI (racine de la charge moyenne) :',round(pI,4)); pg.evaluate(SET,[0,k])
        for x in (0,1.37,2.34,3.05,4.6,6.5,8.95,9.4,10.2,11.9,14):
            pg.evaluate(SET,[1,x]); run(pg,1200); R=pg.evaluate(RO); F=frac(x,pk); im=F.index(max(F)); ok(abs(q(x))<=.00501 if R[0]=='≈ 0' else abs(x-pI)<.021 if R[0]=='0,00' else arrondi(q(x),R[0]),f'{k} pH {x} charge {R[0]} {q(x):.5f}'); m=re.search(r'\((≈ )?('+N+') %',R[1]); ok(m and (arrondi(100*F[im],m[2]) or (m[1] and F[im]>.9995)),f'{k} pH {x} part {R[1]} {F[im]:.5f}'); ok(re.search(N,R[2]) and arrondi(pI,R[2]) or abs(num(R[2])-pI)<.0051,f'{k} pI {R[2]} {pI}')
            z=z0-im; s=R[1].split(' (')[0]; ex={2:'2+',1:'+',0:'±',-1:'−',-2:'2−'}[z]; ok(s.replace('²⁺','2+').replace('²⁻','2−').replace('⁺','+').replace('⁻','−').endswith(ex),f'{k} pH {x} nom {s} charge {z}')
            for n,l in re.findall(r'(\d+) (?:Gly|Ala|Asp|Lys)(2\+|2−|\+|−|±)',pg.evaluate(TXT)): j=z0-{'2+':2,'+':1,'±':0,'−':-1,'2−':-2}[l]; ok(n=='100' and F[j]>.995 or arrondi(100*F[j],n),f'{k} pH {x} barre {n} {l} {F[j]:.4f}')
        pg.evaluate(BTN,'Aller au pI'); run(pg,6000); T=pg.evaluate(TXT); m=re.search(r'½ \(('+N+r') \+ ('+N+r')\)',T); ok(m and abs((num(m[1])+num(m[2]))/2-pI)<2e-3,f'{k} demi-somme {m and m[0]}'); ok('immobile' in T,f'{k} immobile au pI')
    o=pg.evaluate("()=>typeof __sim"); cx.close()
    # ===== précipitation =====
    MA={'Na':22.98977,'S':32.06,'O':15.999,'Ba':137.327,'Cl':35.45}; M1=2*MA['Na']+MA['S']+4*MA['O']; M2=MA['Ba']+MA['S']+4*MA['O']; print('masses molaires (IUPAC) : Na2SO4',round(M1,3),' BaSO4',round(M2,3)); ok(abs(M1-142.04)<.011 and abs(M2-233.39)<.011,'masses molaires')
    cx,pg=open_page(br,'stoechiometrie-labo',538); 
    for m1,v,pe,se in itertools.product((.30,.55,.71,.87,1.03,1.40),(5,17.5,25,30,50),(0,8,13,20),(0,1)):
        for i,x in ((0,m1),(1,v),(3,se),(2,pe)): pg.evaluate(SET,[i,x])
        run(pg,200); T=pg.evaluate(TXT); R=pg.evaluate(RO); n1=m1/142.04; n2=.2*v/1000; nm=min(n1,n2); mt=nm*233.39; mo=mt*(1-pe/100)*(1.12 if se else 1); tag=(m1,v,pe,se)
        A=re.search(r'n\(Na2SO4\) = ('+N+') ÷ ('+N+') = ('+N+') mol',T); ok(A and arrondi(num(A[1])/num(A[2]),A[3]),f'{tag} L1 {A and A[0]}')
        B=re.search(r'n\(BaCl2\) = ('+N+') × ('+N+') = ('+N+') mol',T); ok(B and arrondi(num(B[1])*num(B[2]),B[3]),f'{tag} L2 {B and B[0]}')
        C=re.search(r'attendu = ('+N+') × ('+N+') = ('+N+') g',T); ok(C and arrondi(num(C[1])*num(C[2]),C[3]) and arrondi(mt,C[3]),f'{tag} L3 {C and C[0]} exact {mt:.5f}')
        E_=re.search(r'rendement = ('+N+') ÷ ('+N+') = ('+N+') %',T); ok(E_ and arrondi(100*num(E_[1])/num(E_[2]),E_[3]) and arrondi(mo,E_[1]),f'{tag} L4 {E_ and E_[0]} exact {100*mo/mt:.3f}')
        ok(R[2].replace('₂','2').replace('₄','4')==('aucun' if abs(n1-n2)/max(n1,n2)<.005 else 'Na2SO4' if n1<=n2 else 'BaCl2'),f'{tag} limitant {R[2]}')
    print('grille précipitation : 240 réglages'); cx.close()
    # ===== NO2 / N2O4 =====
    H,S=57200,175.8; K=lambda T:1/(math.exp(-(H-T*S)/(8.314462*T))/(0.0831446*T))
    print('K(298) =',round(K(298),2),' K(348) =',round(K(348),3),' K(373) =',round(K(373),3),' ; Kc de la dissociation à 298 K :',f'{1/K(298):.2e}','(cours : 5,8·10⁻³)')
    cx,pg=open_page(br,'le-chatelier',538)
    for V,T_ in itertools.product((20,25,33,41,50),(298,310,333,348,373)):
        pg.evaluate(SET,[0,V]); pg.evaluate(SET,[1,T_]); run(pg,9000); R=pg.evaluate(RO); c=1.5e-3/(V/1000); x=brentq(lambda x:x+2*K(T_)*x*x-c,0,c); y=(c-x)/2; P=(x+y)*.0831446*T_; t=(V,T_)
        ok(abs(num(R[1])/K(T_)-1)<4e-3,f'{t} K {R[1]} {K(T_):.4f}'); ok(R[0]==R[1],f'{t} Q=K {R[0]}'); g=[num(re.search(N,q)[0]) for q in R[2:5]]; ok(abs(g[0]/x-1)<4e-3,f'{t} NO2 {R[2]} {x:.5f}'); ok(abs(g[1]/y-1)<4e-3,f'{t} N2O4 {R[3]} {y:.5f}'); ok(abs(g[2]-P)<.008,f'{t} P {R[4]} {P:.4f}')
        psat=math.exp(38120/8.314462*(1/294.3-1/T_))*1.01325; ok(y*.0831446*T_<psat,f'{t} N2O4 se liquéfierait : p = {y*.0831446*T_:.2f} bar, psat {psat:.2f}')
    # la température affichée est celle du calcul, pendant l'animation du bouton et dans la démo
    pg.evaluate(SET,[0,30]); pg.evaluate(SET,[1,298]); run(pg,4000); pg.evaluate(BTN,'Chauffer')
    for i in range(20):
        run(pg,90); T=pg.evaluate(TXT); m=re.search(r'T = (\d+) K',T); kk=pg.evaluate(RO)[1]; ok(abs(num(kk)/K(int(m[1]))-1)<6e-3,f'chauffage T {m[1]} K {kk}')
    cx.close(); cx,pg=open_page(br,'le-chatelier',538); run(pg,3000); T=pg.evaluate(TXT); m=re.search(r'Q = ('+N+r') < K = ('+N+')',T); print('juste après la compression :',m and m[0],'; attendu K/2 =',round(K(298)/2,2)); ok(m and abs(num(m[1])/(K(298)/2)-1)<4e-3,'Q = K/2');
    for i in range(46):
        run(pg,250); T=pg.evaluate(TXT); a=re.search(r'T = (\d+) K',T); k2=pg.evaluate(RO)[1]; ok(abs(num(k2)/K(int(a[1]))-1)<6e-3,f'démo T {a[1]} K {k2}')
    cx.close()
    br.close()
print(nb,'valeurs vérifiées,',len(bad),'écart(s)')
