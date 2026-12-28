"""toute la démo, par pas de 0,4 s : textes hors cadre, trop petits, qui se chevauchent ; valeurs affichées qui se contredisent (Q et K)"""
import sys,re
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    WS=[(int(z.rstrip('s')),z.endswith('s')) for z in (sys.argv[2] if len(sys.argv)>2 else '360,375,390,420,538,1280,538s').split(',')]
    for w,st in WS:
        for sid in (sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pb={}
            for i in range(176):
                run(pg,400,40); s=pg.evaluate(STATE)
                for x in analyse(s):
                    if re.search(r'« (Br|O|H|B|Os|Hg|[1-3RS]) » / « (Br|O|H|B|Os|Hg|[1-3RS]) »',x): continue
                    pb.setdefault(re.sub(r' (à )?x=?.*','',re.sub(r'\(\d+×\d+\)','',x)),[]).append((round(.3+.4*(i+1),1),x))
            print(w,'studio' if st else '',sid,'erreurs',errs[:2],s['nan'][:2],s['bad'][:2],flush=True)
            for k,v in pb.items(): print('    ',len(v),'×',v[0][0],'s',v[0][1][:170],flush=True)
            cx.close()
    br.close()
