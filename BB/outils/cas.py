"""python3 cas.py <id> <largeur> <sortie> <cas> [<cas> …] : une image par cas, dans l'ordre (l'état se garde d'un cas à l'autre).
cas = suite d'actions séparées par « ; » : 0=val (commande n° 0 : curseur, bascule on/off, choix n°), b:texte (bouton), @ms (attente), c:x,y (clic, coordonnées logiques), d:x,y,x2,y2 (glissé)"""
import sys; _a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,LIST,BTN,CHK; from lib import *; from sheet import sheet; sys.argv=_a
CL="""([x,y,a,b,up])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.clientWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/c.offsetWidth; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{}; E('pointermove',x,y); const cur=c.style.cursor; E('pointerdown',x,y); if(a!=null){for(let i=1;i<=6;i++)E('pointermove',x+(a-x)*i/6,y+(b-y)*i/6);} if(up!==0)E('pointerup',a==null?x:a,b==null?y:b); return cur}"""
def agir(pg,cas,L=None):
    L=L or pg.evaluate(LIST)
    for a in [z.strip() for z in cas.split(';') if z.strip()]:
        if a[0]=='@': run(pg,float(a[1:]),50)
        elif a[:2]=='b:': pg.evaluate(BTN,a[2:]); run(pg,50,50)
        elif a[:2]=='c:': pg.evaluate(CL,[*map(float,a[2:].split(',')),None,None]); run(pg,50,50)
        elif a[:2]=='d:': pg.evaluate(CL,list(map(float,a[2:].split(',')))); run(pg,50,50)
        elif a[:2]=='h:': pg.evaluate(CL,list(map(float,a[2:].split(',')))+[0]); run(pg,50,50)
        else:
            i,v=a.split('='); i=int(i); k=[q for q in L if q['i']==i][0]['k']
            if k=='range': pg.evaluate(SETR,[i,float(v)])
            elif k=='select': pg.evaluate(SETS,[i,v])
            elif k=='seg': pg.evaluate(SEG,[i,int(v)])
            else: pg.evaluate("([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); if(e.checked!==!!v) e.click()}",[i,int(v)])
            run(pg,50,50)
if __name__=='__main__':
    sid,w,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]
    with sync_playwright() as p:
        br=p.chromium.launch(); errs=[]; cx,pg=open_page(br,sid,w,errs=errs,studio='studio' in out); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); fs=[]; print([(c['i'],c['k'],c['lab'].split('\n')[0]) for c in pg.evaluate(LIST)])
        for i,cas in enumerate(sys.argv[4:]):
            agir(pg,cas); f=f'/tmp/bb/cas-{i}.png'; shot(pg,f); fs.append(f); s=pg.evaluate(STATE); print(i,cas,s['ro'])
            for x in dict.fromkeys(analyse(s)): print('    ',x)
            if s['bad'] or s['nan']: print('BAD',s['bad'][:3],s['nan'][:3])
        print('erreurs',errs[:4]); br.close()
    sheet(fs,out,max(1,min(len(fs),int(os.environ.get('COLS','5')))))
