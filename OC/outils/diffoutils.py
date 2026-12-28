"""compare les anciens outils avant (git show HEAD:) et après : captures de la dernière .sfa-sim, écart de pixels"""
import sys, subprocess
from lib import *
from PIL import Image, ImageChops
import io
W='/home/claude/sim-v7-OC/'
ACT={'isomerie-constitution':"document.querySelector('[data-m=all]').click();",'nomenclature-organique':"const e=document.getElementById('ex');e.value=3;e.onchange();",'configuration-electronique':"__set(24,0);",'tendances-periodiques':"__pt.setProp('ie');"}
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in (sys.argv[1].split(',') if len(sys.argv)>1 else IDS):
        old=subprocess.run(['git','-C',W,'show',f'HEAD:chimie/{sid}/index.html'],capture_output=True,text=True).stdout
        for w in (1280,390):
            ims=[]
            for k in (0,1):
                cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
                pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
                if k==0: pg.route(f'**/chimie/{sid}/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body=old))
                pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_timeout(700); pg.evaluate(ACT[sid]); pg.wait_for_timeout(500)
                pg.add_style_tag(content='.nv-bottom,.sfa-top,header,.vis-tools,.sfa-studio-bar{display:none!important}')
                el=pg.locator('main .sfa-sim').last; b=el.screenshot(); ims.append(Image.open(io.BytesIO(b)).convert('RGB')); ims[-1].save(f'/tmp/out-{sid}-{w}-{k}.png'); cx.close()
            a,b=ims; print(sid,w,a.size,b.size,errs)
    br.close()
