"""barre.py : ?studio, barre « Réglages » image par image dès l'ouverture (temps réel) : habillage de l'ancienne page absent, couleur de fond, place par rapport au canevas"""
from lib import *
from sheet import sheet
OBS=r"""()=>{window.__B=[];const t0=performance.now();(function f(){const b=document.querySelector('.sfa-studio-bar');if(b){const q=[...b.querySelectorAll('button')].map(e=>[e.className,getComputedStyle(e).backgroundColor,Math.round(e.getBoundingClientRect().height)]);__B.push([Math.round(performance.now()-t0),b.classList.contains('vis'),JSON.stringify(q)])}if(performance.now()-t0<6000)requestAnimationFrame(f)})()}"""
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for sid in IDS:
        for w in (538,1280):
            cx=br.new_context(viewport={'width':w,'height':956}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.add_init_script('('+OBS+')()')
            pg.goto(BASE+sid+'/?studio',wait_until='load'); pg.wait_for_timeout(500)
            if w==538: f=f'/tmp/bar-{sid}.png'; pg.screenshot(path=f); fs.append(f)
            pg.wait_for_timeout(4500); B=pg.evaluate('__B'); E=[]
            for t,v,q in B:
                if not E or E[-1][1]!=(v,q): E.append((t,(v,q)))
            r=pg.evaluate("()=>{const a=document.querySelector('.sfa-studio-bar').getBoundingClientRect(),c=document.querySelector('.simhost canvas').getBoundingClientRect();return [a.left,a.top,a.right,a.bottom,c.left,c.top,c.right,c.bottom].map(Math.round)}")
            print(sid,w,len(B),'images ; états :',E,' barre',r[:4],'canevas',r[4:],'btn ancien :',any('sfa-n' in q for _,_,q in B),errs,flush=True); cx.close()
    br.close()
sheet(fs,'/tmp/barre.png',4)
