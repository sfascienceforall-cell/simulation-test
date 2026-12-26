"""textes recouverts par un objet dessiné après : l'image du texte juste après son tracé est comparée à l'image finale. couvre.py <largeurs> [ids] [durée s]"""
import sys,re
from lib import *
WS=[int(z) for z in sys.argv[1].split(',')]; ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS; DU=float(sys.argv[3]) if len(sys.argv)>3 else 48
PATCH=r"""()=>{const P=CanvasRenderingContext2D.prototype,ft=P.fillText,gi=P.getImageData;window.__C={on:false,L:[]};
P.fillText=function(t,x,y){const r=ft.apply(this,arguments);if(__C.on&&this.canvas.isConnected&&this.globalAlpha>.3&&String(t).trim()){const m=this.getTransform(),mt=this.measureText(t);let x0=x-(this.textAlign==='center'?mt.width/2:this.textAlign==='right'?mt.width:0);const X=Math.round(m.a*x0+m.e),Y=Math.round(m.d*(y-mt.actualBoundingBoxAscent)+m.f),W=Math.max(1,Math.round(m.a*mt.width)),H=Math.max(1,Math.round(m.d*(mt.actualBoundingBoxAscent+mt.actualBoundingBoxDescent)));if(X>=0&&Y>=0)__C.L.push([String(t),X,Y,W,H,gi.call(this,X,Y,W,H).data,this])}return r}}"""
SHOT=r"""()=>{__C.L=[];__C.on=true;__S.step(1);__C.on=false;const o=[];for(const[t,X,Y,W,H,d,c]of __C.L){const e=c.getImageData(X,Y,W,H).data;let n=0;for(let i=0;i<e.length;i+=4)if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])>60)n++;const f=n/(W*H);if(f>.06)o.push([t,X,Y,+f.toFixed(2)])}return o}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
if __name__=='__main__':
  with sync_playwright() as p:
    br=p.chromium.launch()
    for w in WS:
        for sid in ids:
            cx,pg=open_page(br,sid,w); pg.evaluate(PATCH); vus={}; t=.3
            while t<DU:
                run(pg,500,50); t+=.5
                for x,X,Y,f in pg.evaluate(SHOT):
                    if re.fullmatch(r'(Br|O|H|B|Os|Hg|HO|[0-9RS]|\+|−)',x): continue
                    vus.setdefault(x,[]).append((round(t,1),X,Y,f))
            print(w,sid,len(vus),'textes touchés',flush=True)
            for k,v in vus.items(): print('    ',len(v),'×',k[:60],v[0],flush=True)
            cx.close()
    br.close()
