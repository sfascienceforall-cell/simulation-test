"""45 s par page à 420, 538 et 1280 px en temps réel, avec clics et glissés au hasard : erreurs JS."""
import sys, random, time
from lib import *
random.seed(4)
with sync_playwright() as p:
    br=p.chromium.launch(); tot=0
    for sid in (sys.argv[1].split(',') if len(sys.argv)>1 else IDS):
        for w in (420,538,1280):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False); pg.wait_for_selector('.simhost canvas'); t0=time.time(); pg.wait_for_timeout(4000)
            cv=pg.locator('.simhost canvas').first; cv.scroll_into_view_if_needed(); n=0
            while time.time()-t0<45:
                b=cv.bounding_box(); x=b['x']+random.uniform(4,b['width']-4); y=b['y']+random.uniform(4,b['height']-4); vh=pg.viewport_size['height']
                if 0<y<vh-70:
                    pg.mouse.move(x,y); pg.mouse.down(); 
                    if random.random()<.7:
                        for i in range(4): pg.mouse.move(min(max(x+random.uniform(-60,60)*(i+1)/2,2),w-3),min(max(y+random.uniform(-40,40)*(i+1)/2,2),vh-3))
                    pg.mouse.up()
                n+=1
                if n%5==0:
                    pg.evaluate("""()=>{const r=Math.random(); const S=[...document.querySelectorAll('.simhost .btns button, .simhost .seg button')].filter(e=>e.offsetParent), Q=[...document.querySelectorAll('.simhost select')].filter(e=>e.offsetParent), R=[...document.querySelectorAll('.simhost input[type=range]')].filter(e=>e.offsetParent);
                      if(r<.45&&S.length) S[Math.floor(Math.random()*S.length)].click(); else if(r<.7&&Q.length){const s=Q[Math.floor(Math.random()*Q.length)]; s.selectedIndex=Math.floor(Math.random()*s.options.length); s.dispatchEvent(new Event('change',{bubbles:true}));} else if(R.length){const q=R[Math.floor(Math.random()*R.length)]; q.value=+q.min+Math.random()*(q.max-q.min); q.dispatchEvent(new Event('input',{bubbles:true}));} }""")
                pg.wait_for_timeout(180)
            s=pg.evaluate(STATE); print(sid,w,n,'gestes · erreurs',len(errs),errs[:3],'NaN',s['nan'][:2],'bad',s['bad'][:2],'h',s['h'],'images',s['frames'],flush=True); tot+=len(errs)+len(s['nan'])+len(s['bad']); cx.close()
    br.close(); print('TOTAL',tot)
