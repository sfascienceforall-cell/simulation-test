import numpy as np, math
from alea import *
# X -> z, x, y ; Z à trois niveaux équiprobables (−1,2247 ; 0 ; +1,2247)
L=[]; Zv=np.array([-1.5**.5,0,1.5**.5]); N=200
for g in range(1,6000):
    u=mat([g],N*7)[0].reshape(N,7); z=np.floor(u[:,0]*3).astype(int); e1=np.sqrt(-2*np.log(1-u[:,1]))*np.cos(2*np.pi*u[:,2]); e2=np.sqrt(-2*np.log(1-u[:,3]))*np.cos(2*np.pi*u[:,4]); e3=np.sqrt(-2*np.log(1-u[:,5]))*np.cos(2*np.pi*u[:,6])
    Z=Zv[z]; X=.7*Z+math.sqrt(.51)*e1; Y=.7*Z+.7*e2; rr=lambda a,b:np.corrcoef(a,b)[0,1]; r=rr(X,Y); g3=[rr(X[z==k],Y[z==k]) for k in range(3)]; n3=np.bincount(z,minlength=3); rxz,ryz=rr(X,Z),rr(Y,Z); pa=(r-rxz*ryz)/math.sqrt((1-rxz**2)*(1-ryz**2)); ra=rr(e3,Y)
    c=abs(r-.495)*20+sum(abs(v) for v in g3)*8+abs(pa)*10+max(abs(n3-66.7))/6+abs(ra)*10+20*(np.abs(X).max()>3.2)+20*(np.abs(Y).max()>3.4)+abs(X.mean())*5
    L.append((c,g,r,g3,n3.tolist(),pa,ra,X.min(),X.max(),Y.min(),Y.max(),np.polyfit(X,Y,1)[0]))
for l in sorted(L,key=lambda v:v[0])[:4]: print(l)
print('--- plus honnête'); M=[l for l in L if all(.03<=abs(v)<=.1 for v in l[3]) and min(l[3])<0<max(l[3]) and abs(l[5])<.05 and .47<l[2]<.52 and min(l[4])>60 and .02<abs(l[6])<.07 and abs(l[7])<2.9 and l[8]<2.9]
for l in sorted(M,key=lambda v:v[0])[:5]: print([round(float(v),3) if not isinstance(v,list) else [round(float(q),3) for q in v] for v in l])
