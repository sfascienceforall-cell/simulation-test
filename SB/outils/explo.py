import numpy as np, math
from scipy import stats
from alea import *
# 1 log-qq d'origine
r=rng(21); z=np.sort([gauss(r) for _ in range(300)]); x=np.exp(math.log(8)+.7*z); print('log-qq orig: moy',x.mean(),'med',np.median(x),'g1',stats.skew(x),'max',x.max(),'ln: moy',np.log(x).mean(),'med',np.median(np.log(x)),'g1',stats.skew(np.log(x)))
# 2 regression moyenne
r=rng(8); a=[(gauss(r),gauss(r)) for _ in range(300)]; z1=np.array([q[0] for q in a]); e=np.array([q[1] for q in a]); X=125+15*z1; Y=125+15*(.6*z1+.8*e); s=np.argsort(-X)[:30]; print('regr orig',X[s].mean(),Y[s].mean(),125+.6*(X[s].mean()-125), 'pop',X.mean(),Y.mean())
# 3 biais
r=rng(3); pop=np.array([[1 if r()<.78-.56*i/24 else 0 for i in range(25)] for j in range(16)]); print('pop',pop.sum()/400,'colonnes',pop.sum(0)); 
for n in (10,40,100):
    m=2*n; idx=sorted(range(400),key=lambda u:(u%25,u))[:m]; print('conv orig n',n,np.mean(pop.flatten()[idx]))
for c in (5,6,8): print('conv',c,'colonnes',pop[:,:c].mean(), pop[:,-c:].mean())
print('syst',pop.mean(0), pop.mean(0).std()); print('rues',pop.mean(1).round(2), pop.mean(1).std())
# 4 apparié
N=12; r=rng(14*9973+N); zb=[];z1=[];z2=[]
for i in range(N): zb.append(randn(r)); z1.append(randn(r)); z2.append(randn(r))
zb,z1,z2=map(np.array,(zb,z1,z2)); sb=15*math.sqrt(.8); sw=15*math.sqrt(.2); x=140+sb*zb+sw*z1; y=140+sb*zb-5+sw*z2
print('app',x.round(1),y.round(1),'diff',(y-x).round(1)); print(stats.ttest_rel(y,x),stats.ttest_ind(y,x,equal_var=False),stats.ttest_ind(y,x), 'r',np.corrcoef(x,y)[0,1],'sd',(y-x).std(ddof=1),x.std(ddof=1),y.std(ddof=1))
# 5 fisher
t=[[8,2],[3,7]]; print('fisher',stats.fisher_exact(t),stats.chi2_contingency(t,correction=False)[:2],stats.chi2_contingency(t)[:2],stats.chi2_contingency(t)[3])
# 6
N=200; r=rng(31415+N); Z=[];X=[];Y=[]
for i in range(N):
    zz=randn(r); xx=.7*zz+math.sqrt(1-.49)*randn(r); yy=.7*zz+0*xx+.7*randn(r); Z.append(zz);X.append(xx);Y.append(yy)
Z,X,Y=map(np.array,(Z,X,Y)); rr=lambda a,b:np.corrcoef(a,b)[0,1]; rxy,rxz,ryz=rr(X,Y),rr(X,Z),rr(Y,Z); print('caf r',rxy,rxz,ryz,'part',(rxy-rxz*ryz)/math.sqrt((1-rxz**2)*(1-ryz**2)),'pente',np.polyfit(X,Y,1)[0]); 
g=np.where(Z<-.43,0,np.where(Z<.43,1,2)); print([(int((g==k).sum()),round(rr(X[g==k],Y[g==k]),2),round(np.polyfit(X[g==k],Y[g==k],1)[0],2)) for k in range(3)], X.min(),X.max(),Y.min(),Y.max())
