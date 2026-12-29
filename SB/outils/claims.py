"""Vérifie par simulation les phrases chiffrées des notes (points 1, 3 à 7, 11, 25)"""
import numpy as np, math
from scipy import stats
from alea import *
R=np.random.default_rng(1)
# 1 : rapport des erreurs standard à ρ = 0,8 et 0,1 (tirage de la démo)
for ro in (.8,.1):
    r=rng(14*9973+12); Z=np.array([randn(r) for _ in range(36)]).reshape(12,3); b=140+15*math.sqrt(ro)*Z[:,0]; x=b+15*math.sqrt(1-ro)*Z[:,1]; y=b-5+15*math.sqrt(1-ro)*Z[:,2]; es=(y-x).std(ddof=1)/12**.5; ei=math.sqrt(x.var(ddof=1)/12+y.var(ddof=1)/12); print('apparié ρ',ro,'d̄',(y-x).mean(),'ES',ei,es,'rapport',ei/es,'p',stats.ttest_rel(y,x).pvalue,stats.ttest_ind(y,x,equal_var=False).pvalue,'r obs',np.corrcoef(x,y)[0,1],'hausses',(y>x).sum())
# 4 : puissance à n = 12, baisse 5, ρ = 0,8
M=40000; Z=R.standard_normal((M,12,3)); b=15*math.sqrt(.8)*Z[:,:,0]; X=b+15*math.sqrt(.2)*Z[:,:,1]; Y=b-5+15*math.sqrt(.2)*Z[:,:,2]; print('puissance apparié',(stats.ttest_rel(Y,X,axis=1).pvalue<.05).mean(),'Welch',(stats.ttest_ind(Y,X,axis=1,equal_var=False).pvalue<.05).mean())
# 3 : alignement (corrélation quantile-quantile) du tirage 1859
P=stats.norm.ppf((np.arange(1,25)-.5)/24); r=rng(1859); z=np.sort([gauss(r) for _ in range(24)]); c0=np.corrcoef(z,P)[0,1]; S=np.sort(R.standard_normal((40000,24)),1); S=S-S.mean(1,keepdims=True); c=(S@P)/np.sqrt((S**2).sum(1)*(P@P)); print('alignement démo',c0,'dépassé par',(c>c0).mean(),'des tirages')
g=stats.skew(R.standard_normal((40000,24)),axis=1); print('24 normales : |g1| > 0,7 dans',(abs(g)>.7).mean())
# 5, 6, 7
r=rng(3); pop=np.array([1 if r()<.78-.56*i/24 else 0 for j in range(16) for i in range(25)]); near=pop[np.arange(400)%25<8]
A=np.array([R.permutation(pop)[:40].mean() for _ in range(20000)]); B=np.array([R.permutation(near)[:40].mean() for _ in range(20000)]); print('écart absolu moyen, au hasard',abs(A-A.mean()).mean(),'devant',abs(B-B.mean()).mean()); print('P(sondage de 40 >= 80 %)',(A>=.8).mean(),'; sur 201 :',1-(1-(A>=.8).mean())**201, '; >=75 %',1-(1-(A>=.75).mean())**201)
print('Fisher 95 % :',stats.binom.interval(.95,1000,stats.fisher_exact([[8,2],[3,7]])[1]))
Z=R.standard_normal((20000,100,3)); T=125+15*math.sqrt(.6)*Z[:,:,0]; X=np.floor(T+15*math.sqrt(.4)*Z[:,:,1]+.5); Y=np.floor(T+15*math.sqrt(.4)*Z[:,:,2]+.5); o=np.argsort(-X,1)[:,:10]; tk=lambda V:np.take_along_axis(V,o,1).mean(1); d=tk(Y)-(125+.6*(tk(X)-125)); print('régression : écart absolu moyen à la prévision',abs(d).mean(),'; sd',d.std())
# baisse de régression apparié : rien
def tir(nb,r):
    a=list(range(400)); L=[]
    for q in range(nb): z=q+int(r()*(len(a)-q)); a[q],a[z]=a[z],a[q]; L.append(a[q])
    return pop[L].mean()
r=rng(226); s=np.array([tir(40,r) for _ in range(201)]); print('graine 226 : max',s.max(),'min',s.min(),'indice',s.argmax(), 'moy',s.mean(),s.std(ddof=1))
