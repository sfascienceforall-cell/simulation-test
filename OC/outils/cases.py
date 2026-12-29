"""cases.py [largeur] : cases de valeurs à côté du canevas, démo (deux boucles) à 16,7 et 50 ms : part du temps vide, et valeurs jamais en avance sur le titre (isomères) ou sur la carte du bas (tendances) ;
nomenclature : nombre de carbones verts dessinés = nombre écrit dans la pastille"""
import sys, re
from lib import *
W=int(sys.argv[1]) if len(sys.argv)>1 else 538
J=r"""([n,ms])=>{const V=window.__V,o=[];for(let i=0;i<n;i++){if(window.__G)__G.length=0;__S.step(ms);const T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3).sort((a,b)=>a.x0-b.x0),z=Math.min(1,document.querySelector('.simhost canvas').offsetWidth/335);o.push([T.filter(t=>t.ym/z<50).map(t=>t.t).join(''),[...document.querySelectorAll('.simhost .read .ro b')].map(b=>b.innerText),(T.find(t=>/^\d carbones?$/.test(t.t))||{t:''}).t,window.__G?__G.length:0])}return o}"""
GR=r"""()=>{const c=document.querySelector('.simhost canvas').getContext('2d'),g=c.createRadialGradient;window.__G=[];c.createRadialGradient=function(){const q=g.apply(c,arguments),a=q.addColorStop;q.addColorStop=function(o,k){if(Math.abs(o-.42)<1e-6){const m=/(\d+)\D+(\d+)\D+(\d+)/.exec(k);if(m&&k[0]!=='#'&&+m[2]>+m[1]+30&&+m[2]>+m[3]+8)__G.push(k)}return a.call(q,o,k)};return q}}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid,T in (('tendances-periodiques',29.05),('isomerie-constitution',28.75)):
        for ms in (1000/60,50):
            cx,pg=open_page(br,sid,W); pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); R=[]; n=int(2*T*1000/ms)
            while len(R)<n: R+=pg.evaluate(J,[min(120,n-len(R)),ms])
            k=len(R[0][1]); vide=[round(100*sum(r[1][i]=='—' for r in R)/len(R),1) for i in range(k)]; der=[max([0]+[round((j*ms/1000)%T,2) for j,r in enumerate(R) if r[1][i]=='—']) for i in range(k)]; pb=set(); vu=None
            if sid.startswith('iso'):
                att=None
                for j,r in enumerate(R):
                    if r[0].startswith('C4H10 :'): att=None
                    m=re.match(r'(.*) : (?:bout à )?(−?[\d,]+) °C$',r[0])
                    if m: att=(m[1].lower(),m[2]+' °C')
                    if (r[1][0].lower(),r[1][1])!=(att or ('—','—')): pb.add((round(j*ms/1000,2),r[0],tuple(r[1])))
            print(sid,f'{ms:.1f} ms, vide (%)',vide,', dernière image vide (s dans la boucle)',der,', valeurs vues',len({tuple(r[1]) for r in R}),', désaccord avec le titre :',list(pb)[:3]); cx.close()
    for v in ('one','alc','di','aci'):
        cx,pg=open_page(br,'nomenclature-organique',W); pg.evaluate(GR); pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",v); R=pg.evaluate(J,[420,1000/60]); C=[(int(r[2][0]),r[3]) for r in R if r[2] and not (r[2] and '2-éth' in r[0])]
        print('nomenclature',v,'images avec pastille',len(C),', écarts pastille / carbones verts',sum(a!=b for a,b in C),sorted(set(C))); cx.close()
    br.close()
