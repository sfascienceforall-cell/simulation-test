"""python3 vues.py <id> <largeur> <sortie> [studio] : réglages variés, une image par ligne de CAS (liste d'actions puis attente en ms)"""
import sys; _a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; from sheet import sheet; sys.argv=_a
sid,w,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; st='studio' in sys.argv
def clic(pg,x,y,x2=None,y2=None):   # coordonnées logiques (largeur 335 au moins)
    pg.evaluate("""([x,y,a,b])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/W; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{}; E('pointerdown',x,y); if(a!=null){E('pointermove',(x+a)/2,(y+b)/2); E('pointermove',a,b);} E('pointerup',a==null?x:a,b==null?y:b)}""",[x,y,x2,y2])
W=max(335,{360:304,390:334,420:364,538:472,1280:540}.get(w,470)); W=min(600,W)
R,S,B,C=(lambda i,v:('r',i,v)),(lambda i,j:('s',i,j)),(lambda t:('b',t)),(lambda i:('c',i))
CAS={
'us-c04-log-qq':[[R(0,.1),2000],[R(0,1),2500],[C(2),2000],[R(0,.1),2000],[C(2),R(0,.7),S(1,1),2500],[C(2),2000],[S(1,0),2500,('clic',50+(W-74)*.92,440,50+(W-74)*.92,380),900],[C(2),2000,B('Nouveaux'),2000],[R(0,1),S(1,1),2500],[C(2),2000],[S(1,0),2000,B('Nouveaux'),1500],[('clic',W-30,111),1800]],
'us-c05-regression-moyenne':[[1500],[R(0,0),1500],[R(0,1),1500],[R(0,.6),R(1,50),1500],[R(1,5),1500],[R(1,10),S(2,1),1500],[S(3,1),1500],[R(0,0),1500],[S(2,0),R(0,.95),1500],[R(0,.6),S(3,0),B('Nouveaux'),500],[1500],[('clic',W*.5,225),900]],
'us-c05-biais-selection':[[('s2',0,'conv'),1500],[B('200'),2500],[('clic',150,470),1000,B('200'),2500],[('clic',150,560),1000,B('200'),2500],[('clic',150,520),1000,B('200'),2500],[R(1,100),1500,B('200'),2500],[R(1,10),B('200'),2500],[('s2',0,'conv'),B('200'),2500],[('clic',W*.32,370,W*.95,370),1500],[('clic',W*.8,370,W*.55,370),1500],[B('Effacer'),600],[B('Un sondage'),B('Un sondage'),B('Un sondage'),1500]],
'us-c08-student-apparie':[[1500],[S(0,1),1800],[S(0,2),2500],[R(1,0),R(2,12),S(0,0),2500],[R(2,.95),1500],[R(3,40),2000],[S(0,1),1800],[S(0,2),2500],[R(2,0),1500],[R(3,6),S(0,0),2500],[S(0,1),1800],[B('Nouveau'),1800]],
'us-c09-fisher-effectifs-faibles':[[1500],[C(4),1500],[B('Refaire'),1500],[B('1 000'),3500],[R(0,25),R(1,25),R(2,25),R(3,25),1500],[B('1 000'),3500],[R(0,0),1000],[R(0,1),R(1,0),R(2,0),R(3,1),1000],[R(0,25),R(1,0),R(2,0),R(3,25),1000],[R(0,3),R(1,12),R(2,9),R(3,6),C(4),1200],[('clic',W*.4,480),700],[R(0,0),R(1,0),1000]],
'us-c10-correlation-contre-causalite':[[1500],[S(0,1),2500],[S(0,2),4000],[S(0,0),R(1,.95),R(2,.95),4500],[R(3,.6),2000],[S(0,1),2500],[S(0,2),4000],[R(4,400),1500],[S(0,0),R(1,0),R(2,0),R(3,0),3500],[R(4,50),1500],[S(0,1),2500],[B('Nouvelles'),R(4,200),R(1,.7),R(2,.7),R(3,.3),1500]]}
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); fs=[]
    for i,cas in enumerate(CAS[sid]):
        for a in cas:
            if isinstance(a,(int,float)): run(pg,a,50)
            elif a[0]=='r': pg.evaluate(SETR,[a[1],a[2]])
            elif a[0]=='s': pg.evaluate(SEG,[a[1],a[2]])
            elif a[0]=='s2': pg.evaluate(SETS,[a[1],a[2]])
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
