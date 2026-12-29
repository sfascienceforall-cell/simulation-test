"""Les chromosomes restent-ils dans une cellule ? Le fichier servi est instrumenté à la volée (G.cell, G.tig, G.spz) ; dépassement en px logiques, démo entière puis réglages libres.  dedans.py [largeur]"""
import sys, re; _a=sys.argv; sys.argv=['x']; from cas import agir; from lib import *; sys.argv=_a
w=int(sys.argv[1]) if len(sys.argv)>1 else 538
def js(route):
    t=open('/home/claude/sim-v7-BB/universite/biologie/'+route.request.url.split('/')[-1].split('?')[0],encoding='utf-8').read()
    n=t.count('g.tig = function(ctx, P, w, cols, o){ o = o || {};')+t.count('g.cell = function(ctx, st, A, B, rho, o){')+t.count('g.spz = function(ctx, x, y, a, k, o){'); assert n in (0,3),n
    t=t.replace('g.tig = function(ctx, P, w, cols, o){ o = o || {};','g.tig = function(ctx, P, w, cols, o){ o = o || {}; window.__q && __q.t(ctx, P, w, o);').replace('g.cell = function(ctx, st, A, B, rho, o){','g.cell = function(ctx, st, A, B, rho, o){ window.__q && __q.c(ctx, A, B, rho);').replace('g.spz = function(ctx, x, y, a, k, o){','g.spz = function(ctx, x, y, a, k, o){ window.__q && __q.s(ctx, x, y, k, o);')
    route.fulfill(status=200,content_type='application/javascript',body=t)
Q=r"""()=>{const d=devicePixelRatio, M=c=>{const m=c.getTransform();return p=>[(m.a*p[0]+m.c*p[1]+m.e)/d,(m.b*p[0]+m.d*p[1]+m.f)/d]}, S=c=>{const m=c.getTransform();return Math.hypot(m.a,m.b)/d};
 const q=window.__q={C:[],T:[],c(x,A,B,r){if(x.globalAlpha<.5)return;const f=M(x),s=S(x);q.C.push({a:[...f(A),A[2]*s],b:B?[...f(B),B[2]*s]:null,r:r*s})},s(x,X,Y,k,o){const f=M(x);q.C.push({a:[...f([X,Y]),2.6*k*(o.hd||1)*S(x)],b:null,sp:1})},t(x,P,w){if(x.globalAlpha<.5||P.length<9)return;const f=M(x);q.T.push([P.map(f),w*S(x)/2])},
 fin(){const D=(p,c)=>{let m=Math.hypot(p[0]-c.a[0],p[1]-c.a[1])-c.a[2]; if(c.b){m=Math.min(m,Math.hypot(p[0]-c.b[0],p[1]-c.b[1])-c.b[2]); const u=[c.b[0]-c.a[0],c.b[1]-c.a[1]],L=Math.hypot(...u); if(L>.1){const v=[p[0]-c.a[0],p[1]-c.a[1]],h=(v[0]*u[0]+v[1]*u[1])/L,l=Math.abs(v[0]*u[1]-v[1]*u[0])/L; if(h>0&&h<L&&c.r>c.a[2]*.35) m=Math.min(m,l-Math.min(c.a[2],c.b[2])*.6)}} return m};
  let pire=-99,ou=null; q.T.forEach(([P,h])=>{let best=Math.min(...q.C.map(c=>Math.max(...P.map(p=>D(p,c))))); if(q.C.some(c=>c.sp)) best=Math.min(best,Math.max(...P.map(p=>Math.min(...q.C.map(c=>D(p,c))))));if(best+h>pire){pire=best+h;ou=P[0].map(Math.round)}}); const n=q.C.length; q.C=[];q.T=[]; return n?[Math.round(pire*10)/10,ou]:null}}}"""
LIB={IDS[0]:['0=0;1=0','0=1;2=1;1=0'],IDS[1]:['0=1;1=0;2=0;3=0;4=0;b:Rejouer','0=1;1=1;2=0;b:Rejouer','0=1;1=1;2=1;3=0;b:Rejouer','0=1;1=1;2=1;3=1;b:Rejouer','0=0;1=1;2=1;b:Rejouer'],IDS[3]:['0=x3','0=d2']}
with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for sid in LIB:
        cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.route('https://fonts.g*/**',lambda r:r.abort()); pg.route(re.compile(r'sims-0[89]\.js'),js); pg.add_init_script(STEP); pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(250); pg.evaluate(Q)
        for nom,dur in [('démo',31.5)]+[(a,16 if 'Rej' in a else 14) for a in LIB[sid]]:
            if nom!='démo': agir(pg,nom); (agir(pg,'b:Lecture') if sid==IDS[0] else 0)
            R=[]; V=[]; t=0
            while t<dur:
                pg.evaluate('()=>{__q.C=[];__q.T=[]}'); run(pg,100,50) if False else pg.evaluate('()=>{__S.step(50);__q.C=[];__q.T=[];__S.step(50)}'); t+=.1; r=pg.evaluate('__q.fin()')
                V+=[r[0]] if r and r[1] else []
                if r and r[1] and r[0]>1.2: R.append((round(t,1),*r))
            G=[]; 
            for x in R:
                if G and x[0]-G[-1][1]<.35: G[-1][1]=x[0]; G[-1][2]=max(G[-1][2],x[1]); 
                else: G.append([x[0],x[0],x[1],x[2]])
            assert len(V)>40,('contrôle muet',sid,nom,len(V)); tot+=len(G); print(len(V),'mesures, pire',max(V),'px |',sid[7:22],nom,'dépassements :',[f'{a}-{b} s : {m} px en {o}' for a,b,m,o in G][:8],flush=True)
        cx.close()
    br.close(); print('TOTAL',tot)
