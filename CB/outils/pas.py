"""Titres de la démo avec un pas de 16,7 ms et de 50 ms (et 100 ms) : même suite de titres ? + chaque liquide a son titre dans toutes les séries."""
import sys,re
from lib import *
SET=[l for l in open('operations.py') if l.startswith('SET=')][0]; exec(SET)
JS="""([T,dt])=>{const out=[]; let t=0; while(t<T){ window.__S.step(dt); t+=dt; const V=window.__V, X=V.cur.length>3?V.cur:V.last; const h=X.filter(x=>x.y0>10&&x.y0<48&&x.a>.2&&x.x0<440&&x.t!=='O'&&x.t!=='H').map(x=>x.t).join(' ').trim(), s=X.filter(x=>x.y0>=48&&x.y0<82).map(x=>x.t).join(' '); if(!out.length||out[out.length-1][1]!==h) out.push([t/1000,h,s]); } return out}"""
def g(h): return re.sub(r'−?[\d  ]+(,\d+)?','#',h)
def suite(L,T):
    """titres stables (≥ 0,3 s) dans l'ordre"""
    o=[]
    for i,(t,h,s) in enumerate(L):
        d=(L[i+1][0] if i+1<len(L) else T)-t
        if d>=.45: o.append((round(t,2),h,round(d,2)))
    return o
with sync_playwright() as p:
    br=p.chromium.launch(); bad=0
    D={'uc-c03-charge-formelle':64,'uc-c03-moment-dipolaire':64,'uc-c03-pourcentage-ionique':24,'uc-c04-clausius-clapeyron':38,'uc-c04-forces-ebullition':112,'uc-c04-tension-superficielle':50,'uc-c04-types-solides':92}
    for sid,T in D.items():
        R={}
        for dt in (1000/60,50,100):
            cx,pg=open_page(br,sid,538); L=pg.evaluate(JS,[T*1000,dt]); R[dt]=suite(L,T); cx.close()
        k=[[h for _,h,_ in R[d]] for d in R]; ok=k[0][:-1]==k[1][:len(k[0])-1]; ok2=k[0][:-1]==k[2][:len(k[0])-1]; print(sid,'titres stables',[len(x) for x in k],'16,7 = 50 ms',ok,'· = 100 ms',ok2,'· plus court',min(d for _,_,d in R[1000/60][:-1]),'s'); 
        if not ok:
            for a,b in zip(R[1000/60],R[50]):
                if a[1]!=b[1]: print('   ',a,'≠',b); break
        if len(sys.argv)>1: [print('   ',*x) for x in R[1000/60]]
    # ébullition : un titre par liquide, dans toutes les séries
    for dt in (1000/60,50,100):
        for sel in ([[1,0]],[[1,1]],[[1,2]],[[1,3]],[[0,1]],[[0,2]],[[0,3]],[[0,4]]):
            cx,pg=open_page(br,'uc-c04-forces-ebullition',538); pg.evaluate(SET,sel); L=pg.evaluate(JS,[13500,dt]); T=[(t,h) for t,h,_ in L if ' bout à ' in h and h.split(' ')[0] not in ('non','oui') and not h.startswith(('non','oui'))]
            dur=[ (L[i+1][0]-t) for i,(t,h,s) in enumerate(L[:-1]) if (t,h) in T]; n={0:4,1:4,2:3 if 0 else 8,3:8,4:4}[sel[0][1]] if sel[0][0]==0 else 4
            V=[float(re.search(r'à +(−?[\d,]+)',h)[1].replace('−','-').replace(',','.')) for _,h in T]
            ok=len(T)==n and V==sorted(V); bad+=not ok; print(f'{dt:5.1f} ms',sel,len(T),'/',n,'OK' if ok else 'MANQUE '+str(T),'pause min',round(min(dur),2) if dur else None); cx.close()
    print('écarts',bad); br.close()
