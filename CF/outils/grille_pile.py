"""Mêmes contrôles que images.py, sur une grille de réglages manuels (hors démo)."""
import sys,itertools,random
import images as I
from lib import *
SETR="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}"
SETS="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('select'); e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}"
SEG="([i,j])=>{document.querySelectorAll('.simhost .ctl')[i].querySelectorAll('.seg button')[j].click()}"
BTN="t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"
random.seed(5); tot=0
def fin(nm,errs):
    global tot
    print(nm,dict(I.seen),'| écarts',len(I.bad),errs[:2],flush=True); [print('    ',k,v[0]) for k,v in list(I.bad.items())[:12]]; tot+=len(I.bad)
def lire(pg,sid,lab,js=None):
    T,ro,nt=pg.evaluate(I.JOIN); [I.ligne(x,lab) for x in T]; I.croise(sid,T,ro,nt,lab); return T,ro,nt
with sync_playwright() as p:
    br=p.chromium.launch()
    TOUT=len(sys.argv)<2
    # pile : 36 associations, concentrations, températures et usures au hasard
    sid=IDS[1]; I.bad={}; I.seen.clear(); errs=[]; cx,pg=open_page(br,sid,538,errs=errs); M=['Zn','Fe','Ni','Pb','Cu','Ag']; n=0
    for a,c in itertools.product(M,M):
        pg.evaluate(SETS,[0,a]); pg.evaluate(SETS,[1,c])
        for j in range(4):
            la,lc=(0,0) if j==0 else (round(random.uniform(-4,.5),1),round(random.uniform(-4,.5),1)); pg.evaluate(SETR,[2,la]); pg.evaluate(SETR,[3,lc]); pg.evaluate(SETR,[5,25 if j<2 else random.randrange(0,61,5)])
            sg=lambda l: float('%.1e'%10**l); I.START.clear(); I.START.update(c0=sg(lc),i=-1,h0=0)
            for u in (0,random.randint(5,95),50,99,100):
                pg.evaluate(SETR,[4,u]); run(pg,50); n+=1; T0,r0,_=pg.evaluate(I.JOIN)
                if u==0:
                    I.START['h0']=I.num(r0[2].replace(' V',''))
                    if I.START['h0']<0: I.START.update(c0=sg(la),i=0)
                T,ro,nt=lire(pg,sid,(a,c,la,lc,u)); J=' '.join(T); lk=I.re.search(r'/ ?0,\d+ = ([−\d,]+)',J.replace('\u202f',' ').replace(' / ','/ '))
                if u==100 and a!=c and lk and lk[1]!=ro[4].replace('\u202f',''): I.bad[('log K lecture',lk[1]+' / '+ro[4])]=[(a,c,la,lc,u)]
    fin(f'pile {n} états',errs)
    pg.evaluate(SETS,[0,'Cu']); pg.evaluate(SETS,[1,'Ag']); pg.evaluate(SETR,[5,25]); pg.evaluate(SETR,[4,100]); run(pg,50); print('   Cu/Ag :',[x for x in pg.evaluate(I.JOIN)[0] if 'log K' in x],pg.evaluate(I.JOIN)[1]); cx.close()
    br.close()
print('TOTAL',tot)
