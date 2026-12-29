"""Balayage de mise en page au pixel : textes hors du cadre ou de la carte, qui se chevauchent, recouverts après leur tracé, trop petits ; NaN ; erreurs.
   python3 balaie.py <largeurs> [ids|-] [demo|opt|tout] [studio]"""
import sys, re, time
_a=sys.argv; sys.argv=['x']; from occl0 import H2, etat; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
ws=[int(x) for x in sys.argv[1].split(',')]; ids=[i for i in IDS if len(sys.argv)<3 or sys.argv[2]=='-' or any(k in i for k in sys.argv[2].split(','))]; mode=sys.argv[3] if len(sys.argv)>3 else 'tout'; studio='studio' in sys.argv
DUR={'ub-c01-condensation':27.2,'ub-c02-surface-volume':28.6,'ub-c05-couplage-atp':30.6,'ub-c07-maturation-arn':31,'ub-c07-pcr-gel':28.9}
NANH="""(()=>{const P=CanvasRenderingContext2D.prototype,V=window.__N=[];['moveTo','lineTo','arc','fillRect','ellipse','createRadialGradient','createLinearGradient','arcTo'].forEach(n=>{const f=P[n];P[n]=function(){for(let i=0;i<arguments.length;i++){const v=arguments[i];if(typeof v==='number'&&!isFinite(v)){if(V.length<9)V.push(n);break}}return f.apply(this,arguments)}});const t=P.fillText;P.fillText=function(s){if(/NaN|undefined|Infinity|null|\\[object/.test(s)&&V.length<9)V.push('texte '+s);return t.apply(this,arguments)}})()"""
def groupes(T):
    """réunit les morceaux d'un même texte (exposants) : même ligne, collés"""
    return T
ATOMES=False
def defauts(s):
    out=[]; k=min(1,s['w']/340); T=[t for t in s['T'] if t['al']>=.3 and not (ATOMES and re.fullmatch('[HOCNRP]',t['t']) and t['fs']!=15.5*k)]
    for t in T:
        d=[]
        if t['x0']<-.5 or t['x1']>s['w']+.5 or t['y0']<-.5 or t['y1']>s['h']+.5: d.append('HORS CADRE')
        elif t['x0']<11.5*k or t['x1']>s['w']-11.5*k: d.append('touche le bord de la carte')
        if t['cov']>.06 or (t['y1']-t['y0']>=6 and (t.get('win',0)>.3 or t.get('win',0)>.15 and t['cov']>.015)): d.append(f"RECOUVERT encre {100*t['cov']:.0f} %, pire lettre {100*t.get('win',0):.0f} %")
        if t['fs']<8.8 or (t['fs']<11 and len(t['t'])>3): d.append(f"petit {t['fs']:.1f}")
        for x in d: out.append((x.split(' ')[0],t['t'],x,round(t['x0']),round(t['x1']),round(t['y0']),round(t['y1'])))
    for i in range(len(T)):
        for j in range(i+1,len(T)):
            a,b=T[i],T[j]; ox=min(a['x1'],b['x1'])-max(a['x0'],b['x0']); oy=min(a['y1'],b['y1'])-max(a['y0'],b['y0'])
            if ox>1.5 and oy>2 and not a['t']==b['t']: out.append(('SUR',a['t']+' / '+b['t'],f'chevauche {ox:.0f}×{oy:.0f}',round(max(a['x0'],b['x0'])),0,round(max(a['y0'],b['y0'])),0))
    return out
tot=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for w in ws:
            ATOMES='condensation' in sid; errs=[]; cx,pg=open_page(br,sid,w,errs=errs,hook=False,studio=studio); pg.evaluate(H2); pg.evaluate(NANH); pb={}; n=0; t0=time.time()
            def note(lab):
                global n
                s=etat(pg)
                for d in defauts(s): pb.setdefault((d[0],re.sub(r'[\d,.\u202f]+','#',d[1])),[]).append((lab,d))
                n+=1
            if mode in ('demo','tout'):
                pg.evaluate(BTN,'Relancer')
                for i in range(int(DUR[sid]/.4)): run(pg,384,48); note(f'démo {.4*(i+1):.1f} s')
            if mode in ('opt','tout'):
                L=pg.evaluate(LIST); sel=[c for c in L if c['k']=='select']; segs=[c for c in L if c['k']=='seg']; chk=[c for c in L if c['k']=='check']
                combos=[(o,) for o in sel[0]['opts']] if sel else [()]
                for co in combos:
                    if co: pg.evaluate(SETS,[sel[0]['i'],co[0]]); run(pg,700,70); note(f'{co[0]}'); run(pg,2600,100); note(f'{co[0]} +3s')
                    for g in [None]+[(g['i'],j) for g in segs for j in range(len(g['opts']))]:
                        if g: pg.evaluate(SEG,list(g)); run(pg,500,70); note(f'{co} seg{g}')
                        R=[c for c in pg.evaluate(LIST) if c['k']=='range' and c['vis']]
                        if g and len(segs)>0 and len(R)>4: R=R[:1]
                        v0={c['i']:pg.evaluate("i=>document.querySelectorAll('.simhost .ctl')[i].querySelector('input').value",c['i']) for c in R}
                        for c in R:
                            for v in (c['min'],c['max'],round((c['min']*2+c['max'])/3/c['step'])*c['step']):
                                pg.evaluate(SETR,[c['i'],v]); run(pg,150,50); note(f"{co} {g or ''} {c['lab'].split(chr(10))[0][:22]}={v:.3g}"); run(pg,2300,100); note(f"{co} {g or ''} {c['lab'].split(chr(10))[0][:22]}={v:.3g} +2s")
                            pg.evaluate(SETR,[c['i'],v0[c['i']]])
                    for c in chk:
                        vis=pg.evaluate("i=>document.querySelectorAll('.simhost .ctl')[i].offsetParent!==null",c['i'])
                        if not vis: continue
                        pg.evaluate(CHK,c['i']); run(pg,2600,100); note(f"{co} bascule {c['lab'][:20]}"); 
                        for q in range(4): run(pg,700,70); note(f"{co} bascule {c['lab'][:20]} +{q}")
                        pg.evaluate(CHK,c['i'])
                    for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)"):
                        if 'Relancer' in b: continue
                        pg.evaluate(BTN,b)
                        for i in range(14): run(pg,500,100); note(f'{co} {b[:18]} {.5*(i+1):.1f} s')
                    if co: pg.evaluate(SETS,[sel[0]['i'],co[0]])
            nan=pg.evaluate('__N'); tot+=len(pb)+len(errs)+len(nan); print(f'== {w} {sid}{" studio" if studio else ""} : {n} images, {len(pb)} défauts, erreurs {errs[:2]}, NaN {nan[:3]} ({time.time()-t0:.0f} s)',flush=True)
            for k,v in sorted(pb.items(),key=lambda q:-len(q[1]))[:40]: print('   ',len(v),'×',v[0][1][2],'«',v[0][1][1],'» x',v[0][1][3],v[0][1][4],'y',v[0][1][5],v[0][1][6],'|',v[0][0],flush=True)
            cx.close()
    br.close()
print('TOTAL',tot)
