"""pages entières : pages.py <dossier de sortie> <largeurs> [ids]"""
import sys
from lib import *
out=sys.argv[1]; ws=[int(x) for x in sys.argv[2].split(',')]; ids=sys.argv[3].split(',') if len(sys.argv)>3 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        for w in ws:
            errs=[]; cx=br.new_context(viewport={'width':w,'height':900}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS)); pg.route('https://fonts.gstatic.com/**', lambda r: r.abort())
            pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_timeout(1500); pg.add_style_tag(content='.nv-bottom{display:none!important}')
            pg.screenshot(path=f'{out}/{sid}-page-{w}.png',full_page=True); print(sid,w,errs,pg.evaluate('[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight]'),flush=True); cx.close()
    br.close()
