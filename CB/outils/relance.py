"""1) ébullition : après un choix de l'élève, la série ne change plus pendant 90 s. 2) « Relancer la démo » depuis des réglages quelconques redonne la même chronologie qu'à l'ouverture."""
import random
from inter import *
random.seed(7)
HEAD=lambda pg:' '.join(x['t'] for x in pg.evaluate(STATE)['texts'] if 10<x['y0']<48)
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,'uc-c04-forces-ebullition',538)
    for i,j in ((0,3),(1,1)):
        pg.evaluate(BTN,'Relancer'); run(pg,3000,100); pg.evaluate(SEG,[i,j]); a=pg.evaluate("[...document.querySelectorAll('.seg .on')].map(b=>b.innerText).join()"); run(pg,90000,200); b=pg.evaluate("[...document.querySelectorAll('.seg .on')].map(b=>b.innerText).join()"); print('ébullition',a,'→ 90 s →',b,'OK' if a==b else 'DÉMO TOUJOURS ACTIVE')
    pg.evaluate(BTN,'Relancer'); run(pg,3000,100); pg.evaluate(CHK,3); run(pg,90000,200); print('case tendance →',pg.evaluate("[...document.querySelectorAll('.seg .on')].map(b=>b.innerText).join()")); cx.close()
    for sid in IDS:
        cx,pg=open_page(br,sid,538); ref=[]
        for t in range(12): run(pg,1500,50); ref.append(HEAD(pg))
        ok=0; diff=None
        for k in range(4):
            for c in pg.evaluate(LIST):
                if not c['vis']: continue
                if c['k']=='range': pg.evaluate(SETR,[c['i'],random.uniform(c['min'],c['max'])])
                elif c['k']=='select': pg.evaluate(SETS,[c['i'],random.choice(c['opts'])])
                elif c['k']=='seg': pg.evaluate(SEG,[c['i'],random.randrange(len(c['opts']))])
            run(pg,random.choice((300,4000,9000)),100); pg.evaluate(BTN,'Relancer'); run(pg,300,50); new=[]
            for t in range(12): run(pg,1500,50); new.append(HEAD(pg))
            import re
            g=lambda s:re.sub(r'[\d,−]+','#',s); d=[(a,b) for a,b in zip(ref,new) if g(a)!=g(b)]
            if len(d)<=1: ok+=1
            else: diff=d[:2]
        print(sid,'relances conformes',ok,'/ 4',diff or ''); cx.close()
    br.close()
