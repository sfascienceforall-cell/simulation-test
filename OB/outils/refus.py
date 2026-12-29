"""planche des dix points corrigés, 538 et 390 px : refus.py <sortie> ; chaque vue : (point, page, réglages, instant, glissé)"""
import sys
from lib import *
from PIL import Image, ImageDraw, ImageFont
src=open('/home/claude/vague7/OB/outils/clics.py').read(); exec(src[:src.index('with sync_playwright')])
A,E,C,S,K='aromaticite','effets-electroniques','conformations','substitution-elimination','carbonyles-derives'
L=[('1 · démo, pendant le comptage',A,[],15.6,None),('1 · après le comptage',A,[],17.1,None),('1 · huit carbones',A,[],24.6,None),('1 · pyridine',A,[(0,'pyridine')],2.0,None),
 ('2 · benzène, glissé 90 px vers le bas',A,[(0,'benzene')],9.0,(0,90)),('2 · C8H8',A,[(0,'cot')],8.0,(0,90)),('2 · pyridine',A,[(0,'pyridine')],7.0,(0,90)),('2 · cycloheptatriénylium',A,[(0,'trop')],7.0,(0,-90)),
 ('4 · glissé 80 px en diagonale',E,[(1,'cl')],12.5,(80,-80)),('4 · autre diagonale',E,[(1,'cl')],12.5,(-80,-80)),('4 · phénol',E,[(2,'ph')],13.5,(-80,-80)),('4 · tert-butyle vu de dessus',E,[(3,'c3')],3.0,(0,140)),
 ('5 et 10 · primaire + H2O à chaud',S,[(0,'P'),(1,'H2Oc')],2.6,None),('5 · fin',S,[(0,'P'),(1,'H2Oc')],6.4,None),('6 · duel, méthanol : départ',K,[(2,'ol'),(0,0)],6.2,None),('6 · duel, méthanol : fin',K,[(2,'ol'),(0,0)],10.5,None),
 ('6 · anhydride + CH3NH2',K,[(1,'anh'),(2,'am')],2.75,None),('8 · phénol : δ− de para',E,[(2,'ph')],12.0,None),('9 · tert-butyle axial',C,[(3,'tb')],3.0,None),('9 · tert-butyle équatorial',C,[(3,'tb')],9.5,None),
 ('9 · œil après rotation',C,[(1,'butane')],3.0,(-110,-160)),('9 · éthane tourné',C,[(1,'ethane')],3.0,(110,150)),('8 · primaire, première étape',E,[(3,'c1')],0.9,None),('8 · allyle, première étape',E,[(3,'allyle')],2.0,None)]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17); f2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14); T=[]
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]
    for w in (538,390):
        R=[]
        for nom,sid,sets,t,dg in L:
            cx,pg=open_page(br,sid,w,errs=errs,dsf=1.5); 
            for s in sets: pg.evaluate(SET,[s[0],s[1] if not isinstance(s[1],int) else str(s[1])])
            run(pg,(t-(0 if sets else .3))*1000,50); g=G(pg)
            if dg: x0=g.W*(.27 if sid==C else .5); y0=240; g.drag([(x0,y0)]+[(x0+dg[0]*k/4,y0+dg[1]*k/4) for k in (1,2,3,4)]); run(pg,500)
            shot(pg,'/tmp/ob/_r.png'); im=Image.open('/tmp/ob/_r.png').convert('RGB'); ro=pg.evaluate("()=>[...document.querySelectorAll('.simhost .read .ro')].map(r=>r.querySelector('b').innerText).join('  |  ')"); W=470; im=im.resize((W,int(im.height*W/im.width)),Image.LANCZOS); t0=Image.new('RGB',(W+10,im.height+52),'#ffffff'); t0.paste(im,(5,28)); d=ImageDraw.Draw(t0); d.text((8,5),nom+' · '+str(w)+' px',fill='#13233a',font=F); d.text((8,im.height+31),'cases : '+(ro if len(ro)<62 else ro[:60]+'…'),fill='#5f6b7a',font=f2); R.append(t0); cx.close()
        T.append(R)
        # 3 · ancien outil
        cx,pg=open_page(br,E,w if w<500 else 1280,errs=errs,step=False,hook=False,dsf=1.5); P=[]
        for s in ('NH₂','Cl','NO₂'):
            pg.evaluate("s=>{const B=[...document.querySelectorAll('main .sfa-sim:last-of-type button, main button')].filter(b=>!b.closest('.simhost'));B.find(b=>/Benzène substitué/.test(b.innerText)).click();[...document.querySelectorAll('main button')].filter(b=>!b.closest('.simhost')).find(b=>b.innerText.trim()===s).click()}",s); pg.wait_for_timeout(200)
            el=pg.locator('main .sfa-sim').last.locator('.tag').first.locator('xpath=ancestor::div[contains(@class,"box")][1]'); el.screenshot(path='/tmp/ob/_r.png'); P.append(Image.open('/tmp/ob/_r.png').convert('RGB'))
        T.append(P); cx.close()
    print(errs[:3]); br.close()
c=8; H=[]
for R in (T[0],T[2]):
    for i in range(0,len(R),c): H.append(R[i:i+c])
W=c*480+10; tot=sum(max(x.height for x in r)+8 for r in H); tags=[]
for P,w in ((T[1],'1280 px'),(T[3],'390 px')): tags.append((P,w))
ht=max(x.height for P,_ in tags for x in P)+34; S=Image.new('RGB',(W,tot+2*ht),'#c9d0da'); y=0; d=ImageDraw.Draw(S)
for r in H:
    for k,x in enumerate(r): S.paste(x,(5+k*480,y))
    y+=max(x.height for x in r)+8
for P,w in tags:
    d.text((8,y+6),'3 · ancien outil, pastilles NH2, Cl, NO2 · '+w,fill='#13233a',font=F); X=5
    for x in P: S.paste(x,(X,y+30)); X+=x.width+12
    y+=ht
S.save(sys.argv[1]); print(S.size)
