"""Chaque geste du canevas : change-t-il la commande et arrête-t-il la démo ? (horloge pas à pas) ; puis « Relancer la démo » depuis ce réglage."""
from lib import *
_v=__import__('inter',fromlist=['x']) if False else None
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''}).join(' | ')"
G={'uc-c07-vitesses-initiales':[('colonne 3',.72,.88,None,None),('graphe',.3,.68,.5,.68)],'uc-c07-arrhenius-lineaire':[('point T2',None,None,None,None)],'uc-c07-pharmacocinetique':[('courbe',.3,.7,.7,.7)],'uc-c07-michaelis-menten':[('graphe',.3,.7,.6,.7)],'uc-L08-cryoscopie':[('courbe',.4,.7,.8,.7)]}
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,420):
        for sid,L in G.items():
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs); pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box()
            for nm,x0,y0,x1,y1 in L:
                if x0 is None: continue
                pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); run(pg,700); a=pg.evaluate(VAL)
                P=lambda u,v:(b['x']+u*b['width'],b['y']+v*b['height'])
                pg.mouse.move(*P(x0,y0)); cur=pg.evaluate("document.querySelector('.simhost canvas').style.cursor"); pg.mouse.down(); run(pg,900)
                if x1 is not None: pg.mouse.move(*P(x1,y1),steps=4); run(pg,300)
                m=pg.evaluate(VAL); pg.mouse.up(); run(pg,300); e=pg.evaluate(VAL); run(pg,9000,150); z=pg.evaluate(VAL)
                pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); run(pg,1000); r=pg.evaluate(VAL)
                print(w,sid[3:],nm,'curseur',cur,'| avant',a,'| après',e,'| démo arrêtée',e==z,'| relancée',r==a,errs[:2],flush=True)
            cx.close()
    br.close()
