from lib import *
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (320,360,375,390,393,412,420,430,538):
        cx,pg=open_page(br,'uc-c06-ice-kc-kp',w); print(w,pg.evaluate("[document.querySelector('.simhost canvas').offsetWidth,document.querySelector('.simhost canvas').offsetHeight,document.documentElement.scrollWidth]")); cx.close()
    cx,pg=open_page(br,'uc-c06-ice-kc-kp',538,studio=True); print('studio538',pg.evaluate("document.querySelector('.simhost canvas').offsetWidth")); cx.close()
    br.close()
