"""(b) condensation : molécule tournée à fond par des glissés de 60 à 160 px dans tous les sens, sur les trois monomères, chaînes ouvertes, fermées, coupées : aucun pixel de molécule contre le bord de la carte ni sur « liaison … ».
   maturation : aucune boucle contre le bord gauche, droit ou haut pendant toute la démo et les huit épissages. bords.py [largeurs]"""
import sys, random; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; sys.argv=_a
WS=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '360,390,538,1280').split(',')]
# part des pixels qui diffèrent de leur voisin de bord, dans un anneau intérieur de la carte de scène (y 90 à y 90+h, coordonnées logiques)
AN="""([y0,h,cotes,tol])=>{const c=document.querySelector('.simhost canvas'),x=c.getContext('2d'),R=c.width/c.clientWidth,k=Math.min(1,c.clientWidth/335),W=Math.min(600,c.clientWidth/k),o=(c.clientWidth/k-W)/2,q=k*R;let n=0,pire='';const g=CanvasRenderingContext2D.prototype.getImageData;
 const f=(X,Y,w,H,nm,vert)=>{const a=Math.round((X+o)*q),b=Math.round(Y*q),ww=Math.max(1,Math.round(w*q)),hh=Math.max(1,Math.round(H*q)),d=g.call(x,a,b,ww,hh).data;let m=0;for(let i=0;i<ww*hh;i++){const j=vert?((i/ww|0)*ww):(i%ww);let t=vert?Math.max(0,((i/ww|0)-2)*ww+(i%ww)):Math.max(0,i-2);const r=Math.abs(d[4*i]-d[4*t])+Math.abs(d[4*i+1]-d[4*t+1])+Math.abs(d[4*i+2]-d[4*t+2]);if(r>tol)m++}if(m>2){n+=m;pire+=nm+m+' '}};
 if(cotes.includes('g'))f(12.5,y0+14,2.5,h-28,'gauche ',1);if(cotes.includes('d'))f(W-15,y0+14,2.5,h-28,'droite ',1);if(cotes.includes('h'))f(24,y0+2.5,W-48,2.5,'haut ',0);if(cotes.includes('b'))f(24,y0+h-5,W-48,2.5,'bas ',0);return [n,pire]}"""
HB="""()=>{const P=CanvasRenderingContext2D.prototype,d=P.drawImage,B=window.__B={on:0,L:[]};P.drawImage=function(im,x,y,w,h){if(B.on&&this.canvas.isConnected&&im.width===128&&w>0){const m=this.getTransform(),q=this.canvas.width/this.canvas.clientWidth*Math.min(1,this.canvas.clientWidth/335);B.L.push([(m.a*(x+w/2)+m.e)/q,(m.d*(y+h/2)+m.f)/q,m.a*w/2/q,this.globalAlpha])}return d.apply(this,arguments)};const F=P.fillText;P.fillText=function(t,x,y){if(B.on&&this.canvas.isConnected){const m=this.getTransform(),q=this.canvas.width/this.canvas.clientWidth*Math.min(1,this.canvas.clientWidth/335),Y=(m.d*y+m.f)/q,X=(m.a*x+m.e)/q;if(Y>90&&Y<362)B.T.push([X,Y,String(t),this.measureText(t).width*m.a/q,this.textAlign])}return F.apply(this,arguments)}}"""
BL="()=>{__B.L=[];__B.T=[];__B.on=1;__S.step(1);__B.on=0;return [__B.L,__B.T]}"
def billes(pg,W,o):
    """atomes nets (opacité > 0,6) de la carte de scène qui dépassent la carte ou l'étiquette du bas"""
    r=[]; L,T=pg.evaluate(BL)
    # textes centrés de la scène : pastille « liaison… » en haut, nombre de monomères en bas
    past=[(t[0]-o,t[1],t[3]/2+11 if t[4]=='center' else t[3]+11) for t in T if 'liaison' in t[2] and t[1]<125]
    bas=[(W/2,t[1],t[3]/2+2) for t in T if t[1]>335 and ('monom' in t[2] or 'sur ' in t[2]) and abs(t[0]-o+(0 if t[4]=='center' else t[3]/2)-W/2)<14]; VUS['p']+=bool(past); VUS['b']+=bool(bas)
    for x,y,R,a in L:
        x-=o
        if a<.6 or not 90<y<362: continue
        e=max(12-(x-R),(x+R)-(W-12),92-(y-R)); g=max([(y+R)-360]+[(q[1]+11)-(y-R) for q in past if abs(x-q[0])<q[2]]+[(y+R)-(q[1]-9) for q in bas if abs(x-q[0])<q[2]])
        if max(e,g)>.5: r.append((round(x),round(y),round(R),round(max(e,g),1)))
    return r
