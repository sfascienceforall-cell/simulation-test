"""durée de chaque message du bandeau (60 images/s) sur toute la démo, puis de chaque étiquette de la scène (y de 84 à 400, 4 lettres au moins, opacité > 0,5 ;
les nombres qui défilent sont remplacés par #) : rythme.py [ids] [largeur] [ms par image] ; « COURT » = moins de 1 s"""
import sys
from lib import *
DUR={'aromaticite':31.5,'effets-electroniques':30.5,'conformations':26,'substitution-elimination':32.5,'carbonyles-derives':30}
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS; w=int(sys.argv[2]) if len(sys.argv)>2 else 538; MS=float(sys.argv[3]) if len(sys.argv)>3 else 1000/60
J=r"""([n,ms])=>{const V=window.__V,o=[];for(let i=0;i<n;i++){__S.step(ms);const T=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.3&&t.y1<84);const L={};T.forEach(t=>{const k=t.ym<46?'A':'B';L[k]=(L[k]||'')+t.t});const z=V.cw?1:1;const E=(V.cur.length>3?V.cur:V.last).filter(t=>t.a>.5&&t.y0>=84&&t.ym<400);const G={};E.forEach(t=>{const k=Math.round(t.ym/7);(G[k]=G[k]||[]).push(t)});const R=[];for(const k in G){G[k].sort((a,b)=>a.x0-b.x0);let c=null;G[k].forEach(t=>{if(c&&t.x0-c.x<9&&t.x0-c.x>-4){c.s+=t.t;c.x=t.x1}else{c={s:t.t,x:t.x1};R.push(c)}})}o.push([L.A||'',L.B||'',R.map(c=>c.s)])}return o}"""
import re
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        cx,pg=open_page(br,sid,w); t=.3; R=[[],[]]; ET={}; FIN=[]
        while t<DUR[sid]:
            for a in pg.evaluate(J,[60,MS]):
                t+=MS/1000
                ici=set(re.sub(r'[−-]?\d+(,\d+)?','#',s) if not s.strip().endswith('pm') or '···' in s else s for s in a[2]); ici={s for s in ici if len(re.sub(r'[^A-Za-zÀ-ÿα-ωΑ-Ω#]','',s))>=4 or 'pm' in s}
                for s in ici: ET.setdefault(s,[t-MS/1000,t]); ET[s][1]=t
                for s in list(ET):
                    if s not in ici and t-ET[s][1]>.05: FIN.append((s,*ET.pop(s)))
                for i in (0,1):
                    x=re.sub(r'(pH|mol d’alcool :|formé :|transformé :|pKa =|10|−|= ) ?−?\d+(,\d+)?( ?%)?','#',a[i]) if ('ionisé' in a[i] or 'formé' in a[i] or 'mol d' in a[i] or 'A⁻' in a[i] or '[A' in a[i]) else a[i]
                    if R[i] and R[i][-1][0]==x: R[i][-1][2]=t
                    else: R[i].append([x,t,t])
        print('==',sid)
        for i in (0,1):
            for x,a,b in R[i][:-1]:
                f='  <<< COURT' if b-a<1.0 else ''
                if i==0 or f: print('  ','AB'[i],f'{a:5.1f} → {b:5.1f}  ({b-a:4.1f} s)',x[:80],f,flush=True)
        print('   scène :')
        for s,a,b in sorted(FIN,key=lambda z:z[1]): print('     ',f'{a:5.1f} → {b:5.1f}  ({b-a:4.2f} s)',s[:70],'  <<< COURT' if b-a<1.0 else '',flush=True)
        cx.close()
    br.close()
