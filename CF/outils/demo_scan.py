"""toute la démo, par pas de 0,4 s : textes hors cadre, trop petits, qui se chevauchent ; valeurs affichées qui se contredisent (Q et K)"""
import sys,re
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,st in ((360,False),(390,False),(420,False),(538,False),(1280,False),(538,True)):
        for sid in (sys.argv[1].split(',') if len(sys.argv)>1 else IDS):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pb={}
            for i in range(104):
                run(pg,400,40); s=pg.evaluate(STATE)
                for x in analyse(s):
                    if re.search(r'« (\d?[+−]) » / « (\d?[+−]) »',x): continue
                    pb.setdefault(re.sub(r' (à )?x=?.*','',re.sub(r'\(\d+×\d+\)','',x)),[]).append((round(.3+.4*(i+1),1),x))
            print(w,'studio' if st else '',sid,'erreurs',errs[:2],s['nan'][:2],s['bad'][:2],flush=True)
            for k,v in pb.items(): print('    ',len(v),'×',v[0][0],'s',v[0][1][:170],flush=True)
            cx.close()
    br.close()
