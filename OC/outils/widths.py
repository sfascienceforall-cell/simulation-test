from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (1440,1280,1024,768,538,420,390,360):
        cx,pg=open_page(br,IDS[2],w,hook=False,step=False,wait=False); pg.wait_for_selector('.simhost canvas'); pg.wait_for_timeout(300)
        print(w,pg.evaluate("()=>{const c=document.querySelector('.simhost canvas');return [c.offsetWidth,c.offsetHeight,c.getBoundingClientRect().top]}")); cx.close()
    cx,pg=open_page(br,IDS[2],1280,hook=False,step=False,wait=False,studio=True); pg.wait_for_timeout(500); print('studio 1280',pg.evaluate("()=>{const c=document.querySelector('.simhost canvas')||document.querySelector('canvas');return [c.offsetWidth,c.offsetHeight]}"))
    br.close()
