"""balai.py <largeurs[s]> [ids] [demo|opts|tout] : textes hors cadre, trop petits, superposés ou recouverts, sur la démo entière (pas de 0,5 s)
et sur toutes les combinaisons d'options et les bornes des curseurs ; les lettres des atomes (qui se cachent en 3D) sont ignorées entre elles."""
import sys,re,itertools
from lib import *
PATCH=r"""()=>{const P=CanvasRenderingContext2D.prototype,ft=P.fillText,gi=P.getImageData;window.__C={on:false,L:[]};
P.fillText=function(t,x,y){const r=ft.apply(this,arguments);if(__C.on&&this.canvas.isConnected&&this.globalAlpha>.3&&String(t).trim()){const m=this.getTransform(),mt=this.measureText(t);let x0=x-(this.textAlign==='center'?mt.width/2:this.textAlign==='right'?mt.width:0);const X=Math.round(m.a*x0+m.e),Y=Math.round(m.d*(y-mt.actualBoundingBoxAscent)+m.f),W=Math.max(1,Math.round(m.a*mt.width)),H=Math.max(1,Math.round(m.d*(mt.actualBoundingBoxAscent+mt.actualBoundingBoxDescent)));if(X>=0&&Y>=0)__C.L.push([String(t),X,Y,W,H,gi.call(this,X,Y,W,H).data,this])}return r}}"""
SHOT=r"""()=>{__C.L=[];__C.on=true;__S.step(1);__C.on=false;const o=[];for(const[t,X,Y,W,H,d,c]of __C.L){const e=c.getImageData(X,Y,W,H).data;let n=0;for(let i=0;i<e.length;i+=4)if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])>60)n++;const f=n/(W*H);if(f>.06)o.push([t,X,Y,+f.toFixed(2)])}return o}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
LET=r'(H|O|C|N|S|F|I|o|m|p|C[1-5]|Br|Cl|CH|3|H⁺|\+|−)'
DUR={'aromaticite':31.5,'effets-electroniques':30.5,'conformations':26,'substitution-elimination':32.5,'carbonyles-derives':30}
TS={'aromaticite':(.8,3.4,5.2,7.4,9.8,12),'effets-electroniques':(.6,2.4,4.2,6,7.6,9.4,12),'conformations':(.6,2.6,4.6,6.6,9,13),'substitution-elimination':(.6,1.9,2.9,3.9,4.9,6.4,8.2,10),'carbonyles-derives':(.6,2.4,3.8,5.2,6.6,8.2,9.6,12)}
WS=sys.argv[1].split(','); ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS; mode=sys.argv[3] if len(sys.argv)>3 else 'tout'
with sync_playwright() as p:
    br=p.chromium.launch()
    for ww in WS:
        w=int(ww.rstrip('s')); stu=ww.endswith('s')
        for sid in ids:
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=stu); pg.evaluate(PATCH); vus={}; ni=0
            def voir(lab):
                global ni
                s=pg.evaluate(STATE)
                for x in analyse(s):
                    if re.search('« '+LET+' » / « '+LET+' »',x): continue
                    if x.startswith('touche') and re.search('« '+LET+' »',x): continue
                    vus.setdefault(re.sub(r'\d+(,\d+)?','#',re.sub(r' (à )?x=?.*','',re.sub(r'\(\d+×\d+\)','',x))),[]).append((lab,x))
                for x,X_,Y_,f in pg.evaluate(SHOT):
                    if re.fullmatch(LET,x): continue
                    vus.setdefault('recouvert '+re.sub(r'\d+(,\d+)?','#',x),[]).append((lab,f'« {x} » {X_},{Y_} {f}'))
                return s
            if mode in('demo','tout'):
                t=.3
                while t<DUR[sid]: run(pg,500,50); t+=.5; s=voir(f'démo {t:.1f}s'); ni+=1
            if mode in('opts','tout'):
                C=pg.evaluate("()=>[...document.querySelectorAll('.simhost .ctl')].map((c,i)=>{const e=c.querySelector('input,select');return e?(e.tagName==='SELECT'?['select',i,[...e.options].map(o=>o.value)]:['range',i,[+e.min,+e.max],(c.querySelector('label')||{}).innerText]):['seg',i,[...c.querySelectorAll('.seg button')].map((b,j)=>j)]})")
                L=[[(c[1],v) for v in c[2]] for c in C if c[0]!='range']; R=[c for c in C if c[0]=='range' and 'Avancement' not in (c[3] or '')]
                combos=[(q,) for l in L for q in l]+([((0,'S'),(1,x)) for x in ('OH','tBu','I','H2O','H2Oc')]+[((0,'M'),(1,x)) for x in ('OH','tBu','I','H2O')]+[((0,'T'),(1,x)) for x in ('OH','tBu','I','H2O','H2Oc')]+[((0,'P'),(1,x)) for x in ('OH','tBu','I','H2O')] if sid.startswith('subst') else [((2,'ol'),(1,x)) for x in ('chl','anh','est','ami','ald')]+[((2,'ol'),(0,0))] if sid.startswith('carb') else [])
                for combo in combos:
                    for q in combo: pg.evaluate(SET,list(q))
                    t0=0
                    for t in TS[sid]: run(pg,(t-t0)*1000,100); t0=t; s=voir(f'{[q[1] for q in combo]} {t}s'); ni+=1
                    if R:
                        VAL=[c[2] for c in R]
                        for vs in (itertools.product(*VAL) if len(R)<3 else itertools.product(*VAL[:3])):
                            for c,v in zip(R,vs): pg.evaluate(SET,[c[1],v])
                            run(pg,600,100); s=voir(f'{[q[1] for q in combo]} curseurs {vs}'); ni+=1
            print(ww,sid,ni,'images, erreurs',[e for e in errs if 'willRead' not in e][:2],s['nan'][:2],s['bad'][:2],'→',len(vus),'défauts',flush=True)
            for k,v in sorted(vus.items(),key=lambda z:-len(z[1]))[:30]: print('    ',len(v),'×',v[0][0],v[0][1][:170],flush=True)
            cx.close()
    br.close()
