"""etiq.py : configuration-electronique, étiquette des 18 cases quantiques à 360, 390, 538 px et studio : texte exact (n, l, mℓ recalculés ici), rien en brut, dans le cadre, 11 px au moins (indice à part)"""
import re
from lib import *
from sheet import sheet
from PIL import Image
ATT=[(n,l,m) for n,l in ((1,0),(2,0),(2,1),(3,0),(3,1),(4,0),(3,2),(4,1)) for m in range(-l,l+1)]
EV="""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};for(const k of ['down','up'])c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*r.width/c.offsetWidth,clientY:r.top+y*r.height/c.offsetHeight,pointerId:1,bubbles:true}))}"""
CARR=r"""()=>{const P=CanvasRenderingContext2D.prototype,f=P.strokeRect;window.__R=[];P.strokeRect=function(x,y,w,h){if(this.canvas.isConnected&&!(this.lineWidth===3)){const m=this.getTransform(),k=this.canvas.width/this.canvas.offsetWidth;__R.push([(m.a*x+m.e)/k,(m.d*y+m.f)/k,w*m.a/k,h*m.d/k])}return f.apply(this,arguments)}}"""
with sync_playwright() as p:
    br=p.chromium.launch(); ko=0; fs=[]
    for ww in ('360','390','538','538s'):
        w=int(ww.rstrip('s')); errs=[]; cx,pg=open_page(br,IDS[0],w,errs=errs,studio=ww.endswith('s')); pg.evaluate(CARR); run(pg,8000,100); pg.evaluate('__R.length=0'); run(pg,17,17); R=pg.evaluate('__R'); vus=[]
        assert len(R)==18,len(R)
        R=[q for k,q in enumerate(R)]
        for i,(x,y,a,b) in enumerate(R):
            pg.evaluate(EV,[x+a/2,y+b/2]); run(pg,34,17); s=pg.evaluate(STATE); T=[t for t in s['texts'] if t['a']>.3]; t0=[t for t in T if 'l = ' in t['t'] and t['t'].startswith('n = ')]
            L=[] if not t0 else sorted([t for t in T[T.index(t0[0]):] if t['x0']>=t0[0]['x0']-1 and t['y0']<t0[0]['y1']+9 and t['y1']>t0[0]['y0']-1 and t['x0']<t0[0]['x1']+70],key=lambda t:t['x0'])
            txt=''; xf=None
            for t in L:
                if xf is None or abs(t['x0']-xf)<6: txt+=t['t']; xf=t['x1']
            vus.append(txt)
            if t0 and (min(t['x0'] for t in L)<10 or xf>s['w']-10 or t0[0]['fs']<10.9): ko+=1; print('KO cadre',ww,txt)
            if re.search(r'[_{}]',''.join(t['t'] for t in T)): ko+=1; print('KO brut',ww,txt)
            if i in (2,14): f=f'/tmp/et{ww}{i}.png'; shot(pg,f); fs.append(f)
        # ordre de dessin des cases : 1s 2s 2p 3s 3p 4s 3d 4p, de mℓ = −l à +l
        att=[f"n = {n}, l = {l}, mℓ = {'+' if m>0 else '−' if m<0 else ''}{abs(m)}" for n,l,m in ATT]
        d=[(a,b) for a,b in zip(att,vus) if a!=b]; ko+=len(d); print(ww,'18 étiquettes, écarts',len(d),d[:3],errs[:1],flush=True); cx.close()
    print('KO',ko); br.close()
sheet(fs,'/tmp/etiq.png',8)
