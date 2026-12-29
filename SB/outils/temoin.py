"""Témoin du balayage : nombre de textes lus, puis trois défauts injectés dans la page (texte hors cadre, texte recouvert, deux textes superposés) qui doivent être trouvés"""
import sys; sys.argv=['x','538','aucune','demo']
import balaie as B
from lib import *
INJ={'rien':"",
'hors cadre':"const f=CanvasRenderingContext2D.prototype.fillText;let n=0;CanvasRenderingContext2D.prototype.fillText=function(t,x,y){return f.call(this,t,/apparié|groupes/.test(t)?x+400:x,y)}",
'superposés':"const f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,x,y){const r=f.call(this,t,x,y);if(/tension|IC à 95/.test(t))f.call(this,'TEMOIN',x+10,y+3);return r}",
'recouvert':"const f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,x,y){const r=f.call(this,t,x,y);if(/tension|IC à 95/.test(t)){this.fillRect(x,y-8,30,16)}return r}"}
with sync_playwright() as p:
    br=p.chromium.launch()
    for k,js in INJ.items():
        cx,pg=open_page(br,IDS[3],538,hook=False); pg.evaluate(B.H2); 
        if js: pg.evaluate('(()=>{'+js+'})()')
        run(pg,9500,50); s=B.etat(pg); d=B.defauts(s); print(k,': textes lus',len(s['T']),'défauts',len(d),[x[1:3] for x in d][:4]); cx.close()
    br.close()
