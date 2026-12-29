"""captures du lot : 538 px (DPR 2) aux instants clés, studio 538, 390 et 360 px, page entière 1280, planche générale.  python3 captures.py <dossier v1>"""
import sys, os; from lib import *; from sheet import sheet; from PIL import Image
O=sys.argv[1] if len(sys.argv)>1 else '/home/claude/vague7/BB/v1'; os.makedirs(O,exist_ok=True)
K={IDS[0]:[1,2.8,5.6,8.2,11.2,12.6,14.6,17.8,20.2,22.8,24.9,26.8,28.6,30.6],IDS[1]:[1,2.8,5.4,7.6,9.8,12.5,17.2,19.4,21.4,23.8,26,30.5],IDS[2]:[1,4.2,6,10,11.9,15,19.4,22.6,25.8,30],IDS[3]:[1,3.2,6,9.5,13,15.6,19.6,22.2,26,29.5]}
LIB={IDS[0]:['0=2;1=74;@300','0=2;1=100;@900'],IDS[1]:['0=1;1=1;2=1;3=1;@13000'],IDS[2]:['b:Nouveau;@4500','b:Défi;@300'],IDS[3]:['0=r4;@6500','0=x2;@9000;b:100;@400']}
from cas import agir
with sync_playwright() as p:
    br=p.chromium.launch(); lot=[]
    for sid in IDS:
        for nom,w,st,dsf in (('538',538,False,2),('studio',538,True,1),('390',390,False,2),('360',360,False,2)):
            errs=[]; cx,pg=open_page(br,sid,w,studio=st,dsf=dsf,errs=errs); prev=.3; fs=[]
            for t in K[sid]: run(pg,(t-prev)*1000,50); prev=t; f=f'/tmp/bb/cap-{len(fs):02d}.png'; shot(pg,f); fs.append(f); (os.system(f'cp {f} {O}/{sid}-538-{t:04.1f}s.png') if nom=='538' else 0)
            for c in LIB[sid]: agir(pg,c); f=f'/tmp/bb/cap-{len(fs):02d}.png'; shot(pg,f); fs.append(f)
            sheet(fs,f'{O}/{sid}-{nom}.png',7 if nom in('390','360') else 6); 
            if errs: print('ERREURS',sid,nom,errs[:3])
            if nom=='538': lot+=[f'{O}/{sid}-538-{t:04.1f}s.png' for t in K[sid]][1::max(1,len(K[sid])//5)][:5]
            cx.close()
        cx,pg=open_page(br,sid,1280,step=False,hook=False); pg.wait_for_timeout(6500); pg.screenshot(path=f'{O}/{sid}-page-1280.png',full_page=True); cx.close()
    br.close()
ims=[Image.open(f).convert('RGB') for f in lot]; w=472; ims=[i.resize((w,round(i.height*w/i.width)),Image.LANCZOS) for i in ims]; S=Image.new('RGB',(5*(w+8),4*(628)),'#888')
for k,i in enumerate(ims): S.paste(i,((k%5)*(w+8),(k//5)*628))
S.save(f'{O}/planche-lot.png'); print('planche',S.size,len(ims))
