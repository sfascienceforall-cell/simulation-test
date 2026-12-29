"""Un nombre du dessin ou des lectures ne doit pas précéder le titre qui l'annonce : pour chaque nombre décimal d'un titre, premier instant dans le titre et premier instant ailleurs"""
import sys,re; from lib import *
with sync_playwright() as p:
    br=p.chromium.launch(); n=0
    for sid in ([i for i in IDS if sys.argv[1] in i] if len(sys.argv)>1 else IDS):
        for st in (False,True):
            cx,pg=open_page(br,sid,538,studio=st); ti={}; ai={}; t=.3
            while t<32:
                run(pg,100,50); t+=.1; s=pg.evaluate(STATE)
                f=lambda q:set(re.findall(r'(?<![\d,])\d+,\d+(?![\d])',q.replace('\u202f','')))
                for q in s['texts']:
                    if q['a']<.15: continue
                    for v in f(q['t']): (ti if q['ym']<82 else ai).setdefault(v,round(t,1))
                for r in s['ro']:
                    for v in f(r): ai.setdefault(v,round(t,1))
            av=[(v,'ailleurs',ai[v],'titre',ti[v]) for v in ti if v in ai and ai[v]<ti[v]-.15]; n+=len(av); print(sid,'studio' if st else '','nombres des titres',len(ti),'; en avance :',av,flush=True); cx.close()
    br.close(); print('TOTAL',n)
