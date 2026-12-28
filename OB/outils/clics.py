"""chaque objet annoncé comme cliquable ou glissable, un par un, à 360 et 538 px ; reprise de la démo depuis d'autres réglages"""
import sys
from lib import *
VAL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''})"""
BTN="""t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"""
SET="""([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i],e=c.querySelector('input,select');if(e){e.value=v;e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}else c.querySelectorAll('.seg button')[+v].click()}"""
def hd(pg):
    s=pg.evaluate(STATE); z=s['w']/max(335,s['w']); return ''.join(t['t'] for t in s['texts'] if t['ym']<48*z and t['a']>.3)
def ev(pg,k,x,y): pg.evaluate("""([k,x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect();c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x,clientY:r.top+y,pointerId:1,bubbles:true}))}""",[k,x,y])
class G:
    def __init__(s,pg): s.pg=pg; w=pg.evaluate(STATE)['w']; s.z=w/max(335,w); s.W=max(335,w)
    def tap(s,x,y): ev(s.pg,'down',x*s.z,y*s.z); ev(s.pg,'up',x*s.z,y*s.z)
    def drag(s,P): ev(s.pg,'down',P[0][0]*s.z,P[0][1]*s.z); [(ev(s.pg,'move',q[0]*s.z,q[1]*s.z),run(s.pg,60)) for q in P[1:]]; ev(s.pg,'up',P[-1][0]*s.z,P[-1][1]*s.z)
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (360,538):
        errs=[]; print('=====',w)
        cx,pg=open_page(br,IDS[0],w,errs=errs); g=G(pg); L=[]
        for q in (2,4,6,8,10): run(pg,700); g.tap(58+(g.W-102)*q/10,514); run(pg,300); L.append(pg.evaluate(VAL)[0])
        print('nombre d’électrons →',L); cx.close()
        cx,pg=open_page(br,IDS[1],w,errs=errs); g=G(pg); L=[]
        for i in range(4):
            pg.evaluate(SET,[0,2]); run(pg,7000,100); cw=(g.W-26-34)/4; g.tap(34+cw*(i+.5),570); run(pg,300); L.append((pg.evaluate(VAL)[0],pg.evaluate(VAL)[3]))
        for i in range(4): run(pg,500); g.tap(34+(g.W-52)/4*(i+.5),560); run(pg,300); L.append(pg.evaluate(VAL)[3])
        print('marches →',L); cx.close()
        cx,pg=open_page(br,IDS[2],w,errs=errs); g=G(pg); run(pg,1000); xm=round(g.W*(.55 if g.W<420 else .52)); cx0=xm+(g.W-10-xm)/2; cy=245; L=[]
        import math
        for a in (45,90,180,270,330): r=50; g.drag([(cx0,cy-40),(cx0+r*math.sin(math.radians(a)),cy-r*math.cos(math.radians(a)))]); run(pg,150); L.append((a,pg.evaluate(VAL)[2],hd(pg)))
        print('Newman →',L); L=[]
        for a in (0,60,120,200,360): g.drag([(g.W/2,500),(50+(g.W-84)*a/360,500)]); run(pg,150); L.append((a,pg.evaluate(VAL)[2]))
        print('courbe θ →',L); pg.evaluate(BTN,'Lecture'); run(pg,400); print('   lecture après l’angle libre :',hd(pg)); pg.evaluate(SET,[0,1]); run(pg,9500,100); a=hd(pg); L=[]
        for u in (0,.28,.5,.99): g.drag([(g.W/2,500),(50+(g.W-74)*u,500)]); run(pg,150); L.append((u,hd(pg)[:20],pg.evaluate(STATE)['ro'][1]))
        print('courbe chaise →',L); g.tap(g.W/2,240); run(pg,1500); print('toucher la chaise :',a,'→',hd(pg)); cx.close()
        cx,pg=open_page(br,IDS[3],w,errs=errs); g=G(pg); L=[]
        for i in range(4): run(pg,700); g.tap(16+(g.W-32)/4*(i+.5),425); run(pg,300); L.append((pg.evaluate(VAL)[0],hd(pg)))
        print('classes →',L); cx.close()
        cx,pg=open_page(br,IDS[4],w,errs=errs); g=G(pg); L=[]
        for i in range(4): pg.evaluate(SET,[0,1]); run(pg,9000,100); g.tap(20+(g.W-40)/4*(i+.5),560); run(pg,300); L.append((pg.evaluate(VAL)[0],pg.evaluate(VAL)[1]))
        for i in range(5): run(pg,700); g.tap(16+(g.W-32)/5*(i+.5),425); run(pg,300); L.append(pg.evaluate(VAL)[1])
        print('dérivés →',L); cx.close()
        for sid in IDS:
            cx,pg=open_page(br,sid,w,errs=errs); g=G(pg); run(pg,1900); xs=g.W*.3; g.drag([(xs,200),(xs+50,220),(xs+90,250)]); run(pg,100); v0=pg.evaluate(VAL); run(pg,40000,200); v1=pg.evaluate(VAL); b=pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)")
            # lecture puis curseur d'avancement, puis pause
            pg.evaluate("()=>{const r=[...document.querySelectorAll('.simhost .ctl input[type=range]')].pop();r.value=40;r.dispatchEvent(new Event('input',{bubbles:true}))}"); run(pg,300); h4=hd(pg); pg.evaluate(BTN,'Lecture'); run(pg,2500); h5=hd(pg)
            pg.evaluate(BTN,'Relancer'); run(pg,400); h0=hd(pg); run(pg,34000,200)
            pg.evaluate("()=>{document.querySelectorAll('.simhost select').forEach(s=>{s.selectedIndex=s.options.length-1;s.dispatchEvent(new Event('change',{bubbles:true}))});document.querySelectorAll('.simhost .seg').forEach(s=>{const b=s.querySelectorAll('button');b[b.length-1].click()})}"); run(pg,3000); pg.evaluate(BTN,'Relancer'); run(pg,400)
            print(sid,'| démo arrêtée par le glissé :',v0[:-1]==v1[:-1],b,'| curseur 40 % :',h4,'→ lecture :',h5,'| relancée :',h0,'| depuis les derniers réglages :',hd(pg)==h0); cx.close()
        print('erreurs',errs[:4],flush=True)
    br.close()
