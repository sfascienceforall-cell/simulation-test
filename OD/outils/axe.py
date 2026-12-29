"""axe.py : axe des températures de l'eau, calcul indépendant (scipy PCHIP, IAPWS-IF97 et IAPWS 2011) : angles au point triple et coudes"""
import math,sys
def if97(T):
    n=[1167.0521452767,-724213.16703206,-17.073846940092,12020.82470247,-3232555.0322333,14.91510861353,-4823.2657361591,405113.40542057,-.23855557567849,650.17534844798]
    v=T+n[8]/(T-n[9]); A=v*v+n[0]*v+n[1]; B=n[2]*v*v+n[3]*v+n[4]; C=n[5]*v*v+n[6]*v+n[7]; return (2*C/(-B+math.sqrt(B*B-4*A*C)))**4/.101325
def isub(T):
    t=T/273.16; return 611.657/101325*math.exp(1/t*sum(a*t**b for a,b in((-21.2144006,.00333333333),(27.3203819,1.20666667),(-6.1059813,1.70333333))))
N=[[(-40,0),(0.01,.25),(100,.53),(373.946,.86),(450,1)],[(-40,0),(0.01,.28),(100,.54),(373.946,.86),(450,1)]]
if __name__=="__main__":
  import numpy as np
  from scipy.interpolate import PchipInterpolator
  for nd in N:
      x,y=zip(*nd); f=PchipInterpolator(x,y)
      for w,h in ((372,138),(249,138),(392,138)):
          X=lambda t:float(f(t))*w; Y=lambda p:math.log10(p)/7*h
          def ang(fp,a,b): return math.degrees(math.atan2(Y(fp(b+273.15))-Y(fp(a+273.15)),X(b)-X(a)))
          s=ang(isub,-.5,.01); v=ang(if97,.01,.51)
          # plus grand changement de direction entre deux segments de 4 px
          def coude(fp,a,b):
              T=np.linspace(a,b,4000); P=[(X(t),Y(fp(t+273.15))) for t in T]; Q=[P[0]]
              for p in P:
                  if math.hypot(p[0]-Q[-1][0],p[1]-Q[-1][1])>=6: Q.append(p)
              A=[math.degrees(math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0])) for i in range(len(Q)-1)]; return max((abs(A[i+1]-A[i]),round(A[i],1),round(A[i+1],1)) for i in range(len(A)-1))
          print(nd[1],w,'solide-gaz %.1f°, liquide-gaz %.1f°, gaz %.1f°'%(s,v,180-s+v),'coudes',coude(isub,-39.9,0),coude(if97,.02,373.9),'x(-10)',round(X(0)-X(-10)),'x(-20)',round(X(0)-X(-20)),'x(0)',round(X(0)))
