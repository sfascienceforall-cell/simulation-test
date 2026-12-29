"""refus.py : planche v2/refus.png, les deux refus corrigés à 538 et 390 px : étiquette d'une case 3d, puis clic sur le sens perdant à 3 s et à 15 s (démo) et pour la cétone (libre)"""
from lib import *; from sheet import sheet
EV="""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),z=Math.min(1,c.offsetWidth/335);c.setPointerCapture=()=>{};for(const k of ['down','up'])c.dispatchEvent(new PointerEvent('pointer'+k,{clientX:r.left+x*z,clientY:r.top+y*z,pointerId:1,bubbles:true}))}"""
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for w in (538,390):
        cx,pg=open_page(br,IDS[0],w,dsf=2); run(pg,17000,100); s=pg.evaluate(STATE); t=[q for q in s['texts'] if q['t']=='3d'][0]; z=min(1,s['w']/335)
        pg.evaluate(EV,[(t['x1']+ (s['w']-10*z-t['x1'])*.87)/z,(t['y0']+t['y1'])/2/z]); run(pg,100,50); f=f'/tmp/r{w}a.png'; shot(pg,f); fs.append(f); cx.close()
        cx,pg=open_page(br,IDS[2],w,dsf=2)
        for nm,t,m in (('b',3,None),('c',15,None),('d',14,'one')):
            if m: pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",m)
            else: pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/Relancer/.test(b.innerText)).click()")
            run(pg,t*1000,100); pg.evaluate(EV,[150,431]); run(pg,400,50); f=f'/tmp/r{w}{nm}.png'; shot(pg,f); fs.append(f)
        cx.close()
    br.close()
sheet(fs,'/home/claude/vague7/OC/v2/refus.png',4)
