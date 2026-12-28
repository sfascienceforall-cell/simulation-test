"""avant.py <sortie> <largeurs> [ids] : page entière avant modification (sans scène)"""
import sys
from lib import *
out=sys.argv[1]; ws=[int(x) for x in sys.argv[2].split(',')]; ids=sys.argv[3].split(',') if len(sys.argv)>3 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for w in ws:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False,wait=False); pg.wait_for_timeout(1200)
            pg.screenshot(path=f'{out}/{sid}-page-{w}.png',full_page=True); print(sid,w,pg.evaluate('[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight]'),errs[:3],flush=True); cx.close()
    br.close()
