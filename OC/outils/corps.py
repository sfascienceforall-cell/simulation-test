"""corps.py <largeurs> : plus petit corps (px réels) de la phrase du titre, sur la démo et toutes les options"""
import sys
from lib import *
O={'configuration-electronique':None,'tendances-periodiques':'select','nomenclature-organique':'select','isomerie-constitution':None}
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in [int(x) for x in sys.argv[1].split(',')]:
        for sid in IDS:
            cx,pg=open_page(br,sid,w); m={}
            def voir():
                s=pg.evaluate(STATE); z=min(1,s['w']/335)
                for t in s['texts']:
                    if 48*z<t['ym']<84*z and len(t['t'])>4 and t['a']>.9: m[t['t']]=min(m.get(t['t'],99),round(t['fs'],1))
            for k in range(64): run(pg,500,50); voir()
            for v in (pg.evaluate("()=>[...document.querySelector('.simhost select').options].map(o=>o.value)") if O[sid] else []):
                pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",v)
                for k in range(16): run(pg,1000,100); voir()
            if sid.startswith('conf'):
                for Z in range(1,37):
                    pg.evaluate("v=>{const r=document.querySelector('.simhost input[type=range]');r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}",Z)
                    for k in range(10): run(pg,900,100); voir()
            b=sorted(m.items(),key=lambda q:q[1]); print(w,sid,len(m),'phrases, plus petites :',[q for q in b if q[1]<11.95][:8] or b[0]); cx.close()
    br.close()
