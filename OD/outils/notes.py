"""note affichée pendant chaque palier : parcours, puis boutons Refroidir et Détendre ; et lectures de la page"""
from lib import *
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}"""
BTN="t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()"
NT="()=>document.querySelectorAll('.simhost .note')[0].innerText"
def tit(pg): return ''.join(t['t'] for t in pg.evaluate(STATE)['texts'] if t['ym']<48)
def suit(pg,n):
    vu=[]
    for _ in range(n):
        run(pg,300); k=(tit(pg),pg.evaluate(NT))
        if not vu or vu[-1]!=k: vu.append(k)
    for k in vu: print('   ',k[0],'|',k[1])
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,'diagramme-phases',538)
    for r in ('e2','e3','c1','c3','c5'): print(r); pg.evaluate(SET,[0,r]); suit(pg,38 if r=='c5' else 26)
    for r,b in (('e1','Refroidir'),('c3','Détendre')): pg.evaluate(SET,[0,r]); run(pg,12000); print(r,b); pg.evaluate(BTN,b); suit(pg,40)
    cx.close(); cx,pg=open_page(br,'proprietes-colligatives',538); print('urée C = 0'); pg.evaluate(SET,[0,'uree']); pg.evaluate(SET,[1,0]); suit(pg,20); br.close()
