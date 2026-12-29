"""Choix des graines de la démo (tirages représentatifs), refait en Python"""
import numpy as np, math, sys
from scipy import stats
from alea import *
q=sys.argv[1]
if q=='henry':
    P=stats.norm.ppf((np.arange(1,25)-.5)/24); L=[]
    for s in range(1,4000):
        r=rng(s); z=np.array([gauss(r) for _ in range(24)]); zs=np.sort(z); ppc=np.corrcoef(zs,P)[0,1]; x=8*np.exp(.7*z)
        c=abs(z.mean())/.1+abs(z.std(ddof=1)-1)/.05+(1-ppc)/.002+abs(np.median(z)-z.mean())/.05+max(0,x.max()-38)+max(0,28-x.max()); L.append((c,s,ppc,x.mean(),np.median(x),x.std(ddof=1),stats.skew(x),stats.skew(z),x.max(),x.min(),np.exp(np.log(x).mean())))
    for l in sorted(L)[:8]: print([round(float(v),3) for v in l])
if q=='regres':
    L=[]
    for s in range(1,6000):
        r=rng(s); a=np.array([(gauss(r),gauss(r),gauss(r)) for _ in range(100)]); T=125+15*math.sqrt(.6)*a[:,0]; X=T+15*math.sqrt(.4)*a[:,1]; Y=T+15*math.sqrt(.4)*a[:,2]; o=np.argsort(-X)[:10]; m1,m2,h=X[o].mean(),Y[o].mean(),T[o].mean(); rr=np.corrcoef(X,Y)[0,1]
        o3=np.argsort(X)[:10]
        c=abs(X.mean()-125)/.4+abs(Y.mean()-125)/.4+abs(m1-151.3)/1+abs(m2-(125+.6*(m1-125)))/.5+abs(h-m2)/.5+abs(rr-.6)/.03+abs(X.std(ddof=1)-15)/.5+abs(Y.std(ddof=1)-15)/.5+10*(np.min(np.abs(np.diff(np.sort(X)[-11:-9])))<.6)+10*(X.max()>174 or Y.max()>174 or X.min()<76 or Y.min()<76)
        L.append((c,s,X.mean(),Y.mean(),m1,m2,h,rr,X.max(),X.min(),Y.max(),Y.min(),(Y[o]>X[o]).sum(),(X[o]>T[o]).sum(),X[o3].mean(),Y[o3].mean()))
    for l in sorted(L)[:8]: print([round(float(v),2) for v in l])
