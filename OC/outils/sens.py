"""sens.py [largeurs[s]] : nomenclature, clic sur les deux sens (ligne du bas et bout de la chaîne), pour les 8 molécules, à chaque étape, en réglage libre et dans la démo ;
attendu recalculé ici à la main : sens retenu, numéros ; puis Lecture et Relancer remettent tout en ordre"""
import sys, re
from lib import *
# molécule : (carbones, sens retenu 0 = gauche à droite, phrase attendue du sens perdant ou None si égalité, nom)
M={'alc':(5,1,'3 et 4','3-éthyl-2-méthylpentane'),'one':(5,1,'cétone en 4','4-hydroxypentan-2-one'),'cach':(5,0,None,'3-méthylpentane'),'di':(5,1,'3, 4 et 4','3-éthyl-2,2-diméthylpentane'),'hal':(5,1,'bromo en 4','2-bromo-4-chloropentane'),'aci':(4,1,'acide en 4','acide 3-méthylbutanoïque'),'ene':(4,0,'alcool en 3','but-3-én-2-ol'),'ami':(3,1,'amino en 3','1-aminopropan-2-ol')}
EV="""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};for(const k of ['down','up'])c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*r.width/c.offsetWidth,clientY:r.top+y*r.height/c.offsetHeight,pointerId:1,bubbles:true}))}"""
GRIS=r"""()=>{const P=CanvasRenderingContext2D.prototype,f=P.fill;window.__N=0;P.fill=function(){if(this.canvas.isConnected&&this.fillStyle==='#7d8998')__N++;return f.apply(this,arguments)}}"""
def btn(pg,t): pg.evaluate("t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()",t)
def lire(pg):
    pg.evaluate('__N=0'); run(pg,17,17); s=pg.evaluate(STATE); z=min(1,s['w']/335); T=[t for t in s['texts'] if t['a']>.3]
    li=lambda a,b: ''.join(t['t'] for t in sorted([t for t in T if a<t['ym']/z<b],key=lambda t:t['x0']))
    nu=[t['t'] for t in sorted([t for t in T if 92<t['ym']/z<388 and re.fullmatch('[1-5]',t['t'])],key=lambda t:t['x0'])]
    return dict(titre=li(12,52),sous=li(56,84),nu=nu,gris=pg.evaluate('__N'),ro=[r.split(' = ')[1] for r in s['ro']],bad=s['bad']+s['nan'],w=s['w'],z=z,T=T,pb=[x for x in analyse(s) if 'hors cadre' in x or 'petit' in x])
KO=[];N=0
def controle(ctx,m,h,d):
    global N
    N+=1; n,g,ph,nom=M[m]; perd=ph is not None and h!=g; at=[str(k) for k in (range(1,n+1) if h==0 else range(n,0,-1))]; e=[]
    if d['nu']!=at: e.append(('numéros',d['nu']))
    if perd:
        if d['sous']!=f'3/5dans ce sens : {ph}, il perd': e.append(('sous-titre',d['sous']))
        if d['titre']==nom or re.search(r'\d',d['titre']): e.append(('titre',d['titre']))
        if d['ro'][0]!='—': e.append(('case nom',d['ro'][0]))
        if d['gris']<n: e.append(('numéros non grisés',d['gris']))
    else:
        if 'perd' in d['sous'] or d['gris']: e.append(('gagnant grisé ou perdant',d['sous'],d['gris']))
        if d['sous'].startswith('5/5') and d['titre']!=nom: e.append(('titre final',d['titre']))
    if d['bad'] or d['pb']: e.append((d['bad'],d['pb'][:2]))
    if e: KO.append((ctx,m,h,e))
def tap(pg,h,bout,n):
    d=lire(pg); z=d['z']
    if bout:
        # bouts de la chaîne : positions connues par les numéros affichés (sens déjà montré), sinon ligne du bas
        q=sorted([t for t in d['T'] if 92<t['ym']/z<388 and re.fullmatch('[1-5]',t['t'])],key=lambda t:t['x0'])
        if len(q)==n: t=q[0] if h==0 else q[-1]; pg.evaluate(EV,[(t['x0']+t['x1'])/2,t['ym']]); return
    pg.evaluate(EV,[max(335,d['w'])*z/2,(396+35+h*54)*z])
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in (sys.argv[1] if len(sys.argv)>1 else '538,390,360,538s').split(','):
        w=int(ww.rstrip('s')); errs=[]; cx,pg=open_page(br,IDS[2],w,errs=errs,studio=ww.endswith('s')); pg.evaluate(GRIS); n0=N
        for m,(n,g,ph,nom) in M.items():
            t=1.0
            while t<18:
                for h in (0,1):
                    pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",m); run(pg,t*1000,100); tap(pg,h,int(t)%2,n); d=lire(pg); controle(f'{ww} libre {t:.0f} s',m,h,d)
                    tap(pg,1-h,0,n); controle(f'{ww} libre {t:.0f} s, autre sens',m,1-h,lire(pg)); tap(pg,h,0,n); btn(pg,'Lecture'); run(pg,300,50); d=lire(pg)
                    if 'perd' in d['sous'] or d['gris']: KO.append((ww,m,h,'Lecture',d['sous']))
                    run(pg,14000,200); d=lire(pg)
                    if d['titre']!=nom or 'perd' in d['sous'] or d['ro'][0]!=nom: KO.append((ww,m,h,'fin après Lecture',d['titre'],d['sous']))
                t+=2
        for t in (3,5,7,9,11,13,15,17,19,21,23,25,27,29,31):
            for h in (0,1):
                btn(pg,'Relancer'); run(pg,t*1000,100); m='alc' if t<16.2 else 'one'; tap(pg,h,0,5); controle(f'{ww} démo {t} s',m,h,lire(pg)); btn(pg,'Relancer'); run(pg,15000,100); d=lire(pg)
                if d['titre']!=M['alc'][3] or 'perd' in d['sous']: KO.append((ww,'Relancer',t,d['titre'],d['sous']))
        print(ww,N-n0,'clics contrôlés, erreurs',errs[:2],flush=True); cx.close()
    print('KO',len(KO)); [print('  ',k) for k in KO[:14]]; br.close()
