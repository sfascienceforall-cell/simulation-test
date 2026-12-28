"""steps.py <largeur> <réaction> <sortie> : toutes les étapes de l'équilibrage (état stable), planche"""
import sys
from lib import *; from sheet import sheet
w=int(sys.argv[1]); out=sys.argv[3]; studio='studio' in out
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,IDS[0],w,errs=errs,studio=studio); fs=[]
    for rx in sys.argv[2].split(','):
        pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",rx); run(pg,300)
        n=int(pg.evaluate("document.querySelector('.simhost input[type=range]').max"))
        for i in range(1,n+1):
            if i>1: pg.evaluate("()=>[...document.querySelectorAll('.simhost .btns button')].find(b=>/suivante/.test(b.innerText)).click()")
            for ms in ([400,2400] if i<n else [900,700,4000]):
                run(pg,ms,50); s=pg.evaluate(STATE)
                for x in dict.fromkeys(analyse(s)): print(rx,i,ms,x)
                if ms in ((2400,900,4000) if len(sys.argv)<5 else (4000,)): f=f'/tmp/cf-st-{rx}-{w}-{i}-{ms}.png'; shot(pg,f); fs.append(f)
    print(errs[:3]); br.close()
sheet(fs,out,4)
