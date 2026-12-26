"""Géométrie, image par image : loupe du dosage (écart mini entre ions, dépassement du disque) et électrons de l'équilibrage pendant le passage. Le script de la page est instrumenté à la volée."""
import sys
from lib import *
W=[int(x) for x in sys.argv[1].split(',')]
def inst(route):
    b=route.fetch().text()
    a='st.mem = M2; st.E = E;'; assert b.count(a)==1; b=b.replace(a,a+' window.__L = {x:x, y:y, r:r, E:E.map(function(o){ return {id:o.id, g:o.g, al:o.al == null ? 1 : o.al, x:o.x, y:o.y, c:o.c}; })};')
    a='st.it = N2; st.fresh = false;'; assert b.count(a)==1; b=b.replace(a,a+' window.__R = Object.keys(N2).map(function(q){ var o = N2[q]; return {id:o.id, k:q, x:o.x, y:o.y, r:o.id === "e" ? ERA.e * o.u : 0, d:SPC[o.id].s.map(function(a){ var q = SPC[o.id]; return [(a[1] - q.cx) * o.u, (a[2] - q.cy) * o.u, ERA[a[0]] * o.u]; }), v:!!o.z.vide, g:o.z.gone || 0, t:!!o.z.fix}; });')
    route.fulfill(body=b,content_type='text/javascript')
G="""()=>{const L=window.__L;if(!L)return null;let m=1e9,w='',o=-1e9;const E=L.E;for(let i=0;i<E.length;i++){for(const a of E[i].c){const d=Math.hypot(E[i].x+a[0]-L.x,E[i].y+a[1]-L.y)+a[2]-L.r;if(d>o)o=d;}for(let j=i+1;j<E.length;j++){if(E[i].g&&E[i].g===E[j].g)continue;for(const a of E[i].c)for(const b of E[j].c){const g=Math.hypot(E[i].x+a[0]-E[j].x-b[0],E[i].y+a[1]-E[j].y-b[1])-a[2]-b[2];if(g<m){m=g;w=E[i].id+'/'+E[j].id}}}}return [m,w,o]}"""
R="""()=>{const E=(window.__R||[]).filter(o=>o.id==='e'&&!o.v&&o.g<.5&&o.t);let m=1e9;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)m=Math.min(m,Math.hypot(E[i].x-E[j].x,E[i].y-E[j].y)-E[i].r-E[j].r);const A=(window.__R||[]).filter(o=>o.id!=='e');let n=1e9,w='';for(const e of E)for(const o of A)for(const d of o.d){const g=Math.hypot(e.x-o.x-d[0],e.y-o.y-d[1])-e.r-d[2];if(g<n){n=g;w=o.id}}return E.length>1?[m,n,w]:null}"""
LOOP="""([n,js])=>{const f=eval(js),o=[];for(let i=0;i<n;i++){__S.step(1000/60);o.push(f())}return o}"""
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in W:
        for sid,js,dur in (((IDS[2],G,41),(IDS[0],R,42)) if len(sys.argv)<3 else ((IDS[0],R,42),)):
            cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.route('**/sims-08.js*',inst); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.add_init_script(STEP); pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(250); t=0; res=[]
            while t<dur:
                for q in pg.evaluate(LOOP,[60,js]): t+=1/60; res.append((round(t,2),q))
            if js is G:
                res=[(t,q) for t,q in res if q]; lo=sorted(res,key=lambda z:z[1][0])[:3]; print(w,'loupe dosage : écart mini',[(t,round(q[0],2),q[1]) for t,q in lo],'| images < 1,5 px :',sum(q[0]<1.5 for _,q in res),'/',len(res),'| dépassement maxi du disque',round(max(q[2] for _,q in res),2))
            else:
                z=[(t,q) for t,q in res if q is not None]; print(w,'électrons : écart entre eux',[(t,round(q[0],2)) for t,q in sorted(z,key=lambda a:a[1][0])[:3]],'| avec une autre espèce',[(t,round(q[1],2),q[2]) for t,q in sorted(z,key=lambda a:a[1][1])[:3]],'| images < 0 :',sum(q[0]<0 or q[1]<0 for _,q in z),'/',len(z))
            cx.close()
    br.close()
