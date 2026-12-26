"""v3 : cas signalés. a) pile, 36 associations × concentrations : textes hors carte ou superposés ; b) dosage, petites valeurs ; c) la réponse ne clignote plus ; d) « K⁺ entre » ; e) « rien à ajouter »."""
import sys,itertools,re
from lib import *
from PIL import Image
SETR="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}"
SETS="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('select'); e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}"
SEG="([i,j])=>{document.querySelectorAll('.simhost .ctl')[i].querySelectorAll('.seg button')[j].click()}"
BTN="t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"
TXT="()=>{const V=window.__V,T=V.cur.length>3?V.cur:V.last;return T.filter(t=>t.a>.25).map(t=>t.t).join('')}"
LOOP="([n,js])=>{const f=eval(js),o=[];for(let i=0;i<n;i++){__S.step(1000/60);o.push(f())}return o}"
def pbs(pg): return [x for x in dict.fromkeys(analyse(pg.evaluate(STATE))) if not re.search(r'« (\d?[+−]) » / « (\d?[+−]) »',x)]
quoi=sys.argv[1]; W=[int(x) for x in sys.argv[2].split(',')]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in W:
        errs=[]
        if 'a' in quoi:
            cx,pg=open_page(br,IDS[1],w,errs=errs); n=lab=0; bad={}
            for a,c in itertools.product(('Zn','Fe','Ni','Pb','Cu','Ag'),repeat=2):
                pg.evaluate(SETS,[0,a]); pg.evaluate(SETS,[1,c])
                for la,lc in ((0,0),(-2,0),(0,-2),(-4,.5),(.5,-4)):
                    pg.evaluate(SETR,[2,la]); pg.evaluate(SETR,[3,lc])
                    for u in (0,50,75):
                        pg.evaluate(SETR,[4,u]); run(pg,50); n+=1; lab+='consommé' in pg.evaluate(TXT)
                        for x in pbs(pg): bad.setdefault(re.sub(r'\d+','#',x),[]).append((a,c,la,lc,u,x))
            print(w,'pile',n,'états, étiquette « consommé » affichée',lab,'fois | problèmes',len(bad),errs[:2],flush=True); [print('    ',len(v),v[0]) for v in list(bad.values())[:8]]; cx.close()
        if 'b' in quoi:
            cx,pg=open_page(br,IDS[2],w,errs=errs); bad={}; n=0
            for m in (0,1):
                pg.evaluate(SEG,[0,m])
                for c,v in ((.02,10),(.02,20),(.02,50),(.05,10),(.05,25),(.1,10),(.1,20),(.2,50)):
                    pg.evaluate(SETR,[1,c]); pg.evaluate(SETR,[2,v]); Ve=round(c*v/.1,2)
                    for f in (Ve,round(Ve*1.02,2),Ve*1.4):
                        pg.evaluate(SETR,[3,f]); run(pg,1500); n+=1
                        for x in pbs(pg): bad.setdefault(re.sub(r'\d+','#',x),[]).append((m,c,v,f,x))
            print(w,'dosage',n,'états | problèmes',len(bad),errs[:2],flush=True); [print('    ',len(v),v[0]) for v in list(bad.values())[:8]]; cx.close()
        if 'c' in quoi:
            # démo entière puis robinet ouvert à la main : une fois la réponse donnée, elle reste
            cx,pg=open_page(br,IDS[2],w,errs=errs); J="()=>{const T=(window.__V.cur.length>3?window.__V.cur:window.__V.last).slice(0,12).map(t=>t.t).join('');return [T.slice(0,24),+document.querySelectorAll('.simhost input[type=range]')[2].value]}"
            S=[]; 
            for _ in range(20): S+=pg.evaluate(LOOP,[60,J])
            i0=next(i for i,q in enumerate(S) if q[0].startswith('[Fe2+]0 = 0,1')); per=[round(.3+(i+1)/60,2) for i,q in enumerate(S) if i>i0 and .3+(i+1)/60<19.9 and not q[0].startswith('[Fe2+]0 = 0,1')]
            pg.evaluate(BTN,'Vider'); pg.evaluate(SETR,[3,18.5]); run(pg,300); pg.evaluate(BTN,'robinet'); S=[]
            for _ in range(14): S+=pg.evaluate(LOOP,[60,J])
            seq=[]; [seq.append(q[0][:13]) for q in S if not seq or seq[-1]!=q[0][:13]]; k=[z for z in seq if not z.startswith('V = ')]
            print(w,'réponse à',round(.3+(i0+1)/60,2),'s ; images où elle disparaît (démo) :',per[:4],'| à la main, titres après les volumes :',k,errs[:2],flush=True); cx.close()
        if 'd' in quoi:
            cx,pg=open_page(br,IDS[3],w,errs=errs); H="()=>{const T=(window.__V.cur.length>3?window.__V.cur:window.__V.last).slice(0,30).map(t=>t.t).join('');return [/K\\+? ?entre/.test(T.slice(0,80)),/est à l’équilibre/.test([...document.querySelectorAll('.note')].map(n=>n.innerText).join(' ')),/K\\+ sort/.test(T.slice(0,80))]}"; S=[]
            for _ in range(8): S+=pg.evaluate(LOOP,[60,H])
            a=sum(q[0] for q in S); a2=sum(q[1] for q in S); so=sum(q[2] for q in S); pg.evaluate(BTN,'Tout fermer'); run(pg,500); pg.evaluate(BTN,'Nernst'); S=[]
            for _ in range(8): S+=pg.evaluate(LOOP,[60,H])
            print(w,'membrane : « K⁺ entre »',a,'images en démo,',sum(q[0] for q in S),'au bouton | « K⁺ sort »',so,sum(q[2] for q in S),'| « est à l’équilibre » avant l’équilibre',a2,sum(q[1] for q in S),errs[:2],flush=True); cx.close()
        if 'e' in quoi:
            cx,pg=open_page(br,IDS[0],w,errs=errs); bad=[]; fs=[]
            for rx in ('fe','cr','h2o2','i','cl'):
                pg.evaluate(SETS,[0,rx]); n=int(pg.evaluate("document.querySelector('.simhost input[type=range]').max"))
                for s in range(1,n+1):
                    pg.evaluate(SETR,[1,s])
                    for ms in (500,1400,3500):
                        run(pg,ms); bad+=[(rx,s,ms,x) for x in pbs(pg)]
                        if (rx,s,ms)==('h2o2',2,1400) or (rx,s,ms)==('cr',6,3500): f=f'/tmp/cf-r-{w}-{rx}.png'; shot(pg,f); fs.append(f)
            print(w,'équilibrage | problèmes',len(bad),bad[:4],errs[:2],flush=True); cx.close()
    br.close()
