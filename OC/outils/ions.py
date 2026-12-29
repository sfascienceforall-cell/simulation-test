"""ions.py : tendances, ions : temps pendant lequel l'étiquette garde l'ancien rayon alors que le nuage est à moins de 5 % de sa taille finale (60 images/s), et étiquette jamais en avance"""
from lib import *
FI=r"""()=>{const P=CanvasRenderingContext2D.prototype,a=P.arc,f=P.fill;let d=null;window.__C=[];P.arc=function(x,y,r){d=[x,y,r];return a.apply(this,arguments)};P.fill=function(){if(d&&this.canvas.isConnected&&d[2]>17&&typeof this.fillStyle!=='string'){const m=this.getTransform();__C.push([m.a*d[0]+m.e,m.d*d[1]+m.f,d[2]*m.a])}return f.apply(this,arguments)}}"""
J=r"""(n)=>{const o=[];for(let i=0;i<n;i++){__C.length=0;__S.step(1000/60);const V=window.__V,T=(V.cur.length>3?V.cur:V.last);o.push([__C.slice(),T.filter(t=>/ pm$/.test(t.t)&&t.ym>200).sort((a,b)=>a.x0-b.x0).map(t=>t.t)])}return o}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,360):
        for v in ('i1','i2','i3','i4'):
            cx,pg=open_page(br,IDS[1],w); pg.evaluate(FI); pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",v); R=pg.evaluate(J,560); out=[]
            for k in (0,1):
                r=[]; lab=[]
                for C,L in R:
                    G=sorted([c for c in C if c[2]>17],key=lambda c:c[0]); g=G[0] if k==0 else G[-1]; r.append(g[2]); lab.append(L[k] if len(L)>k else '')
                fin=r[-1]; k5=next(i for i in range(len(r)) if all(abs(q-fin)<=.05*fin for q in r[i:])); kl=next(i for i in range(len(lab)) if lab[i]==lab[-1]); out.append(f"{lab[-1]} : nuage à 5 % puis étiquette {round((kl-k5)/60,3)} s ; nuage au changement {round(100*r[kl]/fin,1)} %")
            print(w,v,out,flush=True); cx.close()
    br.close()
