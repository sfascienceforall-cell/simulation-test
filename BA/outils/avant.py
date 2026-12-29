"""version d'origine : canevas à 538 et 360 px, page entière à 1280 px"""
from lib import *; from sheet import sheet
O='/home/claude/vague7/BA/avant/'
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for sid in IDS:
        for w in (538,360):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False); pg.wait_for_selector('.simhost canvas'); pg.add_style_tag(content='.nv-bottom{display:none!important}'); pg.wait_for_timeout(1500)
            f=f'{O}{sid}-{w}.png'; shot(pg,f); fs.append(f) if w==538 else None; print(sid,w,errs[:2]); cx.close()
        cx,pg=open_page(br,sid,1280,step=False,hook=False); pg.wait_for_timeout(1200); pg.screenshot(path=f'{O}{sid}-page-1280.png',full_page=True); cx.close()
    br.close(); sheet(fs,O+'planche-avant.png',3)
