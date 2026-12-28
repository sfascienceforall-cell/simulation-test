"""libre.py <largeur> <sortie> : isomères, touche les lignes de la liste une par une (réglage libre)"""
import sys
from lib import *; from sheet import sheet
w=int(sys.argv[1]); out=sys.argv[2]
with sync_playwright() as p:
    br=p.chromium.launch(); fs=[]; errs=[]
    cx,pg=open_page(br,'isomerie-constitution',w,errs=errs)
    def tap(n,i):
        b=pg.locator('.simhost canvas').bounding_box(); z=b['width']/max(335,b['width']); hr=min(62,(602-388-34)/n); yt=388+28+((602-388-34)-hr*n)/2
        pg.mouse.click(b['x']+b['width']*0.4,b['y']+(yt+hr*(i+.5))*z)
    def cap(nm):
        f=f'/tmp/lib-{w}-{nm}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE); print(nm,[x for x in dict.fromkeys(analyse(s))][:5],s['ro'],s['bad'],s['nan'])
    for f,n,seq in (('C4H10O',7,[2,5,6,1,3,4,0]),('C3H8O',3,[2,1,0]),('C4H10',2,[1,0])):
        pg.evaluate("v=>[...document.querySelectorAll('.simhost .seg button')].find(b=>b.innerText.replace(/\\s/g,'')===v).click()",f); run(pg,4200)
        pg.locator('.simhost canvas').scroll_into_view_if_needed()
        for i in seq:
            tap(n,i); run(pg,1300); cap(f'{f}-{i}-tr'); run(pg,3500); cap(f'{f}-{i}')
    print(errs); br.close()
sheet(fs,out,8)
