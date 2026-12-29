"""Action de l'élève à un instant quelconque de la démo : l'état obtenu ne doit pas dépendre de l'instant, et rien ne doit rester « ? » ou « — ».
python3 coherence.py [largeur] [studio]"""
import sys,re; _a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
w=int(sys.argv[1]) if len(sys.argv)>1 else 538; st='studio' in sys.argv
TS=[.4,3.6,7,10.4,13.4,16.4,20,22,25.7,28.4]
E0="""([x,y,a,b])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/c.offsetWidth; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{}; E('pointerdown',x,y); if(a!=null)for(let i=1;i<=6;i++)E('pointermove',x+(a-x)*i/6,y+(b-y)*i/6); E('pointerup',a==null?x:a,b==null?y:b)}"""
ACT={ # réglage inhabituel, déterministe
'us-c04-log-qq':[('σ=0,1',lambda p,W:p.evaluate(SETR,[0,.1])),('σ=1',lambda p,W:p.evaluate(SETR,[0,1])),('240',lambda p,W:p.evaluate(SEG,[1,1])),('ln',lambda p,W:p.evaluate(E0,[W-48,111,None,None]))],
'us-c05-regression-moyenne':[('ρ=0',lambda p,W:p.evaluate(SETR,[0,0])),('ρ=1',lambda p,W:p.evaluate(SETR,[0,1])),('5 %',lambda p,W:p.evaluate(SETR,[1,5])),('50 % bas',lambda p,W:(p.evaluate(SETR,[1,50]),p.evaluate(SEG,[2,1]))),('pourquoi bas',lambda p,W:(p.evaluate(SEG,[2,1]),p.evaluate(SEG,[3,1])))],
'us-c05-biais-selection':[('effacer',lambda p,W:p.evaluate(BTN,'Effacer')),('n=10',lambda p,W:p.evaluate(SETR,[1,10])),('syst',lambda p,W:p.evaluate(SETS,[0,'syst'])),('enquêteur',lambda p,W:p.evaluate(E0,[W*.35,372,W-24,372]))],
'us-c08-student-apparie':[('n=6',lambda p,W:p.evaluate(SETR,[3,6])),('ρ=0 baisse 0',lambda p,W:(p.evaluate(SETR,[2,0]),p.evaluate(SETR,[1,0]))),('groupes',lambda p,W:(p.evaluate(SETR,[2,.8]),p.evaluate(SEG,[0,1]))),('alignés',lambda p,W:(p.evaluate(SETR,[2,.8]),p.evaluate(SEG,[0,2])))],
'us-c09-fisher-effectifs-faibles':[('case 0',lambda p,W:p.evaluate(SETR,[1,0])),('traités 0',lambda p,W:(p.evaluate(SETR,[0,0]),p.evaluate(SETR,[1,0]))),('essai observé',lambda p,W:p.evaluate(BTN,'Essai observé')),('mélange',lambda p,W:p.evaluate(BTN,'Refaire'))],
'us-c10-correlation-contre-causalite':[('a=0',lambda p,W:p.evaluate(SETR,[1,0])),('d=0,6',lambda p,W:p.evaluate(SETR,[3,.6])),('strates n=50',lambda p,W:(p.evaluate(SEG,[0,1]),p.evaluate(SETR,[4,50]))),('tirage',lambda p,W:p.evaluate(SEG,[0,2]))]}
ALEA={('us-c05-biais-selection','n=10'),('us-c05-biais-selection','syst'),('us-c05-biais-selection','enquêteur'),('us-c09-fisher-effectifs-faibles','mélange')}
tot=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); W=pg.evaluate("Math.min(600,Math.max(335,document.querySelector('.simhost canvas').offsetWidth))")
        for nom,f in ACT[sid]:
            R={}
            for t in TS:
                pg.evaluate(BTN,'Relancer'); run(pg,t*1000,100)
                f(pg,W); run(pg,200,50); s1=pg.evaluate(STATE); run(pg,3500,100); s=pg.evaluate(STATE)
                X=sorted([(round(q['x0']),round(q['y0']),q['t']) for q in s['texts'] if q['a']>.2],key=lambda q:(q[1],q[0])); tx=' ¦ '.join(q[2] for q in X); ro=' | '.join(s['ro']); ctl=pg.evaluate("[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.type==='checkbox'?i.checked:i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''}).join(',')")
                cle=(ctl,'' if (sid,nom) in ALEA else tx+ro+s['nt'])
                R.setdefault(cle,[]).append((t,tx[:150],ro,ctl))
                if ('—' in ro and nom not in ('traités 0','effacer','n=10','syst')) or ' ? ' in tx.split('¦')[-1] or '= ?' in tx: tot+=1; print('  RESTE',sid,nom,t,ro[:160])
            base=max(R.values(),key=len)
            C=[k[0] for k in R]
            if len(set(C))<len(C): tot+=len(R)-1; print('  DIFFÈRE',sid,nom,len(R),'états'); [print('      ',[q[0] for q in v],v[0][1:]) for v in sorted(R.values(),key=len)[:4]]
        print(w,sid,'vu',len(ACT[sid]),'actions ×',len(TS),'instants',errs[:2],flush=True); cx.close()
    br.close()
print('TOTAL',tot)
