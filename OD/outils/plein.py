"""plein écran et studio à 1280 px, contrôles de la scène, anciens outils cliqués"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        errs=[]
        for k in ('page','plein','studio'):
            cx=br.new_context(viewport={'width':1280,'height':900}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS)); pg.route('https://fonts.gstatic.com/**', lambda r: r.abort())
            pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_timeout(1200)
            if k!='page': pg.evaluate("t=>[...document.querySelectorAll('button')].find(b=>new RegExp(t,'i').test(b.innerText+(b.title||'')+(b.getAttribute('aria-label')||''))).click()", 'plein' if k=='plein' else 'studio'); pg.wait_for_timeout(1500)
            else: pg.evaluate("()=>document.querySelector('#scene').scrollIntoView({block:'start'})"); pg.evaluate("()=>scrollBy(0,-70)"); pg.wait_for_timeout(600)
            pg.screenshot(path=f'/tmp/od/s-{k}-{sid}.png')
            if k=='page':
                if sid=='le-chatelier':
                    a=pg.evaluate("()=>document.getElementById('scene-sys').innerHTML.length"); pg.evaluate("()=>{const b=[...document.querySelectorAll('#actbox [data-a=add]')][0];b.click()}"); pg.wait_for_timeout(1600); m=pg.evaluate("()=>[document.getElementById('msg').innerText.slice(0,90),document.getElementById('scene-sys').innerHTML.length,!!document.querySelector('#scene canvas')]"); print(sid,a,m)
                if sid=='stoechiometrie-labo': pg.evaluate("()=>{document.querySelector('[data-tab=pC]').click()}"); pg.wait_for_timeout(500); print(sid,pg.evaluate("()=>document.getElementById('cRend').innerText"))
                if sid=='predominance-pi': pg.evaluate("()=>{document.querySelector('#sSp [data-k=gly]').click()}"); pg.wait_for_timeout(300); print(sid,pg.evaluate("()=>document.getElementById('stats').innerText.slice(0,120)"))
                if sid=='ph-metre': pg.evaluate("()=>{document.querySelector('.sp [data-k=nh3]').click()}"); pg.wait_for_timeout(300); print(sid,pg.evaluate("()=>document.getElementById('stats').innerText.slice(0,60)"))
            cx.close()
        print(sid,'erreurs',errs)
    br.close()
from PIL import Image
S=Image.new('RGB',(1280*3+16,900*4+24),'#888')
for j,sid in enumerate(IDS):
    for i,k in enumerate(('page','plein','studio')): S.paste(Image.open(f'/tmp/od/s-{k}-{sid}.png').convert('RGB'),(i*1288,j*908))
S.resize((1932,1812),Image.LANCZOS).save('/tmp/od/s-plein.png')
