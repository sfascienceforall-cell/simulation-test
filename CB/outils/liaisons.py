"""Loupe d'ébullition : sur tout le cycle, chaque pointillé relie un H au voisin accepteur (angle X–H···Y > 150°, bonne distance, pas d'autre H sur le trajet).
Les positions sont relevées pendant le dessin (le script servi est instrumenté, le fichier du dépôt ne l'est pas)."""
import math
import sys
_a=sys.argv; sys.argv=[_a[0]]
from inter import *
sys.argv=_a
SRC='/home/claude/sim-v7-CB/universite/chimie/sims-04.js'
def inst(rt):
    t=open(SRC,encoding='utf-8').read()
    for a,b in (("function loupe(ctx, q, x, y, r, phase, cyc){","function loupe(ctx, q, x, y, r, phase, cyc){ window.__L={f:q.f,ph:phase,r:r,B:[],H:[]};"),("function ball2(ctx, x, y, r, el){","function ball2(ctx, x, y, r, el){ if(window.__L) window.__L.B.push([x,y,r,el]);"),("function hb(a, b, str){","function hb(a, b, str){ window.__L.H.push([a[0],a[1],b[0],b[1]]);")):
        assert t.count(a)==1,a; t=t.replace(a,b)
    rt.fulfill(status=200,content_type='application/javascript',body=t)
SET=[l for l in open('operations.py') if l.startswith('SET=')][0]; exec(SET)
import sys
CAS=[('H₂O',[[1,2]],0),('NH₃',[[1,1]],0),('HF',[[1,3]],0),('H₂O',[[0,1]],3),('C₃H₈O',[[0,4]],2),('C₂H₄O₂',[[0,4]],3)]
with sync_playwright() as p:
    br=p.chromium.launch(); mal=0
    for f,sel,j in (CAS if len(sys.argv)<2 else [c for c in CAS if c[0] in sys.argv[1].split(',')]):
        for w in (420,538):
            cx,pg=open_page(br,'uc-c04-forces-ebullition',w,wait=False,step=True)
            cx.close(); cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.route('**/sims-04.js*',inst); pg.add_init_script(HOOK); pg.add_init_script(STEP); pg.goto(BASE+'uc-c04-forces-ebullition/',wait_until='load'); pg.wait_for_selector('.simhost canvas'); pg.evaluate('__S.run(300)')
            pg.evaluate(SET,sel); st={0:[0,0],1:[0,0],2:[0,0]}; amin=999; rr=[]; nb={0:set(),1:set(),2:set()}; T=dict(zip(('H₂O','NH₃','HF','C₃H₈O','C₂H₄O₂'),(100,-33.3,19.5,97,118)))[f]
            L=pg.evaluate("""([ms,dt])=>{const o=[]; for(let t=0;t<ms;t+=dt){ __S.step(dt); if(window.__L) o.push(JSON.parse(JSON.stringify(window.__L))); } return o}""",[30000,16.7])
            # à la main aussi : curseur à la température d'ébullition (cycle complet plusieurs fois), puis en dessous
            for v in (math.ceil(T),math.ceil(T)-12):
                pg.evaluate("""([j,v])=>{const e=document.querySelector('.simhost input[type=range]'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}""",[j,v])
                cv=pg.locator('.simhost canvas').first.bounding_box(); s=pg.evaluate(STATE); lab=[x for x in s['texts'] if x['t']==f and x['y0']>100]
                if lab: pg.mouse.click(cv['x']+(lab[0]['x0']+lab[0]['x1'])/2,cv['y']+lab[0]['y0']-30)
                L+=pg.evaluate("""([ms,dt])=>{const o=[]; for(let t=0;t<ms;t+=dt){ __S.step(dt); if(window.__L) o.push(JSON.parse(JSON.stringify(window.__L))); } return o}""",[7000,16.7])
            for F in L:
                if F['f']!=f: continue
                H=[b for b in F['B'] if b[3]=='H']; X=[b for b in F['B'] if b[3]!='H']; nb[F['ph']].add(len(F['H'])); st[F['ph']][0]+=1
                for a in F['H']:
                    st[F['ph']][1]+=1; h=min(H,key=lambda b:math.hypot(b[0]-a[0],b[1]-a[1])); don=min(X,key=lambda b:math.hypot(b[0]-h[0],b[1]-h[1])); acc=min([b for b in X if b is not don],key=lambda b:math.hypot(b[0]-a[2],b[1]-a[3]))
                    u=(don[0]-h[0],don[1]-h[1]); v=(acc[0]-h[0],acc[1]-h[1]); ang=math.degrees(math.acos(max(-1,min(1,(u[0]*v[0]+u[1]*v[1])/math.hypot(*u)/math.hypot(*v))))); q=math.hypot(*v)/math.hypot(*u); amin=min(amin,ang); rr.append(q)
                    croise=any(g is not h and abs((g[0]-a[0])*(a[3]-a[1])-(g[1]-a[1])*(a[2]-a[0]))/math.hypot(a[2]-a[0],a[3]-a[1])<g[2] and 0<((g[0]-a[0])*(a[2]-a[0])+(g[1]-a[1])*(a[3]-a[1]))/math.hypot(a[2]-a[0],a[3]-a[1])**2<1 for g in H)
                    if ang<150 or don is acc or acc[3] not in 'NOF' or don[3] not in 'NOF' or croise or q>3: mal+=1; (mal<6) and print('   MAUVAIS',f,F['ph'],round(ang),don[3],acc[3],croise,round(q,2))
            print(f"{f:8s} {w}px  images liquide {st[0][0]} (nb de pointillés {sorted(nb[0])}), ébullition {st[1][0]} ({sorted(nb[1])}), gaz {st[2][0]} ({sorted(nb[2])}) · angle min {amin:.0f}° · H···Y / X–H {min(rr):.2f} à {max(rr):.2f}"); cx.close()
    print('pointillés faux :',mal); br.close()
