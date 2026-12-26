import sys
import re
from lib import *; from sheet import sheet
w=int(sys.argv[1]); out=sys.argv[2]; ks=sys.argv[3].split(',') if len(sys.argv)>3 else 'h2o,co2,nh3,bf3,ccl4,chcl3,ch2cl2,ch3cl,ch2o,cis,trans,ortho,meta,para,xef4'.split(',')
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]; cx,pg=open_page(br,'uc-c03-moment-dipolaire',w,studio='studio' in out)
    for k in ks:
        pg.evaluate("k=>{const s=document.querySelector('.simhost select');s.value=k;s.dispatchEvent(new Event('change',{bubbles:true}))}",k); bad=set()
        run(pg,1000)
        for i in range(12):
            run(pg,900); 
            for x in analyse(pg.evaluate(STATE)): bad.add(re.sub(r' à x=.*','',x)) if 'chevauche' in x or 'hors' in x or 'touche' in x else 0
            if i==5: f=f'/tmp/mo-{k}.png'; shot(pg,f); fs.append(f)
        if bad: print(k,list(bad)[:4])
    cx.close(); br.close()
sheet(fs,out,8)
