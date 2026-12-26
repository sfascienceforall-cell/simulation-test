"""bornes.py <id> <largeur> <sortie> réglage|réglage… ; réglage = i=v,i=v (index de commande=valeur) ; b:texte = bouton ; planche"""
import sys
from lib import *; from sheet import sheet
_a=sys.argv; sys.argv=[""]; from inter import SETR,SETS,SEG,LIST,BTN; sys.argv=_a
sid,w,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; sets=sys.argv[4].split('|'); studio='studio' in out; cols=int(sys.argv[5]) if len(sys.argv)>5 else 5
with sync_playwright() as p:
    br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio=studio); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); L=pg.evaluate(LIST); fs=[]
    for n,s in enumerate(sets):
        ms=1500
        for a in s.split(','):
            if a.startswith('b:'): pg.evaluate(BTN,a[2:]); continue
            if a.startswith('t:'): ms=int(a[2:]); continue
            i,v=a.split('='); i=int(i); c=L[i]
            pg.evaluate("([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); if(e.checked!==(v==='1')) e.click()}",[i,v]) if c['k']=='check' else pg.evaluate(SETR,[i,float(v)]) if c['k']=='range' else pg.evaluate(SETS,[i,v]) if c['k']=='select' else pg.evaluate(SEG,[i,int(v)])
        run(pg,ms,50); f=f'/tmp/cdb-{sid}-{w}-{n}.png'; shot(pg,f); fs.append(f); st=pg.evaluate(STATE)
        for x in dict.fromkeys(analyse(st)): print(s,x)
    print(st['w'],st['h'],'err',errs[:3]); br.close()
sheet(fs,out,cols)
