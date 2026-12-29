"""Textes posés sur un trait, une courbe ou un objet (fond non uniforme sous le texte, liseré compris) : python3 surobjet.py <largeurs> [ids|-] [seuil]
   Démo entière, puis les réglages de vues.py. Le fond d'une carte est uni ; quadrillage léger et bandes pâles ne comptent pas (écart de gris > 38)."""
import sys, re
_a=sys.argv; sys.argv=['x','538','aucune','demo']; from occl0 import H2, etat; from inter import BTN; from lib import *; import balaie as B; sys.argv=_a
if __name__=='__main__':
    ws=[int(x) for x in sys.argv[1].split(',')]; ids=[i for i in IDS if len(sys.argv)<3 or sys.argv[2]=='-' or any(k in i for k in sys.argv[2].split(','))]; seuil=float(sys.argv[3]) if len(sys.argv)>3 else .1
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            for w in ws:
                cx,pg=open_page(br,sid,w,hook=False); pg.evaluate(H2); pg.evaluate(BTN,'Relancer'); pb={}
                for i in range(int(B.DUR[sid]/.4)):
                    run(pg,384,48)
                    for t in etat(pg)['T']:
                        if t['al']>=.4 and t['bg']>seuil: pb.setdefault(re.sub(r'[\d,.\u202f]+','#',t['t']),[]).append((round(.4*(i+1),1),t['t'],round(t['bg'],2),round(t['x0']),round(t['y0'])))
                print('==',sid,w,len(pb)); [print('   ',len(v),'×',max(v,key=lambda z:z[2])) for v in sorted(pb.values(),key=lambda v:-len(v))[:14]]; cx.close()
        br.close()
