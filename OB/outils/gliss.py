"""gestes du canevas : la commande change-t-elle, la démo s'arrête-t-elle ? puis Relancer depuis ce réglage"""
from lib import *
VAL="()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''}).join(' | ')+' || '+[...document.querySelectorAll('.read .ro b')].map(b=>b.innerText).join(' ; ')"
REL="()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"
G={'uc-c08-equilibrage-redox':[('scène',.5,.4,None,None),('frise',.1,.96,.9,.96)],'uc-c08-nernst-deltag':[('graphe',.3,.85,.8,.85),('bécher gauche',.12,.45,.12,.38),('bécher droit',.88,.42,.88,.5)],
'uc-c08-dosage-redox':[('burette',.22,.25,None,None),('graphe',.3,.85,.7,.85)],'uc-c08-potentiel-membrane':[('canal Na',.5,.38,None,None),('canal K',.2,.38,None,None),('ligne EK',.4,None,.4,None)]}
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,420):
        for sid,L in G.items():
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs); pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box()
            for nm,x0,y0,x1,y1 in L:
                pg.evaluate(REL); run(pg,9500 if y0 is None else 700)
                if y0 is None: pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Goldman/.test(b.innerText)).click()"); run(pg,3000); y0=(418+44+(82+91.8)/190*(180-60))/620+.001; y1=y0-.03
                a=pg.evaluate(VAL); P=lambda u,v:(b['x']+u*b['width'],b['y']+v*b['height'])
                pg.mouse.move(*P(x0,y0)); cur=pg.evaluate("document.querySelector('.simhost canvas').style.cursor"); pg.mouse.down(); run(pg,300)
                if x1 is not None: pg.mouse.move(*P(x1,y1),steps=4); run(pg,300)
                pg.mouse.up(); run(pg,300); e=pg.evaluate(VAL); run(pg,9000,150); z=pg.evaluate(VAL); pg.evaluate(REL); run(pg,1000); r=pg.evaluate(VAL)
                print(w,sid[7:],nm,'| curseur',cur,'\n    avant ',a,'\n    après ',e,'\n    +9 s  ',z,'\n    relancée',r,errs[:2],flush=True)
            cx.close()
    br.close()
