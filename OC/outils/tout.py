"""toutes les combinaisons d'options (listes, segments, bornes des curseurs) à plusieurs instants : textes hors cadre, trop petits, superposés, recouverts. tout.py <largeurs[s]> [ids]"""
import sys,re,itertools
from lib import *
PATCH=r"""()=>{const P=CanvasRenderingContext2D.prototype,ft=P.fillText,gi=P.getImageData;window.__C={on:false,L:[]};
P.fillText=function(t,x,y){const r=ft.apply(this,arguments);if(__C.on&&this.canvas.isConnected&&this.globalAlpha>.3&&String(t).trim()){const m=this.getTransform(),mt=this.measureText(t);let x0=x-(this.textAlign==='center'?mt.width/2:this.textAlign==='right'?mt.width:0);const X=Math.round(m.a*x0+m.e),Y=Math.round(m.d*(y-mt.actualBoundingBoxAscent)+m.f),W=Math.max(1,Math.round(m.a*mt.width)),H=Math.max(1,Math.round(m.d*(mt.actualBoundingBoxAscent+mt.actualBoundingBoxDescent)));if(X>=0&&Y>=0)__C.L.push([String(t),X,Y,W,H,gi.call(this,X,Y,W,H).data,this])}return r}}"""
SHOT=r"""()=>{__C.L=[];__C.on=true;__S.step(1);__C.on=false;const o=[];for(const[t,X,Y,W,H,d,c]of __C.L){const e=c.getImageData(X,Y,W,H).data;let n=0;for(let i=0;i<e.length;i+=4)if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])>60)n++;const f=n/(W*H);if(f>.06)o.push([t,X,Y,+f.toFixed(2)])}return o}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
WS=sys.argv[1].split(','); ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS
TS={'uc-c09-addition-electrophile':(.6,2.2,3.6,5.2,7.6,9,10.4,12,14),'uc-c09-stabilite-hydrogenation':(.6,2.4,4.4,6.5,9.8,11.5,13.6,16),'uc-c09-stereochimie-addition':(.6,1.8,3.4,5.2,6.6,8.4,9.8,12,13.6),'uc-c09-entraineur-additions':(.6,2.6,4.6,6.4,8.4,11,14.5),'uc-c09-indice-iode':(.6,3,5.3,7,9.2,10.2,11.6,13.6)}
LET=r'(Br|O|H|B|Os|Hg|HO|OH|[1-3RS])'
n=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in WS:
        w=int(ww.rstrip('s')); stu=ww.endswith('s')
        for sid in ids:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=stu); pg.evaluate(PATCH); vus={}; ni=0
            C=pg.evaluate("()=>[...document.querySelectorAll('.simhost .ctl')].map((c,i)=>{const e=c.querySelector('input,select');return e?(e.tagName==='SELECT'?['select',i,[...e.options].map(o=>o.value)]:['range',i,[+e.min,+e.max],(c.querySelector('label')||{}).innerText]):['seg',i,[...c.querySelectorAll('.seg button')].map((b,j)=>j)]})")
            L=[[(c[1],v) for v in c[2] if v!=''] for c in C if c[0]!='range']; R=[c for c in C if c[0]=='range' and 'Avancement' not in (c[3] or '')]
            def voir(lab):
                global n
                n+=1; s=pg.evaluate(STATE)
                for x in analyse(s):
                    if re.search('« '+LET+' » / « '+LET+' »',x): continue
                    vus.setdefault(re.sub(r' (à )?x=?.*','',re.sub(r'\(\d+×\d+\)','',x)),[]).append((lab,x))
                for x,X,Y,f in pg.evaluate(SHOT):
                    if re.fullmatch(r'(Br|O|H|B|Os|Hg|HO|[0-9RS]|\+|−)',x): continue
                    vus.setdefault('recouvert '+x,[]).append((lab,f'{X},{Y} {f}'))
            for combo in itertools.product(*L):
                for q in combo: pg.evaluate(SET,list(q))
                pg.evaluate("()=>{const b=[...document.querySelectorAll('.simhost .btns button')].find(b=>/Lancer/.test(b.innerText)); if(b) b.click()}")
                t0=0
                for t in TS[sid]: run(pg,(t-t0)*1000,100); t0=t; voir(f'{[q[1] for q in combo]} {t}s'); ni+=1
                if R and (len(combo)<2 or sid=='uc-c09-stereochimie-addition'):
                    for c in R:
                        for v in c[2]: pg.evaluate(SET,[c[1],v]); run(pg,300); voir(f'{[q[1] for q in combo]} {c[3]}={v}'); ni+=1
                        if sid!='uc-c09-stereochimie-addition': pg.evaluate(SET,list(combo[0]))
            s=pg.evaluate(STATE); print(ww,sid,ni,'images, erreurs',[e for e in errs if 'willRead' not in e][:2],s['nan'][:2],s['bad'][:2],'→',len(vus),'défauts',flush=True)
            for k,v in list(vus.items())[:25]: print('    ',len(v),'×',v[0][0],v[0][1][:170],flush=True)
            cx.close()
    br.close()
