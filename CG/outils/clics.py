"""chaque objet annoncé comme cliquable ou glissable, un par un, à 360 et 538 px"""
from lib import *
VAL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''})"""
BTN="""t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"""
def hd(pg): 
    s=pg.evaluate(STATE); L={}
    for t in s['texts']:
        if t['y1']<84 and t['a']>.3: L['A' if t['ym']<46 else 'B']=L.get('A' if t['ym']<46 else 'B','')+t['t']
    return ' | '.join(L.get(k,'') for k in 'AB'),s
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
def tap(pg,x,y): ev(pg,'down',x,y); ev(pg,'up',x,y)
def drag(pg,pts):
    ev(pg,'down',*pts[0]); [ev(pg,'move',*q) or run(pg,60) for q in pts[1:]]; ev(pg,'up',*pts[-1])
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538):
        errs=[]; print('=====',w)
        cx,pg=open_page(br,'uc-c09-addition-electrophile',w,errs=errs); W=pg.evaluate(STATE)['w']
        run(pg,5000); tap(pg,W*.75,200); run(pg,6000); print('volet droit →',hd(pg)[0],pg.evaluate(VAL)); 
        tap(pg,W*.15,200); run(pg,300); run(pg,7000); print('volet gauche →',hd(pg)[0],pg.evaluate(VAL))
        drag(pg,[(W-45,500),(W*.6,500),(W*.35,500),(60,500)]); run(pg,200); print('profil glissé au début →',hd(pg)[0],pg.evaluate(VAL)[3]); drag(pg,[(60,500),(W*.5,500)]); run(pg,200); print('profil au milieu →',hd(pg)[0],pg.evaluate(VAL)[3]); drag(pg,[(60,500),(W-20,500)]); run(pg,200); print('profil à la fin →',hd(pg)[0],pg.evaluate(VAL)[3]); cx.close()
        cx,pg=open_page(br,'uc-c09-stabilite-hydrogenation',w,errs=errs)
        for se,n in ((0,3),(1,5),(2,4)):
            pg.evaluate("j=>document.querySelectorAll('.simhost .ctl .seg button')[j].click()",se); run(pg,300)
            for i in range(n): tap(pg,46+(W-64)/n*(i+.5),520); run(pg,1700 if i else 3000); print('colonne',se,i,'→',hd(pg)[0])
        pg.evaluate(BTN,'encombrement'); run(pg,2200); print('bouton encombrement →',hd(pg)[0]); cx.close()
        cx,pg=open_page(br,'uc-c09-entraineur-additions',w,errs=errs)
        for a,r,n in (('pr','bh3',2),('mb1','hbr',3),('ch','br2',2),('tb2','br2',2)):
            for i in range(n):
                pg.evaluate("""([a,r])=>{const s=document.querySelectorAll('.simhost select');s[0].value=a;s[0].dispatchEvent(new Event('change',{bubbles:true}));s[1].value=r;s[1].dispatchEvent(new Event('change',{bubbles:true}))}""",[a,r]); run(pg,5000); h0=hd(pg)[0]
                tap(pg,10+(W-20)/n*(i+.5),430); run(pg,14000); print(a,r,'attente :',h0,'| case',i,'→',hd(pg)[0])
        cx.close()
        cx,pg=open_page(br,'uc-c09-indice-iode',w,errs=errs); run(pg,13800)
        for i in range(5): tap(pg,12+(W-24)/5*(i+.5),550); run(pg,200); print('flacon',i,'→',hd(pg)[0],pg.evaluate(VAL)[:5])
        cx.close()
        # tourner la vue : la scène change, la démo s'arrête
        for sid in IDS[:4]:
            cx,pg=open_page(br,sid,w,errs=errs); run(pg,1200); a=pg.evaluate("()=>document.querySelector('.simhost canvas').toDataURL().length"); drag(pg,[(W*.4,200),(W*.55,220),(W*.7,250)]); run(pg,100); v0=pg.evaluate(VAL); run(pg,40000,200); v1=pg.evaluate(VAL); print(sid,'après un glissé, réglages inchangés :',[x for x in v0 if not str(x).isdigit()]==[x for x in v1 if not str(x).isdigit()]); pg.evaluate(BTN,'Relancer'); run(pg,60000,200); print('   relancée → la démo change de cas :',pg.evaluate(VAL)!=v1); cx.close()
        print('erreurs',errs[:4])
    br.close()
