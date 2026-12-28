"""les anciens outils avant (git HEAD) et après : même taille, mêmes pixels ? + clic sur chaque bouton des outils, erreurs"""
import subprocess,io
from lib import *
from PIL import Image, ImageChops
R='/home/claude/sim-v7-OB'
def prend(br,sid,w,old):
    cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
    if old:
        h=subprocess.run(['git','show',f'90db724:chimie/{sid}/index.html'],cwd=R,capture_output=True,text=True).stdout; pg.route(f'**/chimie/{sid}/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body=h))
    pg.goto(BASE+sid+'/'); pg.wait_for_timeout(1500); el=pg.locator('main .sfa-sim').last; b=el.screenshot(); return cx,pg,el,Image.open(io.BytesIO(b)).convert('RGB'),errs
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        for w in (1280,390):
            c1,p1,e1,a,x1=prend(br,sid,w,True); c2,p2,e2,b,x2=prend(br,sid,w,False); dy=a.height-b.height
            # l'en-tête « simulation interactive » (Recommencer, Plein écran) est passé sur la scène : on compare les outils calés en bas
            h=min(a.height,b.height)-60; A=a.crop((0,a.height-h,a.width,a.height)); B=b.crop((0,b.height-h,b.width,b.height)) if a.width==b.width else None
            d=ImageChops.difference(A,B).getbbox() if B else None; n=0
            if d: D=ImageChops.difference(A,B).convert('L').point(lambda v:255 if v>40 else 0); n=sum(1 for v in D.getdata() if v); d=D.getbbox()
            a.save(f'/tmp/ob/anc-{sid}-{w}-a.png'); b.save(f'/tmp/ob/anc-{sid}-{w}-b.png')
            nb=p2.evaluate("""async()=>{const S=[...document.querySelectorAll('main .sfa-sim')].pop();let n=0;for(let k=0;k<60;k++){const B=[...S.querySelectorAll('button')].filter(b=>!b.disabled&&b.offsetParent);if(k>=B.length)break;B[k].click();n++;await new Promise(r=>setTimeout(r,25))}return n}"""); p2.wait_for_timeout(300)
            print(sid,w,'taille avant',a.size,'après',b.size,'pixels différents',n,d,'| boutons',nb,'erreurs',x1,x2,flush=True); c1.close(); c2.close()
    br.close()
