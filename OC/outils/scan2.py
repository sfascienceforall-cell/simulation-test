"""scan2.py <largeurs> [ids] [demo|opts|tout] : horloge pas à pas à 60 images/s sur la démo entière (durée d'affichage de chaque message) ;
tous les 0,5 s et pour chaque option : textes hors cadre, qui se chevauchent, ou RECOUVERTS par un dessin fait après eux (pixels d'encre modifiés)."""
import sys,re
from lib import *
_a=sys.argv; sys.argv=[""]; import inter; sys.argv=_a
WS=[int(x) for x in sys.argv[1].split(',')] if __name__=='__main__' else []; ids=sys.argv[2].split(',') if __name__=='__main__' and len(sys.argv)>2 and sys.argv[2] else IDS; mode=sys.argv[3] if len(sys.argv)>3 else 'tout'
PROBE=r"""(() => { const P=CanvasRenderingContext2D.prototype, prev=P.fillText, V=window.__V; V.probe=false; V.P=[];
 P.fillText=function(t,x,y){ if(!V.probe||!this.canvas.isConnected||!String(t).trim()) return prev.apply(this,arguments);
  const n0=V.cur.length; const m=this.getTransform(), mt=this.measureText(t); let x0=x; const al=this.textAlign; if(al==='center') x0-=mt.width/2; else if(al==='right') x0-=mt.width;
  const px=Math.floor(m.a*x0+m.e), py=Math.floor(m.d*(y-mt.actualBoundingBoxAscent)+m.f), w=Math.max(1,Math.ceil(m.a*mt.width)), h=Math.max(1,Math.ceil(m.d*(mt.actualBoundingBoxAscent+mt.actualBoundingBoxDescent)));
  const A=this.getImageData(px,py,w,h).data; const r=prev.apply(this,arguments); const B=this.getImageData(px,py,w,h).data; if(this.globalAlpha>0.25) V.P.push({t:String(t),px,py,w,h,A,B,c:this}); return r; };
 V.covered=()=>{ const out=[]; for(const q of V.P){ const C=q.c.getImageData(q.px,q.py,q.w,q.h).data; let ink=0,lost=0; for(let i=0;i<C.length;i+=4){ const d=Math.abs(q.A[i]-q.B[i])+Math.abs(q.A[i+1]-q.B[i+1])+Math.abs(q.A[i+2]-q.B[i+2]); if(d<150) continue; ink++; const e=Math.abs(C[i]-q.B[i])+Math.abs(C[i+1]-q.B[i+1])+Math.abs(C[i+2]-q.B[i+2]); if(e>90) lost++; } if(ink>8&&lost/ink>0.06) out.push(q.t+' recouvert à '+Math.round(100*lost/ink)+' %'); } V.P=[]; return out; }; })();"""
CUR="""()=>{const V=__V; const T=V.cur.length>3?V.cur:V.last; let L=[],cur=null; for(const t of T){ if(t.a<0.3) continue; if(cur&&Math.abs(t.x0-cur.x)<1.6&&Math.abs(t.ym-cur.y)<9){cur.s+=t.t;cur.x=t.x1;} else {cur={s:t.t,x:t.x1,y:t.ym}; L.push(cur);} } return L.map(l=>l.s)}"""
import itertools as _it
EXTRA={'uc-c07-arrhenius-lineaire':[{0:e,1:a,2:t[0],3:t[1],4:c} for e in (40,200) for a in (5,16) for t in ((275,365),(365,275),(300,302),(365,365)) for c in (0,1)],
'uc-c07-pharmacocinetique':[dict(zip(range(7),g)) for g in ((100,100,1,24,20,60,0),(1000,10,24,2,1,10,0),(1000,10,24,2,20,60,1),(100,100,24,2,1,10,1),(450,35,13.5,13,7.5,22,0),(1000,10,1,2,8,25,1),(350,85,21.5,23,1.5,12,1),(750,60,6,8,19.5,21,0),(950,15,12.5,3,12.5,58,0),(850,95,7.5,5,1,60,0))],
'uc-c07-michaelis-menten':[{0:m,2:i,1:s,3:I,4:v,5:k} for m in (0,1) for i in (0,1,2) for (s,I,v,k) in ((.1,5,100,10),(30,5,10,.2),(30,.25,100,10),(12.3,3.75,95,7.4),(2,2,60,2),(.3,1.25,35,.2))],
'uc-L08-cryoscopie':[{0:'eau',1:s,2:b} for s in ('glu','sac','eg','ure','nacl','cacl2') for b in (.05,.95,2)]+[{0:'benz',1:s,2:b} for s in ('naph','biph') for b in (0,.05,1)]+[{0:'acet',1:s,2:b} for s in ('naph','biph') for b in (0,.05,.45)]}
def probe(pg):
    pg.evaluate("()=>{__V.P=[];__V.probe=true}"); run(pg,17,17); r=pg.evaluate("()=>{__V.probe=false; return __V.covered()}"); return r
def note(pb,lab,xs):
    for x in xs:
        k=re.sub(r' à x=.*','',re.sub(r'\(\d+×\d+\)','',re.sub(r'x -?\d+--?\d+.*','',re.sub(r'\d+ %','',x)))); pb.setdefault(k,[]).append((lab,x))
