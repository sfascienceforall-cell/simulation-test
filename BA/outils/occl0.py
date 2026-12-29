"""Contrôle de mise en page au pixel, sur téléphone. Pour chaque texte du canevas, sur une image « armée » :
   - hors du canevas ou de sa carte ; - recouvert : ses pixels ont changé entre son tracé et la fin de l'image (par un texte ou un objet) ;
   - posé sur un objet : le fond sous le texte (liseré compris) n'est pas uni ; - trop petit.
   python3 occl.py <largeurs> [ids] [demo|opt|tout]"""
import sys, re, json, random, time
from lib import *
_a=sys.argv; sys.argv=['']; from inter import SETR,SETS,SEG,LIST,BTN; sys.argv=_a
PAIRES=True
H2=r"""
(() => { const P=CanvasRenderingContext2D.prototype, O=window.__O={arm:0,rec:[],busy:0}; const ft=P.fillText;
 P.fillText=function(t,x,y){ if(!O.arm||O.busy||!this.canvas.isConnected||!String(t).trim()) return ft.apply(this,arguments); O.busy=1;
  const m=this.getTransform(), mt=this.measureText(t), W=this.canvas.width, H=this.canvas.height; let x0=x; if(this.textAlign==='center')x0-=mt.width/2; else if(this.textAlign==='right')x0-=mt.width;
  const c=[[x0,y-mt.actualBoundingBoxAscent],[x0+mt.width,y-mt.actualBoundingBoxAscent],[x0,y+mt.actualBoundingBoxDescent],[x0+mt.width,y+mt.actualBoundingBoxDescent]].map(p=>[m.a*p[0]+m.c*p[1]+m.e,m.b*p[0]+m.d*p[1]+m.f]);
  const a=Math.floor(Math.min(...c.map(p=>p[0]))), b=Math.floor(Math.min(...c.map(p=>p[1]))), w=Math.ceil(Math.max(...c.map(p=>p[0])))-a, h=Math.ceil(Math.max(...c.map(p=>p[1])))-b;
  const A=Math.max(0,a),B=Math.max(0,b),w2=Math.min(W,a+w)-A,h2=Math.min(H,b+h)-B; const r={t:String(t),x0:a,x1:a+w,y0:b,y1:b+h,al:this.globalAlpha,fs:parseFloat(/([\d.]+)px/.exec(this.font)[1])*Math.hypot(m.a,m.b)};
  if(w2>0&&h2>0){ const d0=ORIG.call(this,A,B,w2,h2).data; ft.apply(this,arguments); const d1=ORIG.call(this,A,B,w2,h2).data; r.box=[A,B,w2,h2]; r.d0=d0; r.d1=d1; r.ctx=this; } else ft.apply(this,arguments);
  O.rec.push(r); O.busy=0; };
 const ORIG=P.getImageData;
 O.end=()=>{ const out=[]; O.arm=0; const dpr=O.rec.length?O.rec[0].ctx?O.rec[0].ctx.canvas.width/O.rec[0].ctx.canvas.offsetWidth:1:1;
  O.rec.forEach(r=>{ const q={t:r.t,x0:r.x0/dpr,x1:r.x1/dpr,y0:r.y0/dpr,y1:r.y1/dpr,al:r.al,fs:r.fs/dpr,cov:0,bg:0};
   if(r.box){ const f=ORIG.call(r.ctx,...r.box).data,n=r.box[2]*r.box[3]; let g=0,c=0; const L=[]; const dist=(p,q,i)=>Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2]);
    for(let i=0;i<n*4;i+=4){ if(dist(r.d0,r.d1,i)>90){ g++; if(dist(r.d1,f,i)>70) c++; } L.push(r.d0[i]*.3+r.d0[i+1]*.59+r.d0[i+2]*.11); }
    q.g=g; q.cov=g?c/g:0;
     /* par fenêtre large d'une lettre : part des pixels (encre et fond) changés après le tracé */
     const bw=r.box[2],bh=r.box[3],ww=Math.max(4,Math.round(q.fs*dpr*.55)); q.win=0; for(let X=0;X<bw;X+=Math.max(1,ww>>1)){ const xe=Math.min(bw,X+ww); if(xe-X<ww*.6&&X) break; let k=0; for(let y=0;y<bh;y++) for(let x=X;x<xe;x++) if(dist(r.d1,f,(y*bw+x)*4)>75) k++; q.win=Math.max(q.win,k/((xe-X)*bh)); } const M=[...L].sort((a,b)=>a-b)[L.length>>1]; let nb=0; const ink=[]; for(let i=0;i<n;i++) if(Math.abs(L[i]-M)>38) nb++; q.bg=nb/n; }
   out.push(q); }); O.rec=[]; const cv=document.querySelector('.simhost canvas'); return {w:cv.offsetWidth,h:cv.offsetHeight,T:out}; };
})();
"""
SC="()=>{__O.arm=1; __S.step(16); return __O.end()}"
def etat(pg): return pg.evaluate(SC)
def defauts(s,seuil=.06,fond=.10):
    out=[]; k=min(1,s['w']/335); nt=0
    for t in s['T']:
        if t['al']<.35: continue
        d=[]; signe=bool(re.fullmatch(r'[+−]|2\+',t['t'])) and t['bg']>.02   # charge écrite sur une bille : fond voulu
        if signe and t['cov']<.3: continue
        if t['x0']<-.5 or t['x1']>s['w']+.5 or t['y0']<-.5 or t['y1']>s['h']+.5: d.append('HORS CADRE')
        elif t['x0']<15*k-1 or t['x1']>s['w']-14*k+1: d.append('touche le bord de la carte')
        if t['cov']>seuil or (t['y1']-t['y0']>=6 and (t.get('win',0)>.3 or t.get('win',0)>.13 and t['cov']>.01)): d.append(f"RECOUVERT encre {100*t['cov']:.0f} %, pire lettre {100*t.get('win',0):.0f} %")
        if t['bg']>fond: d.append(f"sur un objet {100*t['bg']:.0f} %")
        if t['fs']<9.9 and len(t['t'])>3: d.append(f"petit {t['fs']:.1f}")
        for x in d: out.append((x.split(' ')[0] if x[0].isupper() else ' '.join(x.split(' ')[:3]),t['t'],x,round(t['x0']),round(t['x1']),round(t['y0']),round(t['y1'])))
    return out
