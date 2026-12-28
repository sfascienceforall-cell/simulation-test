"""acide aminé : écart (px) entre chaque étiquette et chaque atome, entre étiquettes, et H⁺ en route contre étiquettes, image par image ; geo.py <largeurs[s]> [demo|opts]"""
import sys
from lib import *
src=open('/home/claude/sim-v7-OA/chimie/predominance-pi/scene.js',encoding='utf-8').read()
a='      st.tg = occ.slice();'; assert src.count(a)==1
src=src.replace(a,a+'window.__o={tg:A.m.g.map(function(g,j){var q=st.mem[aa.value+j],o=occ[occ.length-A.m.g.length+j];return [o[0],o[1],o[2],o[3],q[2]]}),fl:occ.slice(0,occ.length-A.m.g.length),pr:pr.map(function(p){return [p.x,p.y,p.r,p.al]}),h:A.m.g.map(function(g,j){var u=st.u[j];if(u<=.03||u>=.9||!st.fu[j])return null;var hh=pr[g[g.length-1]],e=D.ease(u);return [hh.x+st.fu[j][0]*e,hh.y+st.fu[j][1]*e,11]})};')
J="""()=>{const o=window.__o;if(!o)return null;let m=99,tt=0,hm=99;o.tg.forEach((b,i)=>{if(b[4]<.3)return;o.pr.forEach(p=>{if(p[3]<.3)return;const g=Math.hypot(Math.max(0,Math.abs(b[0]-p[0])-b[2]),Math.max(0,Math.abs(b[1]-p[1])-b[3]))-p[2];m=Math.min(m,g)});o.tg.concat(o.fl).forEach((c,j)=>{if(c===b||j===i)return;const x=b[2]+c[2]-Math.abs(b[0]-c[0]),y=b[3]+c[3]-Math.abs(b[1]-c[1]);if(x>0&&y>0)tt=Math.max(tt,Math.min(x,y))});o.h.forEach(h=>{if(h)hm=Math.min(hm,Math.hypot(Math.max(0,Math.abs(b[0]-h[0])-b[2]),Math.max(0,Math.abs(b[1]-h[1])-b[3]))-h[2])})});return [m,tt,hm]}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}"""
mode=sys.argv[2] if len(sys.argv)>2 else 'demo'
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in sys.argv[1].split(','):
        w=int(ww.rstrip('s')); cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page()
        pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS)); pg.route('https://fonts.gstatic.com/**', lambda r: r.abort()); pg.route('**/predominance-pi/scene.js', lambda r: r.fulfill(status=200,content_type='text/javascript; charset=utf-8',body=src))
        pg.add_init_script(STEP); pg.goto(BASE+'predominance-pi/'+('?studio' if ww.endswith('s') else ''),wait_until='load'); pg.wait_for_selector('.simhost canvas'); pg.evaluate('document.fonts.ready.then(()=>1)'); pg.wait_for_timeout(500); pg.evaluate('__S.run(300)')
        L=[]
        if mode=='demo':
            t=.3
            while t<29.5: run(pg,100,50); t+=.1; L.append((round(t,1),)+tuple(pg.evaluate(J)))
        else:
            for q in ('gly','ala','asp','lys'):
                pg.evaluate(SET,[0,q])
                for v in (0,1.5,2.5,3,5,7,9,9.7,10.2,11,14):
                    pg.evaluate(SET,[1,v])
                    for z in range(12): run(pg,250,50); L.append((f'{q} pH {v} +{(z+1)*.25}',)+tuple(pg.evaluate(J)))
        def plages(f):
            o=[]; 
            for r in L:
                if f(r):
                    if o and mode=='demo' and abs(r[0]-o[-1][1])<.15: o[-1][1]=r[0]; o[-1][2]=min(o[-1][2],round(f(r,1),1))
                    else: o.append([r[0],r[0],round(f(r,1),1)])
            return o
        print(ww,len(L),'images ; étiquette sur atome',plages(lambda r,v=0:r[1] if v else r[1]<0)[:12]); print('     étiquettes entre elles',plages(lambda r,v=0:-r[2] if v else r[2]>.5)[:8],'; H⁺ sur étiquette',plages(lambda r,v=0:r[3] if v else r[3]<0)[:8],flush=True); cx.close()
    br.close()
