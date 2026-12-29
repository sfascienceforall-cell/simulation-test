"""Générateur du site refait en Python (mulberry32 et Box-Muller), indépendamment de la page"""
import math, numpy as np
def rng(seed):
    a=[seed&0xffffffff]
    def f():
        a[0]=(a[0]+0x6D2B79F5)&0xffffffff; t=a[0]; t=((t^(t>>15))*(t|1))&0xffffffff; t^=(t+(((t^(t>>7))*(t|61))&0xffffffff))&0xffffffff; return ((t^(t>>14))&0xffffffff)/4294967296
    return f
def gauss(r): return math.sqrt(-2*math.log(1-r()))*math.cos(2*math.pi*r())          # SFA.st.gauss (ch. 4, 5)
def randn(r):                                                                       # ST.randn local (ch. 8 à 10)
    u=0
    while u==0: u=r()
    v=r(); return math.sqrt(-2*math.log(u))*math.cos(2*math.pi*v)
def mat(seeds,m):
    """m nombres uniformes par graine, d'un coup (état = graine + (k+1)·C)"""
    M=np.uint64(0xffffffff); a=(np.asarray(seeds,dtype=np.uint64)[:,None]+np.arange(1,m+1,dtype=np.uint64)[None,:]*np.uint64(0x6D2B79F5))&M
    t=((a^(a>>np.uint64(15)))*(a|np.uint64(1)))&M; t=t^((t+(((t^(t>>np.uint64(7)))*(t|np.uint64(61)))&M))&M); return ((t^(t>>np.uint64(14)))&M).astype(float)/4294967296
def gmat(seeds,m):
    u=mat(seeds,2*m); return np.sqrt(-2*np.log(1-u[:,0::2]))*np.cos(2*np.pi*u[:,1::2])
