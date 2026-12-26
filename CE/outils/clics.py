"""chaque objet cliquable ou glissable, un par un, à 538 et 390 px : effet obtenu, curseur, démo arrêtée, puis « Relancer la démo » depuis ce réglage"""
import math
from lib import *
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.type==='checkbox'?String(i.checked):i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''}).join('|')"
TXT="()=>{const T=(__V.cur.length>3?__V.cur:__V.last); return T.filter(t=>t.a>.3).map(t=>t.t).join(' ')}"
CUR="()=>document.querySelector('.simhost canvas').style.cursor"
REL="()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer la démo/.test(b.innerText)).click()"
ko=0
def dit(ok,*a):
    global ko
    if not ok: ko+=1
    print('  ok ' if ok else '  KO ',*a,flush=True)
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,390):
        def ouvre(sid):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs); el=pg.locator('.simhost canvas').first; el.scroll_into_view_if_needed(); b=el.bounding_box(); return errs,cx,pg,b
        def relance(pg,ref):
            pg.evaluate(REL); run(pg,1000); return pg.evaluate(VAL)==ref
        # 1. les 4 colonnes, chacune cliquée seule depuis la démo, puis les 6 paires ; graphe
        errs,cx,pg,b=ouvre('uc-c07-vitesses-initiales'); run(pg,700); ref=pg.evaluate(VAL); W=b['width']; lw=84 if W<420 else 132; cw=(W-26-lw)/4; print(w,'vitesses')
        X=lambda i:b['x']+10+lw+(i+.5)*cw
        for i in range(4):
            pg.evaluate(REL); run(pg,900); pg.mouse.move(X(i),b['y']+550); c=pg.evaluate(CUR); pg.mouse.click(X(i),b['y']+550); run(pg,300); t=pg.evaluate(TXT); dit(c=='pointer' and f'expérience {i+1}' in t,'colonne',i+1,c)
        for q in ((0,1),(0,2),(0,3),(1,2),(1,3),(2,3)):
            run(pg,9500); [pg.mouse.click(X(i),b['y']+550) for i in q]; run(pg,300); t=pg.evaluate(TXT); dit(all(f'expérience {i+1}' in t for i in q),'paire',[i+1 for i in q])
        gx=lambda u:b['x']+W*u; gy=b['y']+400
        pg.mouse.move(gx(.35),gy); c=pg.evaluate(CUR); pg.mouse.down(); run(pg,50); a=pg.evaluate(TXT); pg.mouse.move(gx(.2),gy,steps=3); run(pg,50); d=pg.evaluate(TXT); pg.mouse.up(); dit(c=='ew-resize' and a!=d,'graphe glissé'); dit(relance(pg,ref),'relance',errs); cx.close()
        # 2. points T1 et T2
        errs,cx,pg,b=ouvre('uc-c07-arrhenius-lineaire'); run(pg,700); ref=pg.evaluate(VAL); run(pg,6000); W=b['width']; print(w,'arrhenius'); pr=W-(112 if W<330 else 124 if W<420 else 166); x=lambda T:b['x']+50+(1000/T-2.7)*(pr-50); g0=90+254+8; gh=620-g0-10; y=lambda T:b['y']+(g0+gh-84)-((10*math.log(10)-60000/8.314/T)+4)/8*(gh-118)
        for n,(T0,T1,k) in enumerate(((323,350,3),(298,280,2))):
            pg.mouse.move(x(T0),y(T0)); c=pg.evaluate(CUR); pg.mouse.down(); pg.mouse.move(x(T1),y(T1),steps=5); run(pg,100); pg.mouse.up(); v=pg.evaluate(VAL).split('|'); run(pg,9000); dit(c=='grab' and abs(float(v[k])-T1)<=2 and pg.evaluate(VAL).split('|')==v,'point',T0,'→',v[k])
        dit('glisse' in pg.evaluate(TXT),'indice « glisse T₁ ou T₂ »'); dit(relance(pg,ref),'relance',errs); cx.close()
        # 3 à 5. courbes à glisser
        for sid,u0,u1,yy in (('uc-c07-pharmacocinetique',.3,.7,.7),('uc-c07-michaelis-menten',.3,.6,.72),('uc-L08-cryoscopie',.3,.55,.7)):
            errs,cx,pg,b=ouvre(sid); run(pg,700); ref=pg.evaluate(VAL).split('|'); W=b['width']; print(w,sid[3:])
            def P(u): return b['x']+W*u,b['y']+620*yy
            pg.mouse.move(*P(u0)); c=pg.evaluate(CUR); pg.mouse.down(); run(pg,60); a=pg.evaluate(TXT); va=pg.evaluate(VAL); pg.mouse.move(*P(u1),steps=4); run(pg,60); d=pg.evaluate(TXT); vb=pg.evaluate(VAL); pg.mouse.up(); run(pg,6000); dit(c=='ew-resize' and a!=d and pg.evaluate(VAL)==vb,'courbe glissée',va if va!=vb else '',vb if va!=vb else '')
            if 'michaelis' in sid:
                pg.evaluate("()=>document.querySelectorAll('.simhost .seg button')[1].click()"); run(pg,200); x0=pg.evaluate(VAL); pg.mouse.move(*P(.6)); c=pg.evaluate(CUR); pg.mouse.down(); pg.mouse.move(*P(.75),steps=4); run(pg,60); pg.mouse.up(); dit(c=='ew-resize' and pg.evaluate(VAL)!=x0,'double inverse glissé',x0,'→',pg.evaluate(VAL))
            pg.evaluate(REL); run(pg,1000); v=pg.evaluate(VAL).split('|'); k={'uc-c07-michaelis-menten':1,'uc-L08-cryoscopie':3}.get(sid); dit(all(abs(float(m)-float(n))<30 if i==k else m==n for i,(m,n) in enumerate(zip(ref,v))),'relance',errs); cx.close()
    br.close()
print('KO :',ko)
