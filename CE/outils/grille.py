"""pharmacocinétique : 5 460 réglages + 500 au hasard ; recalcul par somme directe des doses, opérations écrites réévaluées, seuils et conseil contrôlés"""
import re, random, sys
sys.argv=['']
from lib import *
import verif_ops as V
random.seed(5)
rnd=lambda a,b,st: round(a+st*random.randint(0,round((b-a)/st)),6)
G=[(750,60,6,8,8,25)]+[(rnd(100,1000,50),rnd(10,100,5),rnd(1,24,.5),rnd(2,24,1),rnd(1,20,.5),rnd(21,60,1)) for _ in range(500)]
G+=[(D,W,t,u,8,25) for D in (100,300,450,750,1000) for W in (10,25,35,60,85,100) for t in (1,1.5,2.5,4,6,7.5,9,12,15.5,18,21,24) for u in (2,3,4,5,6,8,10,12,13,16,18,20,22,24)]
JS="""(L)=>{const I=[...document.querySelectorAll('.simhost .ctl input[type=range]')]; const lines="""+V.LINES+"""; const out=[];
 for(const g of L){ g.forEach((v,i)=>{ if(+I[i].value!==v){ I[i].value=v; I[i].dispatchEvent(new Event('input',{bubbles:true})); } }); __S.step(17); __S.step(17);
  out.push([[...document.querySelectorAll('.read .ro b')].map(b=>b.innerText), lines(), document.querySelector('.note').innerText, I.map(x=>+x.value)]); } return out; }"""
bad=0; nb=0
aff=lambda v: float(f'{v:.1e}') if v<9.95 else round(v,1)
def err(*a):
    global bad; bad+=1
    if bad<12: print(*a,flush=True)
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,360):
        cx,pg=open_page(br,'uc-c07-pharmacocinetique',w); pg.evaluate("()=>{const i=document.querySelector('.simhost .ctl input'); i.value=700; i.dispatchEvent(new Event('input',{bubbles:true}))}")
        S=G if w==538 else G[::6]
        for k in range(0,len(S),60):
            for g,(ro,L,nt,real) in zip(S[k:k+60],pg.evaluate(JS,[list(x) for x in S[k:k+60]])):
                D,W,t,u,mi,ma=real
                if tuple(real)!=tuple(float(x) for x in g): err('réglage non appliqué',g,real); continue
                q=.5**(u/t); c=0
                for _ in range(min(6000,int(60*t/u)+60)): c=c*q+D/W
                cm=c*q; n,b=V.ops(L); nb+=n; bad+=len(b); [print(x) for x in b[:2]]
                need=2 if cm>=.05 else 1
                if n<need: err('opérations non lues',g,[x for x in L if x.startswith('C')])
                for lab,txt,val in (('Cmax',ro[0],c),('Cmin',ro[1],cm),('facteur',ro[2],c*W/D)):
                    nb+=1
                    if '≈' in txt: 
                        if val>=.05: err(lab,g,txt,val)
                    elif not V.arrondi(txt,val): err(lab,g,txt,val)
                M=V.num(ro[0]); m=0 if '≈' in ro[1] else V.num(ro[1]); nb+=2
                if (M>ma)!=(c>ma*(1+1e-12)) or (m<mi)!=(cm<mi*(1-1e-12)): err('arrondi contre seuil',g,ro[:2],c,cm)
                ok=c<=ma*(1+1e-12) and cm>=mi*(1-1e-12); poss=ma*q>=mi*(1-1e-12)
                want='reste dans la fenêtre' if ok else 'aucune dose D' if not poss else 'plus petite' if c>ma else 'plus grande'
                if want not in nt: err('conseil',g,want,'|',nt[:110])
                if ok:
                    x=0; F=[]
                    for _ in range(400): x+=D/W; pk=x; x*=q; F.append(aff(pk)<=ma and aff(x)>=mi)
                    f=next(i for i in range(400) if all(F[i:]))+1; nb+=1; mm=re.search(r'dès la (\d+)',' '.join(L))
                    if not mm or int(mm[1])!=f: err('dose',g,f,mm and mm[0])
        print(w,len(S),'réglages',flush=True); cx.close()
    br.close()
print('contrôles',nb,'erreurs',bad)
