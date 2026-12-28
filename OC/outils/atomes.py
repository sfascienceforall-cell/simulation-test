"""atomes.py <largeurs[s]> [ids] : sur la démo entière et toutes les options, chaque atome cité ou cerclé est-il visible à 70 % au moins (balles et liaisons devant lui,
400 points par disque) et entier dans la carte ? Les défauts de moins de 0,4 s (caméra qui tourne au début d'une étape) sont ignorés."""
import sys,re,itertools
from lib import *
SRC=open('/home/claude/sim-v7-CH/universite/chimie/sims-10.js',encoding='utf-8').read()
A="pr.core = core; return pr; };"; assert SRC.count(A)==1
SRC=SRC.replace(A,"if (ctx.canvas.isConnected && window.__PR) window.__PR.push({pr:pr.map(function(q){ return [q.x, q.y, q.z, q.r, q.al]; }), e:S.e, b:S.b.filter(function(b){ return S.u < 0.5 ? b[2] : b[3]; }), c:(o.cite || []).concat(Object.keys(o.hi || {}).map(Number)), clip:o.clip, sc:V.sc}); pr.core = core; return pr; };")
JS=r"""()=>{const R=[];for(const D of window.__PR.splice(0)){if(!D.clip)continue;for(const i of new Set(D.c)){const q=D.pr[i];if(!q||q[4]<.5)continue;let n=0,v=0;for(let a=0;a<400;a++){const rr=.97*q[3]*Math.sqrt((a+.5)/400),t=a*2.39996,x=q[0]+rr*Math.cos(t),y=q[1]+rr*Math.sin(t);n++;let h=false;
 for(let j=0;j<D.pr.length&&!h;j++){const p=D.pr[j];if(j!==i&&p[4]>.3&&p[2]>q[2]&&(p[0]-x)**2+(p[1]-y)**2<p[3]*p[3])h=true}
 for(const b of D.b){if(h)break;if(b[0]===i||b[1]===i)continue;const p=D.pr[b[0]],w=D.pr[b[1]];if(p[4]<.3||w[4]<.3)continue;const dx=w[0]-p[0],dy=w[1]-p[1],l=dx*dx+dy*dy;if(l<1||l>(3.6*D.sc)**2)continue;const s=((x-p[0])*dx+(y-p[1])*dy)/l;if(s>0&&s<1&&p[2]+(w[2]-p[2])*s>q[2]&&Math.hypot(p[0]+dx*s-x,p[1]+dy*s-y)<.0825*D.sc)h=true}
 if(!h)v++}
 const c=D.clip,m=Math.min(q[0]-q[3]-c[0],c[2]-q[0]-q[3],q[1]-q[3]-c[1],c[3]-q[1]-q[3]);R.push([i,D.e[i],v/n,m,q[3]])}
 for(let i=0;i<D.pr.length;i++){const q=D.pr[i],c=D.clip;if(q[4]>.3&&Math.min(q[0]-q[3]-c[0],c[2]-q[0]-q[3],q[1]-q[3]-c[1],c[3]-q[1]-q[3])<-1)R.push([i,D.e[i],1,-9,q[3]])}}return R}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
CTL="()=>[...document.querySelectorAll('.simhost .ctl')].map((c,i)=>{const e=c.querySelector('input,select');return e?(e.tagName==='SELECT'?['select',i,[...e.options].map(o=>o.value)]:['range',i,[]]):['seg',i,[...c.querySelectorAll('.seg button')].map((b,j)=>j)]})"
DEMO={IDS[0]:29,IDS[1]:22,IDS[2]:8,IDS[3]:34,IDS[4]:34}; DUR={IDS[0]:16.5,IDS[1]:8,IDS[2]:8,IDS[3]:17,IDS[4]:32}
MUET="(()=>{const P=CanvasRenderingContext2D.prototype,f=()=>{};for(const n of ['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage','clearRect'])P[n]=f})()"  # rien n'est peint : seules les positions comptent
import os; seuil=float(os.environ.get('SEUIL','.695'))
with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for ww in sys.argv[1].split(','):
        w=int(ww.rstrip('s'))
        for sid in (sys.argv[2].split(',') if len(sys.argv)>2 else IDS):
            errs=[]; cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
            pg.route('**/sims-10.js*',lambda r:r.fulfill(status=200,content_type='text/javascript; charset=utf-8',body=SRC)); pg.add_init_script(MUET); pg.add_init_script(STEP); pg.goto(BASE+sid+'/'+('?studio' if ww.endswith('s') else '')); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(400); pg.evaluate('window.__PR=[]')
            bad={}; nb=0; rmin=99
            def suit(lab,D):
                global tot
                on={}; n=int(D/.1)
                for k in range(n):
                    pg.evaluate("()=>{__S.step(50);window.__PR.length=0;__S.step(50)}"); t=round((k+1)*.1,1); ici=set()
                    for i,e,v,m,r in pg.evaluate(JS):
                        global rm
                        if v<seuil or m<0:
                            key=(i,e,'caché' if v<seuil else 'hors carte'); ici.add(key); on.setdefault(key,[t,t,1]); on[key][1]=t; on[key][2]=min(on[key][2],v)
                    for key in list(on):
                        if key not in ici:
                            a,b,v=on.pop(key)
                            if b-a>=.4: bad.setdefault(lab,[]).append(f'{key[1]}{key[0]} {key[2]} {a}-{b}s min {v:.2f}')
                for key,(a,b,v) in on.items():
                    if b-a>=.4: bad.setdefault(lab,[]).append(f'{key[1]}{key[0]} {key[2]} {a}-{b}s min {v:.2f}')
            suit('démo',DEMO[sid]); C=pg.evaluate(CTL); L=[[(c[1],v) for v in c[2]] for c in C if c[0]!='range']
            if 'esterif' in sid: L=[]
            if 'peptidique' in sid: L=[L[0],L[1]]; combos=list(itertools.product(*L)); combos=combos if w==538 and not ww.endswith('s') else combos[::9]
            else: combos=list(itertools.product(*L)) if L else []
            if 'acidite' in sid: combos=[c for c in combos if c[0][1]==0]
            if 'carbonyles' in sid: combos=[c for c in combos if c[0][1]==0]+[c for c in combos if c[0][1]==1 and c[1][1]=='pal']
            if os.environ.get('PAIRE'): combos=[c for c in combos if ':'.join(str(q[1]) for q in c) in os.environ['PAIRE'].split(',')]  # PAIRE=leu:leu,asp:leu
            for combo in combos:
                for q in ([combo[1],combo[2],combo[0]] if 'carbonyles' in sid else combo): pg.evaluate(SET,list(q))
                pg.evaluate("()=>{const b=[...document.querySelectorAll('.simhost .btns button')].find(b=>/Lecture|Pause/.test(b.innerText));if(b&&/Lecture/.test(b.innerText))b.click()}"); suit(' '.join(str(q[1]) for q in combo),DUR[sid]); nb+=1
            k=sum(len(v) for v in bad.values()); tot+=k; print(ww,sid,nb,'options, erreurs',errs[:2],'→',k,'défauts',flush=True)
            for lab,v in list(bad.items())[:40]: print('    ',lab,'|',' ; '.join(v)[:400],flush=True)
            cx.close()
    br.close(); print('total',tot)
