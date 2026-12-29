"""vol.py [largeurs] : configuration-electronique, démo : distance à l'écran entre chaque électron en vol et le texte « Élément : période, groupe » (négative = il passe dessus)"""
import sys
from lib import *
PATCH=r"""()=>{const P=CanvasRenderingContext2D.prototype,a=P.arc;window.__A=[];P.arc=function(x,y,r){if(this.canvas.isConnected&&Math.abs(r-7.5)<.01){const m=this.getTransform(),k=this.canvas.width/this.canvas.offsetWidth;__A.push([(m.a*x+m.e)/k,(m.d*y+m.f)/k,r*m.a/k])}return a.apply(this,arguments)}}"""
J=r"""(n)=>{const o=[];for(let i=0;i<n;i++){__A.length=0;__S.step(1000/60);const V=window.__V,T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3);o.push([T.map(t=>[t.t,t.x0,t.x1,t.y0,t.y1,t.ym]),__A.slice()])}return o}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in [int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '538,360').split(',')]:
        cx,pg=open_page(br,IDS[0],w); pg.evaluate(PATCH); R=[]
        for _ in range(15): R+=pg.evaluate(J,120)
        z=min(1,pg.evaluate(STATE)['w']/335); B={}
        for k,(T,A) in enumerate(R):
            L=[t for t in T if abs(t[5]/z-430)<2.5 and 'période' in t[0] or ' : groupe' in t[0]]
            if not L: continue
            x0,x1,y0,y1=min(t[1] for t in L),max(t[2] for t in L),min(t[3] for t in L),max(t[4] for t in L)
            for x,y,r in A:
                d=((max(x0-x,0,x-x1))**2+(max(y0-y,0,y-y1))**2)**.5-r
                if d<0: B.setdefault(round(k/60*2)/2,[]).append((round(d,1),round(x),round(y),L[0][0][:12]))
        print(w,'vols qui touchent le texte :',{t:(len(v),min(v)) for t,v in B.items()}); cx.close()
    br.close()
