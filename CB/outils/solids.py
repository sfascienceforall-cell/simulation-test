import sys
from lib import *; from sheet import sheet
w=int(sys.argv[1]); keys=sys.argv[2].split(','); out=sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for k in keys:
        errs=[]; cx,pg=open_page(br,'uc-c04-types-solides',w,errs=errs,studio='studio' in out)
        pg.evaluate("k=>{const s=document.querySelector('.simhost select');s.value=k;s.dispatchEvent(new Event('change',{bubbles:true}))}",k)
        run(pg,600); n=0
        def sh():
            global n
            f=f'/tmp/so-{k}-{len(fs)}.png'; shot(pg,f); fs.append(f)
            for x in dict.fromkeys(analyse(pg.evaluate(STATE))):
                if 'chevauche' in x and ('« + »' in x or '« − »' in x or '2' in x[11:17]): continue
                print(k,len(fs),x)
        sh()
        for b,ts in (('Chauffer',(1500,1000)),('Frapper',(1000,900)),('Brancher le solide',(1300,)),('Fondre',(2200,))):
            pg.evaluate("t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}",b)
            for t in ts: run(pg,t); sh()
            run(pg,3500)
        sh(); print(k,pg.evaluate(STATE)['ro'],errs[:2]); cx.close()
    br.close()
sheet(fs,out,8)