def show(pb):
    for k,v in sorted(pb.items(),key=lambda kv:-len(kv[1]))[:40]: print('     ',len(v),'×',v[0][0],'|',v[0][1][:190],flush=True)
if __name__=='__main__':
  with sync_playwright() as p:
    br=p.chromium.launch()
    for w in WS:
        for sid in ids:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs); pg.evaluate(PROBE); pb={}
            if mode=='rapide':
                pg.evaluate(inter.BTN,'Relancer')
                for i in range(72): run(pg,500,50); s=pg.evaluate(STATE); note(pb,f'démo {i/2+.5:.1f}s',analyse(s)+probe(pg))
            if mode in('demo','tout'):
                pg.evaluate(inter.BTN,'Relancer'); seen={}; short={}; D=float(sys.argv[4]) if len(sys.argv)>4 else 36
                n=int(D*60)
                for i in range(n):
                    pg.evaluate('__S.step(1000/60)'); 
                    if i%2==0:
                        now=set(re.sub(r'−?[\d]+(,\d+)?','#',s) for s in pg.evaluate(CUR) if re.search(r'[a-zà-ÿ]{4}',s)); t=i/60
                        for s in now: seen.setdefault(s,[t,t]); seen[s][1]=t
                        for s in list(seen):
                            if s not in now:
                                a,b=seen.pop(s); 
                                if b-a<1.0 and a>0: short[s]=(round(a,2),round(b-a+1/30,2))
                    if i%30==15: s=pg.evaluate(STATE); note(pb,f'démo {i/60:.1f}s',analyse(s)+probe(pg))
                print(w,sid,'démo · erreurs',[e for e in errs if 'willRead' not in e][:2],'· messages < 1 s :',{k[:60]:v for k,v in short.items()},flush=True)
            if mode in('opts','tout','rapide'):
                L=pg.evaluate(inter.LIST)
                for c in L:
                    if not c['vis']: continue
                    lab=c['lab'].split('\n')[0]; v0=None
                    vals=[c['min'],c['min']+c['step'],(c['min']+c['max'])/2,c['max']] if c['k']=='range' else c['opts'] if c['k']=='select' else list(range(len(c['opts']))) if c['k']=='seg' else [0,0]
                    ini=pg.evaluate(inter.VAL)[c['i']]
                    for v in vals:
                        if c['k']=='range': pg.evaluate(inter.SETR,[c['i'],v])
                        elif c['k']=='select': pg.evaluate(inter.SETS,[c['i'],v])
                        elif c['k']=='seg': pg.evaluate(inter.SEG,[c['i'],v])
                        else: pg.evaluate(inter.CHK,c['i'])
                        for ms in (150,1500,4000,6000): run(pg,ms,100); s=pg.evaluate(STATE); note(pb,f'{lab}={v} t{ms}',analyse(s)+probe(pg))
                    if c['k']=='range': pg.evaluate(inter.SETR,[c['i'],float(ini)])
                print(w,sid,'options · erreurs',[e for e in errs if 'willRead' not in e][:2],s['nan'][:2],s['bad'][:2],flush=True)
            if mode in('extra','rapide'):
                if sid=='uc-c07-vitesses-initiales':
                    el=pg.locator('.simhost canvas').first; el.scroll_into_view_if_needed(); b=el.bounding_box(); lw=84 if b['width']<420 else 132; cw=(b['width']-20-lw-6)/4
                    for r in range(4):
                        pg.evaluate(inter.SEG,[0,r])
                        for q in ((0,1),(0,2),(0,3),(1,2),(1,3),(2,3)):
                            for i in q: pg.mouse.click(b['x']+10+lw+(i+.5)*cw,b['y']+550)
                            for ms in (2000,3500,1500,2500): run(pg,ms,100); s=pg.evaluate(STATE); note(pb,f'r{r} paire {q}',analyse(s)+probe(pg))
                        for m,n in ((1,1),(3,3),(2,3)): pg.evaluate(inter.SEG,[1,m]); pg.evaluate(inter.SEG,[2,n]); run(pg,300); s=pg.evaluate(STATE); note(pb,f'r{r} hyp {m}{n}',analyse(s)+probe(pg))
                L=pg.evaluate(inter.LIST)
                for combo in EXTRA.get(sid,[]):
                    for i,v in combo.items():
                        c=L[i]
                        if c['k']=='range': pg.evaluate(inter.SETR,[i,v])
                        elif c['k']=='select': pg.evaluate(inter.SETS,[i,v])
                        elif c['k']=='seg': pg.evaluate(inter.SEG,[i,v])
                        else: pg.evaluate("([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); if(e.checked!==!!v) e.click()}",[i,v])
                    for ms in (100,2500,3500,4000): run(pg,ms,100); s=pg.evaluate(STATE); note(pb,f'combi {combo}',analyse(s)+probe(pg))
                    if sid=='uc-L08-cryoscopie':
                        for pc in (0,8,20,60): pg.evaluate(inter.SETR,[3,pc]); run(pg,1500,100); s=pg.evaluate(STATE); note(pb,f'combi {combo} t={pc}',analyse(s)+probe(pg))
                print(w,sid,'combinaisons · erreurs',[e for e in errs if 'willRead' not in e][:2],pg.evaluate(STATE)['nan'][:2],flush=True)
            show(pb); cx.close()
    br.close()
