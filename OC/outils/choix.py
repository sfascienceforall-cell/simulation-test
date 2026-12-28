"""choix.py <id> <largeurs> <sortie> <libellé du select ou seg> <valeurs,…> <instants,…> : planche des réglages libres (select : valeur ; seg : texte du bouton)"""
import sys
from lib import *; from sheet import sheet
sid,ws,out,quoi,vals,ts=sys.argv[1:7]; studio='studio' in out
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]
    for w in [int(x) for x in ws.split(',')]:
        for v in vals.split(','):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=studio)
            if quoi=='select': pg.evaluate("v=>{const s=document.querySelector('.simhost select');s.value=v;s.dispatchEvent(new Event('change'))}",v)
            else: pg.evaluate("v=>[...document.querySelectorAll('.simhost .seg button')].find(b=>b.innerText.replace(/\\s/g,'')===v).click()",v)
            pr=0
            for t in [float(x) for x in ts.split(',')]:
                run(pg,(t-pr)*1000,50); pr=t; f=f'/tmp/ch-{sid}-{w}-{v}-{t}.png'.replace('⁺','p'); shot(pg,f); fs.append(f); s=pg.evaluate(STATE)
                for x in dict.fromkeys(analyse(s)): print(w,v,t,x)
            print(w,v,'ro',s['ro'],errs[:2]); cx.close()
    br.close()
sheet(fs,out,int(os.environ.get('COLS','4')))
