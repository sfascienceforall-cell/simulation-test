"""45 s réelles par page à 420, 538 et 1280 px, clics et glissés dans le canevas, tous les boutons ; pageerror, console, démo relancée depuis un réglage non par défaut."""
import sys, random, time
from lib import *
random.seed(3); DUR=float(sys.argv[1]) if len(sys.argv)>1 else 45
with sync_playwright() as p:
    br=p.chromium.launch()
    W=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else [420,538,1280]
    for w in W:
        pages=[]
        for sid in (sys.argv[3].split(',') if len(sys.argv)>3 else IDS):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,step=False,hook=False); pg.wait_for_selector('.simhost canvas'); pages.append((sid,cx,pg,errs))
            pg.add_style_tag(content='.nv-bottom,.sfa-top{display:none!important}'); url=pg.url; t0=time.time(); n=0; el=pg.locator('.simhost canvas').first; el.scroll_into_view_if_needed(); b=el.bounding_box(); w0=pg.evaluate('document.documentElement.scrollWidth-innerWidth')
            while time.time()-t0<DUR:
                x=b['x']+random.uniform(5,b['width']-5); y=b['y']+random.uniform(5,min(b['height'],900)-5); pg.mouse.move(x,y); pg.mouse.down()
                if random.random()<.7: pg.mouse.move(x+random.uniform(-160,160),y+random.uniform(-90,90),steps=5)
                pg.wait_for_timeout(random.randint(60,600)); pg.mouse.up(); n+=1
                if n%5==0:
                    B=pg.locator('.simhost .btns button'); B.nth(random.randrange(B.count())).evaluate('e=>e.click()')
                if n%7==0: pg.evaluate("""()=>{const L=[...document.querySelectorAll('.simhost .ctl input[type=range],.simhost .ctl select')],e=L[Math.floor(Math.random()*L.length)], B=[...document.querySelectorAll('.simhost .seg button')]; if(B.length&&(!e||Math.random()<.5)){B[Math.floor(Math.random()*B.length)].click();return} if(!e)return; if(e.tagName==='SELECT'){e.selectedIndex=Math.floor(Math.random()*e.options.length); e.dispatchEvent(new Event('change',{bubbles:true}))} else {e.value=+e.min+Math.random()*(e.max-e.min); e.dispatchEvent(new Event('input',{bubbles:true}))}}""")
            chk='page changée' if pg.url.split('#')[0]!=url.split('#')[0] else ''; pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()"); pg.wait_for_timeout(700)
            print(w,sid,'gestes',n,'déborde',w0,'erreurs',errs[:3],chk,flush=True); cx.close()
    br.close()
