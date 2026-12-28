"""temps de dessin par image sur la démo (page de 538 px), mode studio (la scène seule), plein écran"""
from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        cx,pg=open_page(br,sid,538,dsf=2,hook=False)
        r=pg.evaluate("""()=>{const T=[],n=Date.now;const pf=Object.getPrototypeOf(performance).now||null;for(let i=0;i<640;i++){const a=performance.timeOrigin+ (window.__rn?__rn():0);const t0=new Date().getTime();__S.step(50);T.push(new Date().getTime()-t0)}T.sort((a,b)=>b-a);return [T[0],T[1],T[5],T[320],T.reduce((a,b)=>a+b)/T.length]}""")
        print(sid,'ms par image : max',r[0],r[1],'6e',r[2],'médiane',r[3],'moyenne',round(r[4],1)); cx.close()
        cx,pg=open_page(br,sid,538,studio=True,step=False,hook=False); pg.wait_for_timeout(1200); pg.screenshot(path=f'/tmp/ob/studio-{sid}.png')
        print('   studio :',pg.evaluate("()=>[...document.querySelectorAll('main .sfa-sim')].map(s=>{const r=s.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,Math.max(5,Math.min(innerHeight-5,r.top+r.height/2)));return [s.id||'outils',getComputedStyle(s).display,Math.round(r.top),Math.round(r.height),e&&s.contains(e)]})")); cx.close()
        cx,pg=open_page(br,sid,1280,step=False,hook=False); pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Plein écran/.test(b.innerText));b.click()}"); pg.wait_for_timeout(700); pg.screenshot(path=f'/tmp/ob/plein-{sid}.png'); print('   plein écran :',pg.evaluate("()=>document.fullscreenElement?document.fullscreenElement.id||document.fullscreenElement.className:'non'")); cx.close()
    br.close()
