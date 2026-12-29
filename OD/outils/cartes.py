"""cartes « à retenir » et « pièges » de proprietes-colligatives, au repos et au survol, avant (2a76061) et après"""
import subprocess
from lib import *
orig=subprocess.run(['git','-C','/home/claude/sim-v7-OD','show','2a76061:chimie/proprietes-colligatives/index.html'],capture_output=True,text=True).stdout
P=['display','cursor','transform','borderTopColor','borderRightColor','borderLeftColor','borderLeftWidth','padding','backgroundColor','color','fontSize','lineHeight','rowGap','marginTop']
with sync_playwright() as p:
    br=p.chromium.launch(); R=[]
    for k in (0,1):
        cx=br.new_context(viewport={'width':1280,'height':900}); pg=cx.new_page(); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
        if not k: pg.route('**/chimie/proprietes-colligatives/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body=orig))
        pg.goto(BASE+'proprietes-colligatives/',wait_until='load'); pg.wait_for_timeout(800); o={}
        for c in ('keep','trap'):
            e=pg.locator('section.card.'+c); e.scroll_into_view_if_needed()
            for h in (0,1):
                if h: e.hover()
                else: pg.mouse.move(2,2)
                pg.wait_for_timeout(400); o[c,h]=e.evaluate('(e,P)=>{const s=getComputedStyle(e);return [...P.map(k=>s[k]),Math.round(e.offsetHeight)]}',P)
        R.append(o); cx.close()
    br.close()
for k in R[0]: print(k,'identique' if R[0][k]==R[1][k] else [(n,a,b) for n,a,b in zip(P+['hauteur'],R[0][k],R[1][k]) if a!=b],R[1][k][5])
