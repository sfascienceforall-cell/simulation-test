"""Chaque objet annoncé comme cliquable ou glissable, un par un (coordonnées logiques), à 360, 538 et 1280 px"""
import sys,re,math; _a=sys.argv; sys.argv=['x']; from inter import SETR,SEG,LIST,BTN,CHK; from lib import *; sys.argv=_a
CL="""([x,y,a,b])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/c.offsetWidth; const E=(t,x,y)=>c.dispatchEvent(new PointerEvent(t,{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); c.setPointerCapture=()=>{}; E('pointermove',x,y); const cur=c.style.cursor; E('pointerdown',x,y); if(a!=null){for(let i=1;i<=6;i++)E('pointermove',x+(a-x)*i/6,y+(b-y)*i/6);} E('pointerup',a==null?x:a,b==null?y:b); return cur}"""
VAL="i=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input');return e.type==='checkbox'?e.checked:+e.value}"
def T(pg): s=pg.evaluate(STATE); return ' ¦ '.join(t['t'] for t in sorted(s['texts'],key=lambda t:(round(t['ym']/6),t['x0']))),dict(x.split(' = ',1) for x in s['ro'])
B0=[10,18,25,32,38,44,50,58,70,85]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,cw in ((360,304),(538,470),(1280,540)):
        W=min(600,max(335,cw)); mob=W<420; errs=[]
        cx,pg=open_page(br,IDS[0],w,errs=errs); W=min(600,max(335,pg.evaluate("document.querySelector('.simhost canvas').offsetWidth"))); mob=W<420; L=36 if mob else 46; X=lambda v:L+v*(W-34-L)/240; bw=16 if mob else 25; bh=16 if mob else 25; bh=min(bh,32); yt=268+188-24
        lv=[]; niv=[]
        for v in B0:
            l=0
            while l<len(lv) and X(v)-lv[l]<bw+.6: l+=1
            (lv.append(X(v)) if l==len(lv) else lv.__setitem__(l,X(v))); niv.append(l)
        ok=0
        for i,v in enumerate(B0):   # chaque masse tirée à 150 min
            pg.evaluate(BTN,'Remettre'); run(pg,2500); c=pg.evaluate(CL,[X(v),yt-(niv[i]+.5)*bh,X(150),yt-60]); run(pg,3000); r=T(pg)[1]; att=(sum(B0)-v+150)/10; ok+=c=='ew-resize' and abs(float(r['Moyenne'].split()[0].replace(',','.'))-att)<.35
        ok2=0
        for i,v in enumerate(B0):   # chaque patient cliqué : + 30 min
            pg.evaluate(BTN,'Remettre'); run(pg,2500); c=pg.evaluate(CL,[20+(i+.5)*(W-40)/10,180,None,None]); run(pg,3000); r=T(pg)[1]; ok2+=c=='pointer' and r['Moyenne']=='46 min'
        print(w,'masses glissées',ok,'/10 ; patients cliqués',ok2,'/10',errs[:2]); cx.close()
        errs=[]; cx,pg=open_page(br,IDS[1],w,errs=errs); g=[]
        for n in (2,10,50,150,400): x=52+(math.log(n)-math.log(1.55))/(math.log(400)-math.log(1.55))*(W-44-52); pg.evaluate(CL,[W*.5,540,x,530]); run(pg,2500); g.append(re.search(r'(\d+) patients',T(pg)[0]).group(1))
        m0=T(pg)[1]['IC à 95 %']; pg.evaluate(BTN,'Nouvel'); run(pg,2500); a=T(pg); pg.evaluate(BTN,'20 éch'); run(pg,2500); b=T(pg); print(w,'graphe glissé à 2, 10, 50, 150, 400 →',g,'; nouvel échantillon',m0!=a[1]['IC à 95 %'],'2 échantillons' in a[0],('22 échantillons' in b[0] or '22 moyennes' in b[0]),errs[:2]); cx.close()
        errs=[]; cx,pg=open_page(br,IDS[2],w,errs=errs); pg.evaluate(BTN,'Effacer'); run(pg,300); dx=(W-20)/4; res=[]
        def curs(y0,y1,x0,x1):
            P=[]
            for y in range(y0,y1,5):
                for x in range(int(x0),int(x1),5):
                    if pg.evaluate("""([x,y])=>{const c=document.querySelector('.simhost canvas'),r=c.getBoundingClientRect(),W=c.offsetWidth,k=Math.min(1,W/335),L=Math.min(600,W/k),o=(W/k-L)/2,f=r.width/c.offsetWidth; c.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+(x+o)*k*f,clientY:r.top+y*k*f,pointerId:1,bubbles:true})); return c.style.cursor}""",[x,y])=='pointer': P.append((x,y))
            return P
        P=curs(130,204,W/2-60,W/2+60); vu={}
        for q in P[::6]:
            pg.evaluate(CL,[*q,None,None]); run(pg,1500); t=T(pg)[0]; k='rouge' if '1re boule : rouge' in t else 'bleue' if '1re boule : bleue' in t else '?'; vu[k]=vu.get(k,0)+1
        P=curs(285,340,10+dx-52,10+dx+52)[::9]+curs(285,340,W-10-dx-52,W-10-dx+52)[::9]; v2={}
        for q in P:
            pg.evaluate(BTN,'Effacer'); pg.evaluate(CL,[*q,None,None]); run(pg,1700); t=T(pg)[0]; k=next((z for z in ('2 rouges :','rouge puis bleue','bleue puis rouge','2 bleues :') if z in t.split('10 % ¦')[0][:60]),t[:40]); v2[k]=v2.get(k,0)+1
        pg.evaluate(BTN,'Effacer'); v3=[]
        for j in range(4): pg.evaluate(CL,[10+dx*(j+.5),440,None,None]); run(pg,300); v3.append(T(pg)[0].split(' ¦ ')[0])
        print(w,'1re boule',vu,'; 2e boule',v2,'; paires du bas',v3,errs[:2]); cx.close()
        errs=[]; cx,pg=open_page(br,IDS[3],w,errs=errs); pg.evaluate(SETR,[0,23]); run(pg,3000); R=min(88,(W-20)/4-13); cy=164+R; ML=[31,28,31,30,31,30,31,31,30,31,30,31]; MN="janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(); ok=0
        for m in range(12):
            d=sum(ML[:m])+14; a=(d+.5)/365*2*math.pi-math.pi/2; c=pg.evaluate(CL,[10+(W-20)*.75+math.cos(a)*(R-7),cy+math.sin(a)*(R-7),None,None]); run(pg,200); t=T(pg)[0]; ok+=c=='pointer' and ('15 '+MN[m] in t or '14 '+MN[m] in t or '16 '+MN[m] in t)
        a=.7; pg.evaluate(CL,[10+(W-20)*.25+math.cos(a)*(R-7),cy+math.sin(a)*(R-7),None,None]); run(pg,1500); n1=pg.evaluate(VAL,0); g=[]
        for n in (5,40,79): pg.evaluate(CL,[W*.5,540,65+n/80*(W-26-65),530]); run(pg,200); g.append(pg.evaluate(VAL,0))
        print(w,'dates choisies',ok,'/12 ; ajout à gauche, n =',n1,'; graphe à 5, 40, 79 →',g,errs[:2]); cx.close()
        errs=[]; cx,pg=open_page(br,IDS[4],w,errs=errs); pg.evaluate(SETR,[0,2]); run(pg,300); g=[]
        for j,y in enumerate((198,284,370)): pg.evaluate(CL,[W/2,y,None,None]); run(pg,300); g.append(T(pg)[0].split(' ¦ ')[0])
        lo=lambda q:math.log10(q/(1-q)); XX=lambda l:30+(l+3.25)/8.75*(W-60); c=pg.evaluate(CL,[XX(lo(.02)),90+360+8+83,XX(lo(.1)),549]); run(pg,300); print(w,'tests cliqués 1, 2, 3 →',g,'; départ glissé à 10 % →',c,pg.evaluate(VAL,0),errs[:2]); cx.close()
    br.close()
