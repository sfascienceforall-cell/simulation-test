"""python3 shot.py <id> <largeurs> <temps en s, séparés par des virgules> [sortie] [js après ouverture]  → planche des instants (horloge pas à pas)"""
import sys, os
from lib import *; from sheet import sheet
import subprocess
sid=sys.argv[1]; ws=[int(x) for x in sys.argv[2].split(',')]; ts=[float(x) for x in sys.argv[3].split(',')]; out=sys.argv[4] if len(sys.argv)>4 else '/tmp/bb/s.png'; js=sys.argv[5] if len(sys.argv)>5 else ''
studio='studio' in out
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for w in ws:
        errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=1.0,studio=studio); hide=pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar,nav[class*=tab],[class*=mobnav],[class*=bottomnav],[class*=sfa-dock]{display:none!important}')
        if js: pg.evaluate(js)
        prev=0.3
        for t in ts:
            if t>prev: run(pg,(t-prev)*1000,50); prev=t
            f=f'/tmp/bb/s-{sid}-{w}-{t}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE)
            for x in dict.fromkeys(analyse(s)): print(w,t,x)
            if s['bad'] or s['nan']: print('BAD',s['bad'][:3],s['nan'][:3])
        print(w,'h',s['h'],'ro',s['ro'],'err',errs[:3]); cx.close()
    br.close()
sheet(fs,out,max(1,min(len(fs),int(os.environ.get('COLS','4')))))
