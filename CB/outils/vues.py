import sys; sys.path.insert(0,'/home/claude/vague7/CB/outils')
from lib import *; from sheet import sheet
exec([l for l in open('/home/claude/vague7/CB/outils/operations.py') if l.startswith('SET=')][0])
w=int(sys.argv[1]); fs=[]
def go(sid,ts,sets=()):
    cx,pg=open_page(br,sid,w); prev=.3
    for t in ts: run(pg,(t-prev)*1000,50); prev=t; f=f'/home/claude/vague7/CB/v4/{w}-{len(fs)}.png'; shot(pg,f); fs.append(f)
    for l,d in sets:
        pg.evaluate(SET,l); run(pg,d,50); f=f'/home/claude/vague7/CB/v4/{w}-{len(fs)}.png'; shot(pg,f); fs.append(f)
    cx.close()
with sync_playwright() as p:
    br=p.chromium.launch()
    go('uc-c03-charge-formelle',[1.5,5,18.5],[([[0,'clo4'],[1,2]],8000),([[0,'nco'],[1,2]],8000)])
    go('uc-c03-pourcentage-ionique',[14,19],[([[1,1.3]],600),([[0,'kcl']],2500)])
    go('uc-c03-moment-dipolaire',[7,17])
    go('uc-c04-forces-ebullition',[11.5,13],[([[1,0]],12000),([[0,4]],13000),([[0,2]],15000),([[0,3]],12000)])
    go('uc-c04-tension-superficielle',[4.5,18.5,45])
    go('uc-c04-types-solides',[5,14.8],[([[0,'Na']],200),([[0,'MgO']],200)])
    br.close()
sheet(fs,f'/home/claude/vague7/CB/v4/planche-{w}.png',11)
