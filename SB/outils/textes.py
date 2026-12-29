"""Titre, sous-titre, lectures et note, pour des réglages inhabituels : à relire"""
import sys,re; _a=sys.argv; sys.argv=['x']; from inter import SETR,SETS,SEG,BTN,CHK; from lib import *; sys.argv=_a
R,S,B,K=(lambda i,v:(SETR,[i,v])),(lambda i,j:(SEG,[i,j])),(lambda t:(BTN,t)),(lambda i:(CHK,i)); M=lambda i,v:(SETS,[i,v])
CAS={0:[[R(0,.1)],[K(2)],[R(0,1)],[K(2),R(0,1)],[S(1,1)]],
1:[[R(0,0)],[R(0,1)],[S(3,1)],[R(0,.95),R(1,5)],[S(2,1),R(0,0)],[R(0,.6),R(1,50)]],
2:[[B('Effacer')],[M(0,'conv')],[B('Un sondage')],[B('200')],[R(1,10)],[M(0,'syst'),B('200')],[M(0,'grap'),B('200')],[M(0,'alea'),R(1,100),B('200')]],
3:[[R(3,6)],[R(2,0),R(1,0)],[R(2,.95),R(1,12)],[R(3,40),R(2,0)],[S(0,2)]],
4:[[R(1,0)],[R(1,1),R(0,1),R(2,1),R(3,1)],[R(0,25),R(1,25),R(2,25),R(3,24)],[R(0,8),R(1,2),R(2,3),R(3,7)],[B('Refaire')],[B('1 000')],[R(0,0),R(1,0)]],
5:[[R(1,0)],[R(2,0)],[R(3,.05)],[R(3,.6)],[S(0,2)],[R(1,.7),R(2,.7),R(3,0),S(0,1),R(4,50)],[S(0,0)],[R(1,.1),R(2,.1)]]}
with sync_playwright() as p:
    br=p.chromium.launch()
    for i,L in CAS.items():
        if len(sys.argv)>1 and str(i) not in sys.argv[1]: continue
        cx,pg=open_page(br,IDS[i],538); print('=====',IDS[i])
        for cas in L:
            for f,a in cas: pg.evaluate(f,a); run(pg,1500,100)
            run(pg,3500,100); s=pg.evaluate(STATE); H=sorted([t for t in s['texts'] if t['ym']<80],key=lambda t:(round(t['ym']/14),t['x0'])); print('-',[a for f,a in cas],'\n   TITRE',''.join(t['t'] for t in H if t['ym']<50),'|',''.join(t['t'] for t in H if t['ym']>=50),'\n   LECT ',' ; '.join(s['ro']),'\n   NOTE ',s['nt'][:520])
        cx.close()
    br.close()
