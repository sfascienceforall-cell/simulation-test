"""l'anneau coupé image par image : film.py <largeur> <type> <n> <liaison> <sortie> [demo t]"""
import sys; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; from sheet import sheet; sys.argv=_a
w,ty,n,i=map(int,_a[1:5]); out=_a[5]; fs=[]
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,IDS[0],w); L=pg.evaluate(LIST); cwd=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,cwd))
    if len(_a)>6: run(pg,float(_a[6])*1000-300)
    else: agir(pg,f'0={ty};1={n};2=1;@4200',L)
    f='/tmp/ba/f0.png'; shot(pg,f); fs.append(f); cw=(W-52)/n; pg.evaluate(CL,([26+cw*(i+1),430] if n<=12 else [W/2-2,160])+[None,None])
    for k in range(1,11): run(pg,300); f=f'/tmp/ba/f{k}.png'; shot(pg,f); fs.append(f)
    br.close()
sheet(fs,out,11)
