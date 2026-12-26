import sys; sys.path.insert(0,'/home/claude/vague7/CB/outils')
from lib import *; from sheet import sheet
SET="""(L)=>{L.forEach(([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i]; const s=c.querySelector('select'), r=c.querySelector('input[type=range]'), k=c.querySelector('input[type=checkbox]'); if(s){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));} else if(r){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));} else if(k){k.click();} else c.querySelectorAll('.seg button')[v].click();})}"""
J=eval(sys.argv[3])
w=int(sys.argv[1]); st='studio' in sys.argv
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for i,(sid,L) in enumerate(J):
        errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=st); pg.evaluate(SET,L); run(pg,9000 if 'charge' not in sid else 7000,100); f=f'/tmp/e{i}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE)
        for x in dict.fromkeys(analyse(s)): print(i,x)
        if errs: print(errs)
        cx.close()
    br.close()
sheet(fs,sys.argv[4],int(sys.argv[5]))
