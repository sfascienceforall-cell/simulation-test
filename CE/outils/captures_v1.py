"""seconde moitié des démos (538 px, DPR 2) et studio (538 px), avec la vraie police"""
from lib import *; from sheet import sheet
OUT='/home/claude/vague7/CE/v1/'
T={'uc-c07-vitesses-initiales':(19.5,24.5,31),'uc-c07-arrhenius-lineaire':(13,14.2,21),'uc-c07-pharmacocinetique':(14.5,18,25),'uc-c07-michaelis-menten':(17,21.5,26),'uc-L08-cryoscopie':(15.5,18.6,25.5)}
S={'uc-c07-vitesses-initiales':(3,9),'uc-c07-arrhenius-lineaire':(3.3,9),'uc-c07-pharmacocinetique':(7,14),'uc-c07-michaelis-menten':(4.8,17),'uc-L08-cryoscopie':(4,9)}
with sync_playwright() as p:
    br=p.chromium.launch(); al=[]
    for sid in IDS:
        for st,L in ((False,T[sid]),(True,S[sid])):
            errs=[]; cx,pg=open_page(br,sid,538,errs=errs,dsf=2,studio=st); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in L:
                run(pg,(t-t0)*1000,50); t0=t; f=f"{OUT}{sid}-{'studio' if st else '538'}-{t:04.1f}s.png"; shot(pg,f); fs.append(f)
            o=f"{OUT}{sid}-{'studio' if st else 'suite'}.png"; sheet(fs,o,len(fs)); al.append(o); print(sid,st,errs[:2]); cx.close()
    br.close()
from PIL import Image
for k,nm in ((0,'suite'),(1,'studio')):
    ims=[Image.open(o).convert('RGB') for o in al[k::2]]; ims=[i.resize((round(i.width*.42),round(i.height*.42))) for i in ims]; W=max(i.width for i in ims); H=sum(i.height+6 for i in ims); s=Image.new('RGB',(W,H),'white'); y=0
    for i in ims: s.paste(i,(0,y)); y+=i.height+6
    s.save('/tmp/all-'+nm+'.png')