random.seed(5); tot=0; VUS={'p':0,'b':0}
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in WS:
        errs=[]; cx,pg=open_page(br,IDS[0],w,errs=errs,dsf=1); L=pg.evaluate(LIST); n=0; KO=[]; pg.evaluate(HB); cwd=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,cwd)); o=(cwd/min(1,cwd/335)-W)/2
        pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); KD=[]
        for i in range(270): run(pg,100,50); q=[z for z in billes(pg,W,o) if z[1]<=345]; (KD.append((round(.1*(i+1),1),q[:2])) if q else 0)
        tot+=len(KD); print(w,'condensation, démo : 270 images,',len(KD),'coupées',KD[:6],'(sans les H₂O qui passent d’une carte à l’autre)',flush=True)
        CAS=[f'2=0;0={t};1={m};2={c};@3500' for t in (0,1,2) for c in (0,1) for m in ((2,5,8,10,40) if c==0 else (6,8,10,60))]+[f'2=0;0={t};1=8;b:Tout;@5500' for t in (0,1,2)]
        for cas in CAS:
            agir(pg,cas,L)
            for g in range(9):
                r=random.choice((60,100,130,160)); a=random.random()*6.283 if g>3 else g*1.5708; import math; dx,dy=r*math.cos(a),r*math.sin(a); x,y=W/2-dx/2,216-dy/2
                pg.evaluate("""([x,y,a,b])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.clientWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2;c.setPointerCapture=()=>{};window.__E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k,clientY:r.top+y*k,pointerId:1,bubbles:true}));__E('pointerdown',x,y)}""",[x,y,0,0])
                for i in range(1,7): pg.evaluate("([x,y])=>__E('pointermove',x,y)",[x+dx*i/6,y+dy*i/6]); run(pg,33,17); q=billes(pg,W,o); n+=1; (KO.append((cas,g,i,(round(x),round(y),round(dx),round(dy)),q[:2])) if q else 0)
                pg.evaluate("([x,y])=>__E('pointerup',x,y)",[x+dx,y+dy]); run(pg,500,50); q=billes(pg,W,o); n+=1; (KO.append((cas,g,'repos',(round(x),round(y),round(dx),round(dy)),q[:2])) if q else 0)
        tot+=len(KO); print(w,'condensation :',n,'images tournées,',len(KO),'coupées',KO[:4],errs[:2],flush=True); cx.close()
        errs=[]; cx,pg=open_page(br,IDS[3],w,errs=errs,dsf=1); L=pg.evaluate(LIST); n=0; KO=[]; pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()")
        for i in range(150): run(pg,200,50); q=pg.evaluate(AN,[90,262,'gdh',46]); n+=1; (KO.append((round(.2*(i+1),1),q[1])) if q[0] else 0)
        for m in range(8):
            agir(pg,f'2={m&1};3={m>>1&1};4={m>>2&1};b:Depuis;@50',L)
            for i in range(26): run(pg,400,50); q=pg.evaluate(AN,[90,262,'gdh',46]); n+=1; (KO.append((m,round(.4*(i+1),1),q[1])) if q[0] else 0)
        tot+=len(KO); print(w,'maturation :',n,'images,',len(KO),'au bord',KO[:8],errs[:2],flush=True); cx.close()
    br.close()
print('TOTAL',tot)
print('images avec pastille en haut / texte en bas :',VUS)
