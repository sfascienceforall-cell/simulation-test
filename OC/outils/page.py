"""page.py <sortie> <largeurs> <ids|tout> [attente ms] : page entière (vraie police), hauteur complète"""
import sys; sys.argv=sys.argv
from lib import *
out=sys.argv[1]; ws=[int(x) for x in sys.argv[2].split(',')]; ids=IDS if len(sys.argv)<4 or sys.argv[3]=='tout' else sys.argv[3].split(','); att=int(sys.argv[4]) if len(sys.argv)>4 else 2500
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for w in ws:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False); pg.wait_for_timeout(att); pg.screenshot(path=f'{out}/{sid}-page-{w}.png',full_page=True); print(sid,w,pg.evaluate('[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight]'),errs[:3],flush=True); cx.close()
    br.close()
