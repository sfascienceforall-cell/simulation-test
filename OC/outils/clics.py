"""chaque objet annoncé comme cliquable ou glissable, un par un, à 360 et 538 px ; boutons Pause / Lecture / Relancer ; curseurs"""
import sys
from lib import *
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
def hd(pg):
    s=pg.evaluate(STATE); z=s['w']/max(335,s['w']); return ''.join(t['t'] for t in s['texts'] if t['y1']<57*z and t['a']>.3)
class G:
    def __init__(s,pg): s.pg=pg; w=pg.evaluate(STATE)['w']; s.z=w/max(335,w); s.W=max(335,w)
    def tap(s,x,y): ev(s.pg,'down',x*s.z,y*s.z); ev(s.pg,'up',x*s.z,y*s.z)
    def drag(s,P): ev(s.pg,'down',P[0][0]*s.z,P[0][1]*s.z); [(ev(s.pg,'move',q[0]*s.z,q[1]*s.z),run(s.pg,60)) for q in P[1:]]; ev(s.pg,'up',P[-1][0]*s.z,P[-1][1]*s.z)
RO="()=>[...document.querySelectorAll('.simhost .read .ro b')].map(b=>b.innerText).join(' | ')"
def btn(pg,t): pg.evaluate("t=>[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()",t)
def lab(pg): return pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText).join('/')")
SY="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split()
def pos(Z):
    if Z<=2: return 1,1 if Z==1 else 18
    if Z<=18: k=(Z-3)%8; return 2+(Z-3)//8,k+1 if k<2 else k+11
    return 4,Z-18
KO=0; SEUL=sys.argv[1].split(',') if len(sys.argv)>1 else IDS
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538):
        errs=[]; print('=====',w)
        cx,pg=open_page(br,IDS[0],w,errs=errs); g=G(pg); cw=(g.W-36)/18; n=0
        for Z in range(1,37):
            r,c=pos(Z); g.tap(18+(c-.5)*cw,408+44+(r-.5)*35); run(pg,9000,100); t=pg.evaluate(RO); h=hd(pg)
            if f'{SY[Z-1]} :' not in h: KO+=1; print('KO case',Z,h,t)
            n+=1
        print('cases du tableau',n,'dernier',h,'|',t)
        g.tap(18+7.5*cw,408+44+3.5*35); run(pg,8000,100); wd=pg.evaluate("()=>1")
        # pastilles d'ions : balayage de la ligne du haut de la carte
        vus=set()
        for x in range(int(g.W*0.45),int(g.W-18),6): g.tap(x,430); run(pg,9000,150); vus.add(hd(pg)+' | '+pg.evaluate(RO))
        print('ions du fer',sorted(vus))
        g.drag([(18+2.5*cw,408+44+3.5*35),(18+5.5*cw,408+44+3.5*35),(18+11.5*cw,408+44+3.5*35)]); run(pg,9000,100); print('glissé jusqu’à Zn →',hd(pg))
        nb=0
        for y in range(96,392,9):
            for x in range(40,int(g.W-14),12):
                g.tap(x,y); run(pg,40); s=pg.evaluate(STATE); q=[t for t in s['texts'] if t['t'].startswith('n = ') and ', l = ' in t['t']]; nb+=bool(q)
        print('cases quantiques touchées (points)',nb); btn(pg,'Relancer'); run(pg,2600); print('relancer →',hd(pg),lab(pg)); btn(pg,'Pause'); a=hd(pg); run(pg,3000); print('pause tient',a==hd(pg),lab(pg)); btn(pg,'Lecture'); run(pg,6000); print('lecture →',hd(pg)); cx.close()
        cx,pg=open_page(br,IDS[1],w,errs=errs); g=G(pg); run(pg,900); vus={}
        for y in range(100,384,7):
            for x in range(30,int(g.W-14),8):
                g.tap(x,y); run(pg,30); h=hd(pg); vus[h]=vus.get(h,0)+1
        print('atomes touchés',len([k for k in vus if ' pm' in k]),sorted(vus)[:40]); btn(pg,'Relancer'); run(pg,5000); print('relancer →',hd(pg),lab(pg)); cx.close()
        if SEUL==IDS:
         cx,pg=open_page(br,IDS[2],w,errs=errs); g=G(pg); run(pg,900); g.tap(g.W/2,431); run(pg,400); a=pg.evaluate(STATE)['texts']; print('sens 1 →',hd(pg),[t['t'] for t in a if t['t'] in '12345'][:9]); g.tap(g.W/2,485); run(pg,400); a=pg.evaluate(STATE)['texts']; print('sens 2 →',[t['t'] for t in a if t['t'] in '12345'][:9]); print(lab(pg)); btn(pg,'Lecture'); run(pg,6000); print('lecture →',hd(pg),pg.evaluate(RO)); g.drag([(200,230),(120,200),(60,220)]); run(pg,300); btn(pg,'Relancer'); run(pg,20000); print('relancer (2e molécule) →',hd(pg)); cx.close()
        if SEUL==IDS:
         cx,pg=open_page(br,IDS[3],w,errs=errs); g=G(pg); run(pg,3500); g.tap(g.W*.4,540); run(pg,6000); print('ligne 2 →',hd(pg),pg.evaluate(RO)); g.tap(g.W*.4,470); run(pg,1000); g.tap(g.W*.4,540); run(pg,6000); print('clic pendant une transition →',hd(pg),pg.evaluate(RO)); btn(pg,'Relancer'); run(pg,12500); print('relancer →',hd(pg)); cx.close()
        for sid in SEUL:
            cx,pg=open_page(br,sid,w,errs=errs); run(pg,1000)
            for v in (0,30,70,100,45): pg.evaluate("v=>{const r=[...document.querySelectorAll('.simhost input[type=range]')].pop();r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}",v); run(pg,300)
            print(sid,'curseur 45 →',hd(pg),lab(pg)); btn(pg,'Lecture') if 'Lecture' in lab(pg) else None; run(pg,800); print('   lecture →',lab(pg)); cx.close()
        print('erreurs',errs)
    print('KO',KO); br.close()
