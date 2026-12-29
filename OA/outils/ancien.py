"""les anciens outils avant / après la pose : capture de l'ancienne section (branche d'origine servie depuis git), différence de pixels"""
import subprocess, os, sys
from lib import *; from PIL import Image, ImageChops
R='/home/claude/sim-v7-OA'; T='/tmp/oa-orig'; os.makedirs(T,exist_ok=True)
with sync_playwright() as p:
    br=p.chromium.launch()
    ETATS={'ph-metre':['',".sp [data-k=hcn]",".sp [data-k=nah2po4]"],'predominance-pi':['',"#sSp [data-k=h3po4]","#sSp [data-k=gly]"],'stoechiometrie-labo':['','[data-tab=pB]','[data-tab=pC]'],'le-chatelier':['','#actbox [data-a=add]','[data-tab=cobalt]','[data-tab=salt]','#actbox [data-a=cat]']}
    for sid,cl in [(i,c) for i in (sys.argv[1].split(',') if len(sys.argv)>1 else IDS) for c in ETATS[i]]:
        orig=subprocess.run(['git','-C',R,'show',f'90db724:chimie/{sid}/index.html'],capture_output=True,text=True).stdout
        for w in (1280,390):
            F=[]
            for k in ('avant','apres'):
                cx=br.new_context(viewport={'width':w,'height':900}); pg=cx.new_page(); pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS)); pg.route('https://fonts.gstatic.com/**', lambda r: r.abort())
                if k=='avant': pg.route(f'**/chimie/{sid}/', (lambda o: (lambda r: r.fulfill(status=200,content_type='text/html; charset=utf-8',body=o)))(orig))
                pg.goto(BASE+sid+'/',wait_until='load'); pg.wait_for_timeout(2500); (pg.evaluate('q=>document.querySelector(q).click()',cl), pg.wait_for_timeout(1900)) if cl else None; pg.evaluate("()=>document.querySelectorAll('.sh-tools').forEach(e=>e.remove())"); pg.add_style_tag(content='.nv-bottom,.sfa-top{display:none!important}'); f=f'/tmp/oa-anc-{k}.png'
                el=pg.locator('section.sfa-sim:not(#scene)').first; el.screenshot(path=f); F.append(Image.open(f).convert('RGB')); st=pg.evaluate("()=>[...document.querySelectorAll('section.sfa-sim:not(#scene) *')].slice(0,400).map(e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return [e.tagName+'.'+e.className,Math.round(r.width),Math.round(r.height),c.fontSize,c.color,c.borderLeftColor,c.lineHeight,c.backgroundColor,c.padding].join('|')})"); F.append(st); cx.close()
            a,sa,b,sb=F; d=[(x,y) for x,y in zip(sa,sb) if x!=y]; diff=ImageChops.difference(a.crop((0,0,min(a.width,b.width),min(a.height,b.height))),b.crop((0,0,min(a.width,b.width),min(a.height,b.height)))); print(sid,cl,w,a.size,b.size,'éléments',len(sa),len(sb),'styles différents',len(d),'zone changée',diff.getbbox(),flush=True)
            for x in d[:3]: print('    ',x)
    br.close()
