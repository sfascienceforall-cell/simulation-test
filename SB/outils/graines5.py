from alea import *
from scipy.stats import hypergeom
P=[hypergeom.pmf(k,20,11,10) for k in range(0,11)]; L=[]
def tirer(r,N,R1):
    a=list(range(N)); o=[0]*N
    for i in range(R1):
        z=i+int(r()*(N-i)); a[i],a[z]=a[z],a[i]; o[a[i]]=1
    return o
for g in range(1,1200):
    r=rng(g); K=[]
    for i in range(1000):
        K.append(sum(tirer(r,20,10)[:11]))
        if i==7 and not (len(set(K[:3]))==3 and len(set(K))>=4 and all(3<k<8 for k in K[:3])): break
    if len(K)<1000: continue
    rare=sum(k<=3 or k>=8 for k in K); c=sum((K.count(k)-1000*P[k])**2/(1000*P[k]) for k in range(1,11))
    L.append((abs(rare-69.8)/2+c,g,rare,K[:8],[K.count(k) for k in range(1,11)]))
for l in sorted(L)[:4]: print(l)
print([round(1000*p,1) for p in P[1:]])
