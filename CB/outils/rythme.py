"""Chronologie du bandeau pendant la démo : texte principal (chiffres masqués pendant une variation), instant d'apparition, durée."""
import sys, re
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid,T in (('uc-c03-charge-formelle',50),('uc-c03-moment-dipolaire',34),('uc-c03-pourcentage-ionique',30),('uc-c04-clausius-clapeyron',38),('uc-c04-forces-ebullition',36),('uc-c04-tension-superficielle',50),('uc-c04-types-solides',42)):
        errs=[]; cx,pg=open_page(br,sid,538,errs=errs); t=.3; seq=[]
        while t<T:
            run(pg,200,50); t+=.2; tx=pg.evaluate(STATE)['texts']; h=' '.join(x['t'] for x in tx if 10<x['y0']<48 and x['x0']<440).strip(); s=' '.join(x['t'] for x in tx if 50<x['y0']<82)
            if not seq or seq[-1][1]!=h: seq.append([t,h,s])
        print('==',sid,errs[:2])
        out=[]
        for i,(a,h,s) in enumerate(seq):
            d=(seq[i+1][0] if i+1<len(seq) else T)-a
            if d<.45 and out and out[-1][3]: out[-1][1]=h; out[-1][2]+=d; continue
            out.append([a,h,d,d<.45,s])
        for a,h,d,v,s in out: print(f"  {a:5.1f} s  {d:4.1f} s {'(varie) ' if v else ''}| {h}  ·  {s[:90]}")
        cx.close()
    br.close()
