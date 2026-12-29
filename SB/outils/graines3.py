"""Graines des sondages de la démo : premier sondage près de la moyenne, moyennes et écarts-types proches de la théorie, et aucune valeur extrême rare (point 25)"""
import numpy as np
from alea import *
r=rng(3); pop=[1 if r()<.78-.56*i/24 else 0 for j in range(16) for i in range(25)]; pp=np.array(pop)
def tir(a,nb,r):
    a=list(a); s=0
    for q in range(nb): z=q+int(r()*(len(a)-q)); a[q],a[z]=a[z],a[q]; s+=pop[a[q]]
    return s/nb
TOUT=range(400); PRES=[q for q in range(400) if q%25<8]
R=np.random.default_rng(5); 
for nom,P in (('alea',TOUT),('conv',PRES)):
    for nb in (40,100):
        v=pp[list(P)]; M=np.array([[R.permutation(v)[:nb].mean() for _ in range(200)] for _ in range(300)]); print(nom,nb,'max des 200 : quantiles 5, 50, 95 %',np.quantile(M.max(1),[.05,.5,.95]),'min',np.quantile(M.min(1),[.05,.5,.95]),'moy',M.mean(),'sd',M.std())
out=[]
for g in range(1,700):
    r=rng(g); A=[tir(TOUT,40,r) for _ in range(201)]
    if A[0] not in (.475,.5) or not (.65<=max(A)<=.7 and .275<=min(A)<=.325): continue
    r=rng(g+1); B=[tir(TOUT,100,r) for _ in range(200)]
    if not (.58<=max(B)<=.62 and .35<=min(B)<=.39): continue
    out.append((abs(np.mean(A)-.4825)*400+abs(np.std(A,ddof=1)-.0751)*400+abs(np.mean(B)-.4825)*400+abs(np.std(B,ddof=1)-.0434)*400,g,A[0],np.mean(A),np.std(A,ddof=1),max(A),min(A),np.mean(B),np.std(B,ddof=1),max(B),min(B)))
print([[round(float(v),4) for v in l] for l in sorted(out)[:5]])
for g in (140,):
    r=rng(g); A=[tir(PRES,40,r) for _ in range(201)]; r=rng(g+1); B=[tir(PRES,100,r) for _ in range(200)]; print('conv',A[0],np.mean(A),np.std(A,ddof=1),max(A),min(A),np.mean(B),np.std(B,ddof=1),max(B),min(B))
