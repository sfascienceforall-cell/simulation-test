import numpy as np, math
from alea import *
r=rng(1623); assert abs(gauss(r)-gmat([1623],3)[0,0])<1e-12
L=[]; R=lambda v:round(v,1); eq=lambda a,b:abs(a-b)<1e-6
for lo in range(1,240000,4000):
    sd=np.arange(lo,lo+4000); A=gmat(sd,300).reshape(4000,100,3); T=125+15*math.sqrt(.6)*A[:,:,0]; X=T+15*math.sqrt(.4)*A[:,:,1]; Y=T+15*math.sqrt(.4)*A[:,:,2]; X=np.floor(X+.5); Y=np.floor(Y+.5); o=np.argsort(-X,1)[:,:10]; tk=lambda V:np.take_along_axis(V,o,1).mean(1); M1,M2,H=tk(X),tk(Y),tk(T)
    ok=(abs(M1-151.6)<1.6)&(abs(M2-125-.6*(M1-125))<.5)&(abs(H-M2)<.4)&(abs(X.mean(1)-125)<.6)&(abs(Y.mean(1)-125)<.6)&(X.max(1)<174)&(Y.max(1)<174)&(X.min(1)>75)&(Y.min(1)>75)
    for q in np.where(ok)[0]:
        m1,m2,h=float(M1[q]),float(M2[q]),float(H[q]); x,y=X[q],Y[q]; rr=np.corrcoef(x,y)[0,1]
        if abs(rr-.6)>.05: continue
        if not(eq(R(m1)-R(m2),R(m1-m2)) and eq(125+R(h-125)+R(m1-h),R(m1)) and eq(125+R(h-125)+R(m2-h),R(m2)) and eq(125+R(m1-125),R(m1)) and eq(R(125+.6*R(m1-125)),R(125+.6*(m1-125)))): continue
        g=np.sort(x)[-11:-9]
        if g[1]-g[0]<2: continue
        mx=max(np.bincount(np.floor((x-73.5)/3).astype(int)).max(),np.bincount(np.floor((y-73.5)/3).astype(int)).max()); mb=max(np.bincount(np.floor((x-72.5)/4).astype(int)).max(),np.bincount(np.floor((y-72.5)/4).astype(int)).max())
        L.append((mx+.6*mb+abs(x.std(ddof=1)-15)+abs(rr-.6)*20+abs(x.mean()-125)+abs(y.mean()-125),lo+q,mx,mb,x.mean(),y.mean(),m1,m2,h,rr,x.std(ddof=1),y.std(ddof=1),(y[o[q]]>x[o[q]]).sum(),(x[o[q]]>T[q][o[q]]).sum(),m2-h))
for l in sorted(L)[:10]: print([round(float(v),2) for v in l])
