"""vitesse du zoom pendant la démo de la condensation : rayon de la plus grosse bille, toutes les 50 ms"""
import sys
from lib import *; from billes_hook import HB, BL
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,IDS[0],538); pg.evaluate(HB); pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); R=[]
    for i in range(200): run(pg,50,50); L=[b for b in pg.evaluate(BL) if 90<b[1]<345 and b[3]>.5]; R.append(max(b[2] for b in L) if L else 0)
    d=[(abs(R[i+2]/R[i]-1),round(.05*(i+1),2)) for i in range(len(R)-2) if R[i]]; print('plus fortes variations en 100 ms',[(round(100*a),t) for a,t in sorted(d,reverse=True)[:8]]); print(' '.join(f'{r:.0f}' for r in R[90:190:2])); br.close()
