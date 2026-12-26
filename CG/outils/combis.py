"""planche de combinaisons alcène × réactif : combis.py <largeur> <sortie> alc:reac:t …"""
import sys
from lib import *; from sheet import sheet
w=int(sys.argv[1]); fs=[]
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,'uc-c09-entraineur-additions',w,errs=errs)
    for z in sys.argv[3:]:
        a,r,t=z.split(':')
        pg.evaluate("""([a,r])=>{const s=document.querySelectorAll('.simhost select');s[0].value=a;s[0].dispatchEvent(new Event('change',{bubbles:true}));s[1].value=r;s[1].dispatchEvent(new Event('change',{bubbles:true}));[...document.querySelectorAll('.simhost .btns button')].find(b=>/Lancer/.test(b.innerText)).click()}""",[a,r])
        run(pg,float(t)*1000); f=f'/tmp/cb-{a}-{r}-{t}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE)
        for x in dict.fromkeys(analyse(s)): print(a,r,t,x)
        if s['bad'] or s['nan']: print('BAD',s['bad'][:2],s['nan'][:2])
    print(errs[:3]); br.close()
sheet(fs,sys.argv[2],6)
