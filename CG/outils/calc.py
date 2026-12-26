"""lignes de calcul de l'indice d'iode lues à l'écran, refaites avec les nombres écrits, pour chaque graisse et trois mélanges ; accord titre / flacon / lecture / IV exact"""
import re
from lib import *
JO=r"""()=>{const V=window.__V,T=V.cur.length>3?V.cur:V.last,L=[];let c=null;for(const t of T){if(t.a<.3)continue;if(c&&Math.abs(t.x0-c.x1)<2.6&&Math.abs(t.ym-c.y)<14){c.t+=(t.fs<c.fs*.8?(t.ym<c.y-1?'^':'_'):'')+t.t;c.x1=t.x1}else{c={t:t.t,x1:t.x1,y:t.ym,fs:t.fs};L.push(c)}}return [L.map(q=>q.t),[...document.querySelectorAll('.read .ro b')].map(b=>b.innerText)]}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}"""
n=lambda s: float(s.replace(',','.').replace('−','-'))
MM={'sat':(807.34,0),'ole':(885.45,3),'lin':(879.40,6),'lnc':(873.36,9)}
ko=0
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,'uc-c09-indice-iode',538)
    for cas in ['olive','tournesol','lin','beurre','coco',(40,10,20,30),(0,0,0,100),(100,0,0,0)]:
        if isinstance(cas,str): pg.evaluate(SET,[0,cas]); run(pg,11700,100); f=None
        else:
            for i,v in enumerate(cas): pg.evaluate(SET,[1+i,v])
            av=pg.evaluate("()=>[...document.querySelectorAll('.simhost .ctl')].findIndex(c=>/Avancement/.test(c.innerText))"); pg.evaluate(SET,[av,82]); run(pg,200); f=cas
        T,ro=pg.evaluate(JO); J=' | '.join(T)
        if f is None: f=[int(x) for x in pg.evaluate("()=>[1,2,3,4].map(i=>document.querySelectorAll('.simhost .ctl')[i].querySelector('input').value)")]
        a=re.search(r'libre : ½ × 0,1000 × ([\d,]+) = ([\d,]+) mmol',J); b=re.search(r'fixé : 2,5000 − ([\d,]+) = ([\d,]+) mmol',J); c=re.search(r'indice : ([\d,]+)·10\^?−3 × 253,81 ÷ 0,200 × 100 = ([\d,]+)',J); h=re.search(r'Indice d’iode = (\d+)',J)
        s=sum(f); iv=sum(x/s*100/M*d for x,(M,d) in zip(f,MM.values()))*253.81
        E=[abs(0.05*n(a[1])-n(a[2]))<1e-6, abs(2.5-n(b[1])-n(b[2]))<1e-6, abs(n(c[1])*253.81/0.2/10-n(c[2]))<=.0501, n(h[1])==round(n(c[2])+1e-9), abs(n(c[2])-iv)<.12, a[2]==b[1], b[2]==c[1], abs(n(ro[0].split()[0])-n(c[2]))<.051]
        ko+=E.count(False); print(cas,a[0],'|',b[0],'|',c[0],'|',h[0],'| exact',round(iv,2),'|',ro,'OK' if all(E) else E)
    br.close()
print('écarts',ko)
