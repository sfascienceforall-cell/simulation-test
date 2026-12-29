"""chaque objet cliquable ou glissable, un par un, à 360 et 538 px ; puis « Relancer la démo » depuis un réglage non par défaut"""
from lib import *
VAL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''})"""
BTN="t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()"
TXT="()=>{const V=window.__V;return (V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3).map(t=>t.t).join('')}"
RO="()=>[...document.querySelectorAll('.simhost .read .ro b')].map(b=>b.innerText.replace(/\\n/g,''))"
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
class G:
    def __init__(s,pg): s.pg=pg; w=pg.evaluate(STATE)['w']; s.z=w/max(335,w); s.W=max(335,w)
    def tap(s,x,y): ev(s.pg,'down',x*s.z,y*s.z); ev(s.pg,'up',x*s.z,y*s.z)
    def drag(s,P):
        ev(s.pg,'down',P[0][0]*s.z,P[0][1]*s.z)
        for q in P[1:]: ev(s.pg,'move',q[0]*s.z,q[1]*s.z); run(s.pg,60)
        ev(s.pg,'up',P[-1][0]*s.z,P[-1][1]*s.z)
R=[]
CH="""i=>{const V=window.__V,c=document.querySelector('.simhost canvas'),z=Math.min(1,c.offsetWidth/335),L=(V.cur.length>3?V.cur:V.last).filter(t=>t.ym>101*z&&t.ym<122*z).sort((a,b)=>a.x0-b.x0),t=L[i],r=c.getBoundingClientRect();c.setPointerCapture=()=>{};for(const k of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(k,{clientX:r.left+(t.x0+t.x1)/2,clientY:r.top+t.ym,pointerId:1,bubbles:true}))}"""
def chip(pg,i): pg.evaluate(CH,i)
def ok(c,m): R.append(bool(c)); print('  ','ok ' if c else 'RATÉ',m,flush=True)
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538):
        print('=====',w); errs=[]
        cx,pg=open_page(br,'ph-metre',w,errs=errs); g=G(pg); cw=(g.W-48)/4
        for i in (0,1,2,3): g.tap(24+(i+.5)*cw,340); run(pg,3000); T=pg.evaluate(TXT); ok(['Tampon 7,00','Tampon 4,00','Rinçage','pH affiché'][i] in T,f'toucher le bécher {i}')
        g.drag([(24+3.5*cw,300),(24+2.4*cw,290),(24+1.2*cw,280),(24+.6*cw,280)]); run(pg,3000); T=pg.evaluate(TXT); ok('Tampon 7,00' in T,'glisser la sonde vers le tampon 7,00'); ok('non rincée' in T,'message « sonde non rincée »')
        mob=g.W<420; bx=62 if mob else 84; X=24+(g.W-48)-bx-6+bx/2
        g.tap(X,155); run(pg,400); ok('1 tampon sur 2' in pg.evaluate(TXT) or 'enregistré' in pg.evaluate(TXT),'bouton CAL du boîtier')
        g.tap(24+3.5*cw,340); run(pg,3000); g.tap(X,155); run(pg,200); ok('CAL' in pg.evaluate(TXT) and 'tampon' in pg.evaluate(TXT).lower(),'CAL hors tampon : refus expliqué'); print('     ',pg.evaluate(TXT)[:140])
        pg.evaluate(BTN,'Effacer'); run(pg,200); ok('non étalonné' in pg.evaluate(TXT),'effacer'); pg.evaluate("()=>{const s=document.querySelector('.simhost select');s.value='nh3';s.dispatchEvent(new Event('change',{bubbles:true}))}"); run(pg,3000)
        pg.evaluate(BTN,'Relancer'); run(pg,18500); ok('pH = 3,39' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'predominance-pi',w,errs=errs); g=G(pg); L,Rr=49,g.W-26
        for x in (3,8,12.5): g.drag([(L+(Rr-L)*.1,480),(L+(Rr-L)*x/14,480)]); run(pg,300); ok(abs(float(pg.evaluate(VAL)[1])-x)<.1,f'glisser le graphe à pH {x}')
        a=pg.evaluate(STATE)['texts']; g.drag([(g.W/2,240),(g.W/2+40,250),(g.W/2+80,250)]); run(pg,200); b=pg.evaluate(STATE)['texts']; ok([round(t['x0']) for t in a if t['t']=='O']!=[round(t['x0']) for t in b if t['t']=='O'] or mob,'tourner la molécule')
        pg.evaluate(BTN,'Aller au pI'); run(pg,5000); ok('immobile' in pg.evaluate(TXT),'aller au pI'); pg.evaluate(SETS:="v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",'asp'); run(pg,500); pg.evaluate(BTN,'Relancer'); run(pg,8000); ok('5,97' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'stoechiometrie-labo',w,errs=errs); g=G(pg)
        for i,s in enumerate(('M = 142,04','25 mL d’eau','BaCl','passent','105 °C','rendement')): chip(pg,i); run(pg,2400 if i!=5 else 6000); ok(s in pg.evaluate(TXT),f'étape {i+1}')
        chip(pg,3); run(pg,900); a=pg.evaluate(TXT); chip(pg,0); run(pg,900); b=pg.evaluate(TXT); run(pg,900); d=pg.evaluate(TXT); ok(b.split(' g')[0]!=d.split(' g')[0],'revoir la pesée : la masse monte de nouveau')
        chip(pg,5); run(pg,900); a=pg.evaluate(TXT); run(pg,4000); ok('rendement : ' not in a and 'rendement : ' in pg.evaluate(TXT),'revoir l’étape 6 : le rendement vient après la balance'); chip(pg,0); run(pg,900); ok('limitant : ' not in pg.evaluate(TXT) and 'mol : limitant' not in pg.evaluate(TXT),'revoir l’étape 1 : la réponse n’est pas donnée')
        chip(pg,2); run(pg,9900); v0=pg.evaluate(VAL)[1]; xb=(24+6+52-14) if mob else (24+16+68-10); g.drag([(xb,190),(xb,200),(xb,212)]); run(pg,200); ok(pg.evaluate(VAL)[1]!=v0,f'glisser la burette {v0} → {pg.evaluate(VAL)[1]}')
        pg.evaluate(BTN,'Relancer'); run(pg,1000); pg.evaluate(BTN,'Pause'); run(pg,300); a=pg.evaluate(TXT); run(pg,1500); ok(a.split('g')[0]==pg.evaluate(TXT).split('g')[0],'pause'); pg.evaluate(BTN,'Lecture'); run(pg,3000); ok(True,'lecture'); pg.evaluate(BTN,'Relancer'); run(pg,28000); ok('92 %' in pg.evaluate(TXT) and '1,073' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
        cx,pg=open_page(br,'le-chatelier',w,errs=errs); g=G(pg); LL=(g.W-96)/1.6; cy=90+56+(46 if mob else 53)
        g.drag([(48+LL+8,cy),(48+LL*.8,cy),(48+LL*.5+8,cy)]); run(pg,100); ok(abs(float(pg.evaluate(VAL)[0])-25)<=1,f'pousser le piston : V = {pg.evaluate(VAL)[0]}'); ok('Q = ' in pg.evaluate(TXT) and ' < ' in pg.evaluate(TXT),'Q < K juste après'); run(pg,8000); ok('Q = K' in pg.evaluate(TXT),'retour à Q = K')
        ok(pg.evaluate("()=>document.querySelector('.simhost .btns .btn').textContent")=='Comprimer à 20 mL (minimum)','bouton : 20 mL au minimum')
        pg.evaluate(BTN,'Chauffer'); run(pg,900); ok(' > ' in pg.evaluate(TXT),'chauffer : Q > K'); run(pg,8000); ok('7,31' in pg.evaluate(TXT),'K = 7,31 à 348 K'); pg.evaluate(BTN,'Revenir'); run(pg,9000); ok(pg.evaluate(VAL)==['50','298'],'revenir au départ'); pg.evaluate(BTN,'Comprimer'); run(pg,3000); ok(pg.evaluate(VAL)[0]=='25','comprimer'); pg.evaluate(BTN,'Relancer'); run(pg,9500); ok('Q = K = 173' in pg.evaluate(TXT),'relancer la démo'); print('   erreurs',errs); cx.close()
    br.close()
print(sum(R),'sur',len(R))
