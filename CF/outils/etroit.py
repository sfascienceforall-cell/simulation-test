"""captures v3 à 390 et 360 px (DPR 2) : quatre moments par démo, puis les cas signalés"""
from lib import *; from sheet import sheet
O='/home/claude/vague7/CF/v3/'
T={IDS[0]:(3.4,8.6,11,14),IDS[1]:(3.2,8.8,12,14.9),IDS[2]:(4,9.6,12,16),IDS[3]:(3.8,6.5,12,18)}
R="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}"
S="([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('select'); e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}"
with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in IDS:
        for w in (390,360):
            errs=[]; cx,pg=open_page(br,sid,w,errs=errs,dsf=2); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); t0=.3; fs=[]
            for t in T[sid]: run(pg,(t-t0)*1000); t0=t; f=f'/tmp/et-{t}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f'{O}{sid}-{w}.png',4); print(errs[:2]); cx.close()
    fs=[]
    for w in (390,360):
        cx,pg=open_page(br,IDS[1],w,dsf=2); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}')
        for k,(a,c,la,lc) in enumerate((('Ni','Pb',-2,0),('Pb','Ni',0,-2))): pg.evaluate(S,[0,a]); pg.evaluate(S,[1,c]); pg.evaluate(R,[2,la]); pg.evaluate(R,[3,lc]); pg.evaluate(R,[4,50]); run(pg,900); f=f'/tmp/et-p{w}{k}.png'; shot(pg,f); fs.append(f)
        cx.close(); cx,pg=open_page(br,IDS[2],w,dsf=2); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); pg.evaluate(R,[1,.02]); pg.evaluate(R,[2,10]); pg.evaluate(R,[3,2]); run(pg,900); f=f'/tmp/et-d{w}.png'; shot(pg,f); fs.append(f); cx.close()
        cx,pg=open_page(br,IDS[0],w,dsf=2); pg.add_style_tag(content='.sfa-bottom,.sfa-tabbar{display:none!important}'); pg.evaluate(S,[0,'h2o2']); pg.evaluate(R,[1,2]); run(pg,1700); f=f'/tmp/et-e{w}.png'; shot(pg,f); fs.append(f); cx.close()
    sheet(fs,O+'cas-signales-390-360.png',4); br.close()
