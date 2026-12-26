"""Étiquettes P_ext et T_éb de Clapeyron : part des réglages où aucune place libre n'est trouvée (courbe, bord ou recouvrement)."""
from inter import *
SRC='/home/claude/sim-v7-CB/universite/chimie/sims-04.js'
def inst(rt):
    t=open(SRC,encoding='utf-8').read(); a="D.T(ctx, lE, bst[1][0], bst[1][1],"; assert t.count(a)==1; rt.fulfill(status=200,content_type='application/javascript',body=t.replace(a,"window.__b=[Math.round(bst[0]),bst[1],bst[2],bxp,yp]; "+a))
exec([l for l in open('operations.py') if l.startswith('SET=')][0])
with sync_playwright() as p:
    br=p.chromium.launch(); n=0; bad=[]; far=[]
    for w in (360,390,420,538,1280):
        cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.route('**/sims-04.js*',inst); pg.add_init_script(HOOK); pg.add_init_script(STEP); pg.goto(BASE+'uc-c04-clausius-clapeyron/',wait_until='load'); pg.wait_for_selector('.simhost canvas'); pg.evaluate('__S.run(300)')
        for l in ('h2o','etoh','meoh','ace','eth','benz'):
            for g in (0,1):
                pg.evaluate(SET,[[0,l],[1,g],[2,30]]); run(pg,1600)
                for P in (10,12,15,20,25,30,40,55,70,85,101.3,120,150,180,203.7,230,260,280,300):
                    pg.evaluate(SET,[[3,P]]); run(pg,50); b=pg.evaluate('window.__b'); n+=1
                    if b[0]>=60: bad.append((w,l,'ln' if g else 'P',P,b[0]))
                    if b[2] and abs(b[2][1]-b[4])>34: far.append((w,l,g,P))
        cx.close()
    print(n,'réglages, sans place libre :',len(bad),bad[:12],'· étiquette à plus de 34 px :',len(far),far[:5]); br.close()
