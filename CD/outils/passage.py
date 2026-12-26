"""points « au passage » de la v4 : bouton Diluer, lecture « eau pure », position exacte du doigt à 360 px, « fois K_s »"""
import sys,re,math
import verif2 as v
from lib import *
BT="()=>{const b=[...document.querySelectorAll('.simhost .btns button')].find(b=>/Diluer/.test(b.innerText));return [b.disabled,document.querySelectorAll('.simhost .ctl')[2].querySelector('input').value]}"
CL="()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Diluer/.test(b.innerText)).click()"
with sync_playwright() as pw:
    br=pw.chromium.launch(); p=v.P(br,'uc-L12-dilution-particules',360); bad=0
    for x in (0,1.3,2.9,3,3.1,3.6,4):
        p.set(c2=x); T,ro,st=p.read(100); d=p.pg.evaluate(BT); p.pg.evaluate(CL); run(p.pg,3500,70); e=p.pg.evaluate(BT); ok=(d[0]==(x>3)) and abs(float(e[1])-(x+1 if x<=3 else x))<1e-6; bad+=not ok; print('dilution',x,'désactivé',d[0],'→',e[1],'ok' if ok else 'DÉFAUT')
    p.cx.close(); p=v.P(br,'uc-L12-echelle-ph',360); n=0
    for tg,ne in ((0,7.0),(1,6.8)):
        p.set(c3=tg)
        for ph in v.rng(0,14,.35):
            p.set(c0=ph); T,ro,st=p.read(50); r=ro['Par rapport à l’eau pure']; q=10**abs(ph-ne); n+=1
            ok=('neutre' in r) if abs(ph-ne)<.02 else (r.endswith('plus acide' if ph<ne else 'plus basique') and abs(v.fr(r)/v.rd(q,2)-1)<1e-6); bad+=not ok
            if not ok: print('eau pure',tg,ph,r,q)
    print('eau pure :',n,'valeurs')
    for w in (360,375,390):   # le doigt sur le pH voulu
        cx,pg=open_page(br,'uc-L12-echelle-ph',w); pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box(); k=min(1,b['width']/335); W=b['width']/k; L=[]
        for ph in (2,5,9.5,13):
            x=b['x']+k*(32+ph/14*(W-64)); y=b['y']+k*(10+72+8+212+8+202); pg.mouse.move(x,y); pg.mouse.down(); run(pg,60); pg.mouse.up(); L.append(float(pg.evaluate("document.querySelector('.simhost input[type=range]').value"))); ok=abs(L[-1]-ph)<.11; bad+=not ok
        print('doigt',w,'canevas',b['width'],b['height'],L); cx.close()
    print('DÉFAUTS',bad); br.close()
