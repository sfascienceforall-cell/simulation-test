"""v2/refus.png : les cas refusés au contrôle final, après correction"""
from lib import *; from sheet import sheet
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
BTN="t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()"
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
D='diagramme-phases'
L=[(D,538,[(0,'e1'),(1,92)],1),(D,538,[(0,'e1'),(1,99.5)],1),(D,538,[(0,'e1'),(1,100)],1),(D,538,[(0,'e1'),(1,100.5)],1),(D,538,[(0,'e1'),(1,3)],1),(D,538,[(0,'e1'),(1,0)],1),
(D,538,[(0,'c1'),(1,-81)],1),(D,538,[(0,'c1'),(1,-78.5)],1),(D,538,[(0,'c1'),(1,-76)],1),(D,538,['tri'],1),(D,538,['demo14.8','Comprimer'],1),(D,360,[(0,'e2')],3.4),
(D,538,[(0,'e2')],6.2),('thermochimie',538,[(0,'ca'),(1,1000)],1),('thermochimie',360,[(0,'ca'),(1,1000)],1),('thermochimie',360,[(0,'nh'),(1,420)],1),('cinetique',538,[(0,1),(1,.13),(2,.35)],18),('cinetique',360,[(0,1),(1,.13),(2,.35)],18)]
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for n,(i,w,g,d) in enumerate(L):
        cx,pg=open_page(br,i,w,dsf=1.5 if w==538 else 2)
        for q in g:
            if q=='tri': run(pg,900); t=[t for t in pg.evaluate(STATE)['texts'] if t['t']=='point triple'][0]; ev(pg,'down',t['x0']-14,t['y0']-11); ev(pg,'up',t['x0']-14,t['y0']-11)
            elif q=='demo14.8': run(pg,16000)
            elif isinstance(q,str): pg.evaluate(BTN,q)
            else: pg.evaluate(SET,list(q))
            run(pg,100)
        run(pg,d*1000); f=f'/tmp/od/rf{n}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE); print(n,i[:5],g,''.join(t['t'] for t in s['texts'] if t['y1']<84),s['ro'][:3]); cx.close()
    br.close()
from PIL import Image
for f in fs:
    a=Image.open(f); a.resize((round(a.width*915/a.height),915)).save(f)
sheet(fs,'/home/claude/vague7/OD/v2/refus.png',6)
