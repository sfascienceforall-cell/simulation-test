"""python3 vues.py <id> <largeur> <sortie> [studio] : réglages variés, une image par ligne de CAS (liste d'actions puis attente en ms)"""
import sys; _a=sys.argv; sys.argv=['x']; from inter import SETR,SEG,LIST,BTN,CHK; from lib import *; from sheet import sheet; sys.argv=_a
sid,w,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; st='studio' in sys.argv
def clic(pg,x,y,x2=None,y2=None):   # coordonnées logiques (largeur 335 au moins)
    pg.evaluate("""([x,y,a,b])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/W; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{}; E('pointerdown',x,y); if(a!=null){E('pointermove',(x+a)/2,(y+b)/2); E('pointermove',a,b);} E('pointerup',a==null?x:a,b==null?y:b)}""",[x,y,x2,y2])
W=max(335,{360:304,390:334,420:364,538:470,1280:540}.get(w,470)); W=min(600,W)
CAS={
'us-c01-aberrante':[[('r',0,85),1500],[('r',0,240),2500],[('r',0,0),2500],[('b','Remettre'),900,('clic',W*.1+4,175),1500],[('b','Remettre'),900,('glis',0),1800],[('b','Remettre'),900]+[('clic',20+(W-40)*.05,175)]*9+[1500],[('b','Remettre'),500]+[x for q in range(10) for x in (('clic',20+(W-40)*(q+.5)/10,175),200)]*3+[2500],[('b','Remettre'),900,('mi',),2500]],
'us-c01-et-contre-es':[[('r',0,2),1500],[('r',0,5),1500],[('r',1,20),('r',0,400),2500],[('r',1,5),2000],[('r',1,15),('r',0,25),1500,('b','Nouvel'),1600],[('b','20 éch'),1800],[('b','20 éch'),1800],[('r',1,20),('r',0,2),500,('b','20 éch'),1800],[('r',1,15),('r',0,400),1500,('b','20 éch'),1800],[('clic',W*.4,540),1800]],
'us-c02-arbre':[[('r',0,5),900],[('r',0,10),('r',1,10),900],[('r',0,1),('r',1,1),900],[('r',0,1),('r',1,10),900],[('c',2),900],[('r',0,10),('r',1,1),900],[('c',2),('r',0,5),('r',1,3),500,('b','Tirer 1'),600],[2500],[('b','500'),1500],[5000],[('clic',10+(W-20)*.375,435),900],[('c',2),('r',0,6),('r',1,4),500,('b','500'),6000]],
'us-c02-anniversaire':[[('r',0,2),1500],[('r',0,3),1500],[('r',0,30),1500],[('r',0,31),1500],[('r',0,57),1500],[('r',0,80),2500],[('b','200'),2500],[('r',0,23),1500,('b','Tirer un'),2500],[('b','200'),700],[2500],[('clic',W*.75,90+74+4),900],[('clic',W*.25,90+74+4),1500]],
'us-c03-tests-successifs':[[('r',0,2),900],[('r',0,.1),900],[('r',0,20),('r',2,70),900],[('r',1,70),900],[('r',1,99),('r',2,99),900],[('r',0,.1),('r',1,70),('r',2,70),900],[('c',3),900],[('c',3),('r',0,2),('r',1,95),('r',2,98),300,('clic',W/2,290),900],[('clic',W/2,200),900],[('b','Refaire'),1500],[8000],[('c',3),('r',0,20),('r',2,99),900]]}
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); fs=[]
    for i,cas in enumerate(CAS[sid]):
        for a in cas:
            if isinstance(a,(int,float)): run(pg,a,50)
            elif a[0]=='r': pg.evaluate(SETR,[a[1],a[2]])
            elif a[0]=='s': pg.evaluate(SEG,[a[1],a[2]])
            elif a[0]=='c': pg.evaluate(CHK,a[1])
            elif a[0]=='glis': clic(pg,(36 if W<420 else 46)+85/240*(W-34-(36 if W<420 else 46)),418,W*.75,418)
            elif a[0]=='mi':
                q=pg.evaluate(BTN,'Remettre')
            elif a[0]=='b': pg.evaluate(BTN,a[1])
            else: clic(pg,*a[1:])
        f=f'/tmp/mdv-{sid}-{i}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE); print(i,cas,s['ro'])
        for x in dict.fromkeys(analyse(s)): print('    ',x)
    print(errs[:3]); br.close()
sheet(fs,out,int(__import__('os').environ.get('COLS','6')))
