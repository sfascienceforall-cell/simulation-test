"""Planche des points du contrôle final : ../v2/refus.png"""
import sys; _a=sys.argv; sys.argv=['x']; from inter import LIST; from cas import agir, CL; from lib import *; from sheet import sheet; sys.argv=_a
C=[(0,'0=0;1=8;2=1;@4200;c:LI3;@900'),(0,'0=0;1=8;2=1;@4200;c:LI3;@4000'),(0,'0=0;1=8;2=1;@4200;c:LI3;@4000;c:LI2;@4000'),(0,'0=1;1=16;2=1;@4200;c:LI15;@1900'),(0,'d:17500;2=0;@4000'),(0,'0=1;1=8;2=0;@800;t:170,160;@1200'),(0,'0=1;1=5;2=0;@800;t:-170,-160;@1200'),(0,'0=0;1=300;2=0;@1500;t:-160,150;@1200'),(0,'0=1;1=14;2=1;@4200'),(1,'S0'),(1,'S1'),(1,'S2'),(2,'E'),(4,'P')]
fs=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w in (538,390):
        for m,(k,cas) in enumerate(C):
            cx,pg=open_page(br,IDS[k],w,dsf=1); L=pg.evaluate(LIST); cwd=pg.evaluate("document.querySelector('.simhost canvas').clientWidth"); W=min(600,max(335,cwd))
            if k: cas={'S0':'0=0.5;1=2;3=1000;4=1;@1500','S1':'0=0.5;1=0;4=1;@1500','S2':'0=20;1=1;4=1;@1500','E':'0=1;1=1.4;2=5;3=5;4=33;b:Défi;@300','P':'0=0;1=20;2=6;@1500'}[cas]
            for z in cas.split(';'):
                if z[:4]=='c:LI': i=int(z[4:]); n=int(pg.evaluate("document.querySelectorAll('.simhost .ctl')[1].querySelector('input').value")); cw=(W-52)/n; pg.evaluate(CL,([26+cw*(i+1),430] if n<=12 else [W/2,226])+[None,None]); run(pg,50)
                elif z[:2]=='d:': run(pg,float(z[2:])-300)
                elif z[:2]=='t:': dx,dy=map(float,z[2:].split(',')); pg.evaluate(CL,[W/2+3,130,W/2+3+dx,130+dy]); run(pg,50)
                else: agir(pg,z,L)
            s=pg.evaluate(STATE); a=analyse(s); print(w,k,cas,[x for x in s['ro']][:3],a[:3]); f=f'/tmp/ba/rf-{w}-{m}.png'; shot(pg,f); fs.append(f); cx.close()
    br.close()
sheet(fs,'/home/claude/vague7/BA/v2/refus.png',len(C))
