"""balai.py <largeurs[s]> [ids] [demo|opts|tout] : textes hors cadre, trop petits, superposés ou recouverts, sur la démo entière (pas de 0,5 s)
et sur toutes les combinaisons d'options et les bornes des curseurs ; les lettres des atomes (qui se cachent en 3D) sont ignorées entre elles."""
import sys,re,itertools
from lib import *
PATCH=r"""()=>{Element.prototype.setPointerCapture=()=>{};const P=CanvasRenderingContext2D.prototype,ft=P.fillText,gi=P.getImageData;window.__C={on:false,L:[]};
P.fillText=function(t,x,y){const r=ft.apply(this,arguments);if(__C.on&&this.canvas.isConnected&&this.globalAlpha>.3&&String(t).trim()){const m=this.getTransform(),mt=this.measureText(t);let x0=x-(this.textAlign==='center'?mt.width/2:this.textAlign==='right'?mt.width:0);const X=Math.round(m.a*x0+m.e),Y=Math.round(m.d*(y-mt.actualBoundingBoxAscent)+m.f),W=Math.max(1,Math.round(m.a*mt.width)),H=Math.max(1,Math.round(m.d*(mt.actualBoundingBoxAscent+mt.actualBoundingBoxDescent)));if(X>=0&&Y>=0)__C.L.push([String(t),X,Y,W,H,gi.call(this,X,Y,W,H).data,this])}return r}}"""
SHOT=r"""()=>{__C.L=[];__C.on=true;__S.step(1);__C.on=false;const o=[];for(const[t,X,Y,W,H,d,c]of __C.L){const e=c.getImageData(X,Y,W,H).data;let n=0;for(let i=0;i<e.length;i+=4)if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])>60)n++;const f=n/(W*H);if(f>.06)o.push([t,X,Y,+f.toFixed(2)])}return o}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
LET=r'(H|O|C|N|S|Ca|H⁺|\+|−)'
DUR={'cinetique':31.4,'thermochimie':28.2,'proprietes-colligatives':26.4,'diagramme-phases':28}
TS={'cinetique':(2,7.5,9.4,11.4,13.4,15,16.5,18.7),'thermochimie':(1,3,4.6,6.5,8.8,11,13.5),'proprietes-colligatives':(.6,1.5,3,5,6.5),'diagramme-phases':(1,2.2,3.4,4.6,6,7.4,8.6,10)}
FR={'cinetique':(.17,.6),'thermochimie':(.25,.5,.75),'proprietes-colligatives':(.12,.25,.375,.6),'diagramme-phases':(.12,.25,.4,.55,.7,.85)}
FIN={'cinetique':(7.5,9.4,11.4,13.4,16.5,18.7),'thermochimie':(.3,),'proprietes-colligatives':(.7,3,6),'diagramme-phases':(.6,)}
CH="""i=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=Math.max(335,c.offsetWidth),z=c.offsetWidth<335?c.offsetWidth/335:1;const x=(22+(i+.5)*(W-44)/6)*z,y=(90+21)*z;for(const t of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}"""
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
                for t in s['texts']:
                    if t['a']>.3 and 48<t['ym']<84 and t['fs']<11.95 and len(t['t'])>2 and t['fs']>9.5: vus.setdefault('sous-titre petit',[]).append((lab,f"{t['fs']:.1f}px « {t['t'][:60]} »"))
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
                if sid=='proprietes-colligatives': R=R[:1]
                combos=list(itertools.product(*L))
                for combo in combos:
                    for q in combo: pg.evaluate(SET,list(q))
                    t0=0
                    for t in TS[sid]: run(pg,(t-t0)*1000,100); t0=t; s=voir(f'{[q[1] for q in combo]} {t}s'); ni+=1
                    VAL=[sorted({c[2][0],c[2][1],*[c[2][0]+(c[2][1]-c[2][0])*f for f in FR[sid]]}) for c in R]
                    for vs in itertools.product(*VAL):
                        for c,v in zip(R,vs): pg.evaluate(SET,[c[1],v])
                        t0=0
                        for t in FIN[sid]: run(pg,(t-t0)*1000,100); t0=t; s=voir(f'{[q[1] for q in combo]} curseurs {vs} {t}s'); ni+=1
            print(ww,sid,ni,'images, erreurs',[e for e in errs if 'willRead' not in e][:2],s['nan'][:2],s['bad'][:2],'→',len(vus),'défauts',flush=True)
            for k,v in sorted(vus.items(),key=lambda z:-len(z[1]))[:30]: print('    ',len(v),'×',v[0][0],v[0][1][:170],flush=True)
            cx.close()
    br.close()