def reglages(sid,L):
    """réglages à parcourir : liste de dict {commande: valeur}"""
    R=[]; v=lambda a,b,n:[a+(b-a)*i/(n-1) for i in range(n)]; rd=lambda x,p:round(round(x/p)*p,4)
    if sid.endswith('complexation'): R=[{0:j,1:rd(c,.05)} for j in range(3) for c in [0,.05,.5,1.2,2,2.05,3.4,5.95,6]]
    if sid.endswith('kc-kp'): R=[{0:t,1:rd(a,.1),2:rd(b,.1)} for t in (0,1) for a in v(-3,.5,8) for b in v(-6,1,15)]+[{0:t,1:rd(a,.1),2:rd(b,.1),3:T} for t in (0,1) for a,b,T in ((-1,-3,250),(.5,1,600),(-3,-6,599),(-2.9,.9,333),(0,-3.8,298))]
    if sid.endswith('precipitation'): R=[{0:s,1:rd(a,.1),2:rd(b,.1),3:p,4:q} for s in ('AgCl','BaSO4','CaF2','PbI2','MgOH2') for a in (-5,-3.7,-2.4,-1) for b in (-5,-3.7,-2.4,-1) for p,q in ((50,50),(10,200),(200,10),(195,185))]
    if sid.endswith('solubilite-ph'): R=[{0:s,1:rd(p,.05)} for s in ('MgOH2','CaCO3','CaC2O4','AgCl') for p in v(0,14,57)]
    if sid.endswith('vant-hoff'): R=[{0:s,1:T} for s in ('endo','exo') for T in range(273,374,10)]+[{0:'libre',2:h,3:s,1:T} for h in (-100,-61.3,-20,-.1,0,.1,33.3,100) for s in (-300,-77.7,0,300) for T in (273,373)]
    if sid.endswith('particules'): R=[{0:a,1:rd(c,.1),2:rd(x,.1)} for a in ('hf','hcooh','benz','ac','nh4') for c in (-6,-3.3,-1,0) for x in (0,.3,1,2.6,4)]
    if sid.endswith('echelle-ph'): R=[{3:0,0:rd(p,.05)} for p in v(0,14,141)]+[{3:1,0:rd(p,.05)} for p in v(0,14,57)]+[{3:t,1:str(i),2:str(j)} for t in (0,1) for i in range(20) for j in range(20) if PAIRES or (7*i+j)%5==0]+[{3:t,'clic':i} for t in (0,1) for i in range(12)]
    return R
def poser(pg,L,r):
    for i,v in r.items():
        if i=='clic': continue
        c=L[i]; pg.evaluate(SETR,[i,v]) if c['k']=='range' else pg.evaluate(SETS,[i,v]) if c['k']=='select' else pg.evaluate(SEG,[i,v])
if __name__=='__main__':
    ws=[int(x) for x in sys.argv[1].split(',')]; ids=[i for i in IDS if len(sys.argv)<3 or not sys.argv[2] or any(k in i for k in sys.argv[2].split(','))]; mode=sys.argv[3] if len(sys.argv)>3 else 'tout'; tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            for w in ws:
                PAIRES=w in (390,360,420); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,hook=False); pg.evaluate(H2); L=pg.evaluate(LIST); pb={}; n=0; t0=time.time()
                def note(s,lab):
                    for d in defauts(s): pb.setdefault((d[0],re.sub(r'[\d,.]+','#',d[1])),[]).append((lab,d))
                if mode in ('demo','tout'):
                    pg.evaluate(BTN,'Relancer')
                    for i in range(112): run(pg,284,71); note(etat(pg),f'démo {.3*(i+1):.1f} s'); n+=1
                if mode in ('opt','tout'):
                    for r in reglages(sid,L):
                        poser(pg,L,r)
                        if 'clic' in r: pg.evaluate("i=>{const c=document.querySelector('.simhost canvas'),b=c.getBoundingClientRect(),W=b.width,k=Math.min(1,W/335),x=b.left+(18*k+(i+.5)*(W-36*k)/12),y=b.top+360*k; for(const t of ['pointerdown','pointerup']) c.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}))}",r['clic'])
                        run(pg,1100 if 'clic' in r else 150 if 1 in r and sid.endswith('echelle-ph') or sid.endswith('kc-kp') else 450,75); note(etat(pg),str(r)); n+=1
                    for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)"):
                        if 'Relancer' in b: continue
                        pg.evaluate(BTN,b)
                        for i in range(30): run(pg,300,75); note(etat(pg),f'{b} {.3*(i+1):.1f} s'); n+=1
                tot+=len(pb); print(f'== {w} {sid} : {n} images, {len(pb)} défauts, erreurs {errs[:2]} ({time.time()-t0:.0f} s)',flush=True)
                for k,v in sorted(pb.items(),key=lambda q:-len(q[1])): print('   ',len(v),'×',v[0][1][2],'«',v[0][1][1],'» x',v[0][1][3],v[0][1][4],'y',v[0][1][5],v[0][1][6],'|',v[0][0],flush=True)
                cx.close()
        br.close()
    print('TOTAL',tot)
