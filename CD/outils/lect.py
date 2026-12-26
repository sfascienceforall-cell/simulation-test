"""lectures et note à côté du canevas, au fil de la démo"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid,ts in (('uc-c06-precipitation',(1.5,5,7.5,12,20,28)),('uc-c06-ice-kc-kp',(1.5,6,9.5,11,15,24)),('uc-c06-vant-hoff',(1.5,8,12,20,28)),('uc-L12-echelle-ph',(1.5,9,25,29))):
        errs=[]; cx,pg=open_page(br,sid,538,errs=errs); t=.3
        for x in ts:
            run(pg,(x-t)*1000); t=x; s=pg.evaluate(STATE); T=[q['t'] for q in s['texts']][:3]; print(sid[3:],x,''.join(T),'|',' ; '.join(r.replace('\n',' ') for r in s['ro']),'|',s['nt'].split('||')[0].replace('\n',' ')[:110])
        print(errs[:2]); cx.close()
    # vignette de la précipitation : bécher incliné, solide qui se forme
    cx,pg=open_page(br,'uc-c06-precipitation',1180); run(pg,6900); f='/tmp/_th.png'; shot(pg,f)
    from PIL import Image
    im=Image.open(f).convert('RGB'); w,h=im.size; th=int(w*10/16); im.crop((0,86,w,86+th)).resize((640,400),Image.LANCZOS).save('/home/claude/sim-v7-CD/universite/chimie/thumbs/uc-c06-precipitation.jpg',quality=82); print(im.size); br.close()
