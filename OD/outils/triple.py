"""triple.py : diagramme de l'eau, mesuré sur les traits réellement dessinés : angles au point triple, ouverture du gaz, coudes ; puis valeurs lues au clic
(graduations écrites à l'écran, et points pris sur les courbes dessinées, comparés à IAPWS-IF97 et IAPWS 2011)"""
import math,re
import lib
lib.HOOK+=r"""
(()=>{const P=CanvasRenderingContext2D.prototype,mv=P.moveTo,ln=P.lineTo,st=P.stroke,bp=P.beginPath;window.__T=[];let L=[];const C=window.__CB=[];
P.beginPath=function(){L=[];return bp.apply(this,arguments)};const pt=(c,x,y)=>{const m=c.getTransform(),k=c.canvas.width/(c.canvas.offsetWidth||1);return[(m.a*x+m.e)/k,(m.d*y+m.f)/k]};
P.moveTo=function(x,y){if(this.canvas.isConnected)L.push(pt(this,x,y));return mv.apply(this,arguments)};P.lineTo=function(x,y){if(this.canvas.isConnected)L.push(pt(this,x,y));return ln.apply(this,arguments)};
P.stroke=function(){if(L.length>110&&this.canvas.isConnected)C.push(L);return st.apply(this,arguments)};})();"""
from lib import *
from axe import if97,isub
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),q=r.width/c.offsetWidth;c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*q,clientY:r.top+y*q,pointerId:1,bubbles:true}))}""",[k,x,y])
def num(s): return float(s.replace('−','-').replace('\u202f','').replace(',','.'))
def lu(pg):
    r=pg.evaluate(STATE)['ro']; return num(re.search(r'= (−?[\d,]+)',r[0])[1]),num(re.search(r'= ([\d\u202f,]+)',r[1])[1])
def clic(pg,x,y): ev(pg,'down',x,y); ev(pg,'up',x,y); run(pg,150); return lu(pg)
n=bad=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,stu in ((360,0),(390,0),(538,0),(538,1),(1280,0)):
        cx,pg=open_page(br,'diagramme-phases',w,studio=bool(stu)); run(pg,300); pg.evaluate('()=>{__CB.length=0}'); run(pg,50); C=pg.evaluate('()=>__CB'); F,B,V=C[-3:]
        def ang(a,b): return math.degrees(math.atan2(a[1]-b[1],b[0]-a[0]))
        def loin(P,d):
            for q in P:
                if math.hypot(q[0]-P[0][0],q[1]-P[0][1])>=d: return q
        t=B[-1]; o=[]
        for d in (3,8): o.append((ang(loin(B[::-1],d),t),ang(V[0],loin(V,d))))
        for s,v in o: n+=1; bad+=not (s>v and 180-s+v<180)
        def coude(P):
            Q=[P[0]]
            for q in P:
                if math.hypot(q[0]-Q[-1][0],q[1]-Q[-1][1])>=6: Q.append(q)
            A=[ang(Q[i],Q[i+1]) for i in range(len(Q)-1)]; return max(abs(A[i+1]-A[i]) for i in range(len(A)-1))
        print(w,'studio' if stu else '',f'à 3 px : solide-gaz {o[0][0]:.1f}°, liquide-gaz {o[0][1]:.1f}°, gaz {180-o[0][0]+o[0][1]:.1f}° ; à 8 px : {o[1][0]:.1f}°, {o[1][1]:.1f}°, gaz {180-o[1][0]+o[1][1]:.1f}° ; plus fort coude hors point triple {coude(B):.1f}° et {coude(V):.1f}°')
        T=pg.evaluate(STATE)['texts']; xs=[z for z in T if z['y0']>max(q[1] for q in B)-2 and re.fullmatch(r'−?\d+',z['t'])]; by=max(z['ym'] for z in xs)
        ps=[z for z in T if z['x1']<min(q[0] for q in F+B)+2 and re.fullmatch(r'[\d\u202f]+(,\d+)?',z['t']) and z['ym']<by-8]; X0=min(q[0] for q in B); R=max(q[0] for q in V)
        for z in xs:
            c=(z['x0']+z['x1'])/2; v=num(z['t'])
            if v in(-40,450): continue
            a,_=clic(pg,c,ps[2]['ym']); n+=1; e=abs(a-v); ok=e<=(1.2 if v==374 else 3); bad+=not ok; print('   graduation',z['t'],'→',a,'' if ok else 'ÉCART')
        for z in ps:
            _,b=clic(pg,X0+60,z['ym']); v=num(z['t']); n+=1; e=abs(math.log10(b/v)); ok=e<.06; bad+=not ok
            if not ok: print('   pression',z['t'],'→',b,'ÉCART')
        for P,fn in ((B,isub),(V,if97)):
            for u in (.2,.4,.6,.8,.95):
                q=P[int(u*(len(P)-1))]; a,b=clic(pg,*q); r=fn(a+273.15); n+=1; e=abs(math.log10(b/r)); ok=e<.05; bad+=not ok
                if not ok or w==538 and not stu: print(f'   courbe : lu {a} °C et {b} atm ; référence {r:.3g} atm','' if ok else 'ÉCART')
        cx.close()
    br.close()
print(n,'contrôles,',bad,'écarts')
