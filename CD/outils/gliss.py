"""Chaque geste du canevas : change-t-il la commande et arrête-t-il la démo ? (horloge pas à pas) ; puis « Relancer la démo » depuis ce réglage."""
from lib import *
_v=__import__('inter',fromlist=['x']) if False else None
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''}).join(' | ')"
G={'uc-c06-complexation':[('burette',.25,.27,None,None),('étiquette burette',.33,.27,None,None),('graphe',.3,.85,.7,.8)],'uc-c06-ice-kc-kp':[('trait Kc',.75,.265,.75,.4)],'uc-c06-precipitation':[('échelle Q',.4,.929,.85,.929),('bécher',.12,.55,None,None)],
'uc-c06-solubilite-ph':[('graphe',.8,.8,.3,.8)],'uc-c06-vant-hoff':[('graphe',.8,.75,.25,.75)],'uc-L12-dilution-particules':[('graphe',.2,.85,.5,.85)],'uc-L12-echelle-ph':[('échelle',.5,.697,.2,.697),('citron',.231,.58,None,None),('sang',.62,.58,None,None)]}
with sync_playwright() as p:
    br=p.chromium.launch()
    import sys as _s
    for w in ([int(x) for x in _s.argv[1].split(",")] if len(_s.argv)>1 else (538,420)):
        for sid,L in G.items():
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs); pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box()
            for nm,x0,y0,x1,y1 in L:
                pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); run(pg,700); a=pg.evaluate(VAL)
                P=lambda u,v:(b['x']+u*b['width'],b['y']+v*b['height'])
                pg.mouse.move(*P(x0,y0)); cur=pg.evaluate("document.querySelector('.simhost canvas').style.cursor"); pg.mouse.down(); run(pg,900)
                if x1 is not None: pg.mouse.move(*P(x1,y1),steps=4); run(pg,300)
                m=pg.evaluate(VAL); pg.mouse.up(); run(pg,300); e=pg.evaluate(VAL); run(pg,9000,150); z=pg.evaluate(VAL)
                pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); run(pg,1000); r=pg.evaluate(VAL)
                print(w,sid[3:],nm,'curseur',cur,'| avant',a,'| après',e,'| démo arrêtée',e==z,'| relancée',r==a,errs[:2],flush=True)
            cx.close()
    br.close()
