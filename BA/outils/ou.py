"""ou.py <id> <largeur> <texte> : démo entière, instants où ce texte est recouvert, et image du premier"""
import sys; _a=sys.argv; sys.argv=['x','538']; from occl0 import H2, etat; from lib import *; sys.argv=_a
sid,w,tx=sys.argv[1],int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,sid,w,hook=False); pg.evaluate(H2); t=0; n=0; from inter import BTN; pg.evaluate(BTN,'Relancer')
    while t<32:
        run(pg,384,48); t+=.384; s=etat(pg)
        for q in s['T']:
            if q['t']==tx and (q['cov']>.06 or q.get('win',0)>.15): print(round(t,1),tx,round(q['cov'],2),round(q['win'],2),round(q['x0']),round(q['y0'])); n+=1; (shot(pg,'/tmp/ba/ou.png') if n==1 else 0)
    br.close()
