#!/usr/bin/env python3
"""Géométries de départ (MMFF94 par RDKit ; cations et cycles réguliers calculés à la main) → src/dataAR.js, dataEF.js, dataSE.js, dataAC.js ; centièmes d'ångström"""
import numpy as np, json
from rdkit import Chem
from rdkit.Chem import AllChem, rdMolTransforms as T
S='/home/claude/vague7/OB/src/'
nrm=lambda v: v/np.linalg.norm(v)
def frame(P,o,x,pl):
    X=nrm(x); Y=nrm(pl-X*np.dot(pl,X)); Z=np.cross(X,Y); return (P-o)@np.array([X,Y,Z]).T
def confs(m,n=60,seed=7,win=12.0):
    AllChem.EmbedMultipleConfs(m,n,randomSeed=seed); r=AllChem.MMFFOptimizeMoleculeConfs(m,maxIters=4000); E=np.array([e for c,e in r]); E-=E.min(); return [(i,E[i]) for i in range(len(E)) if E[i]<win]
def idx(m,k): return next(a.GetIdx() for a in m.GetAtoms() if a.GetAtomMapNum()==k)
def mol(s):
    p=Chem.SmilesParserParams(); p.removeHs=False; m=Chem.AddHs(Chem.MolFromSmiles(s,p)); mp={a.GetAtomMapNum():a.GetIdx() for a in m.GetAtoms() if a.GetAtomMapNum()}; [a.SetAtomMapNum(0) for a in m.GetAtoms()]; return m,mp
def order(m,first):
    h=[a.GetIdx() for a in m.GetAtoms() if a.GetIdx() not in first and a.GetAtomicNum()>1]; H=[a.GetIdx() for a in m.GetAtoms() if a.GetIdx() not in first and a.GetAtomicNum()==1]; return list(first)+h+H
def dump(m,P,o,kek=False):
    if kek: m=Chem.Mol(m); Chem.Kekulize(m,clearAromaticFlags=True)
    inv={a:i for i,a in enumerate(o)}; e=' '.join(m.GetAtomWithIdx(a).GetSymbol() for a in o); hy=''
    for a in o:
        at=m.GetAtomWithIdx(a); hy+={'SP2':'s','SP':'l'}.get(str(at.GetHybridization()),'t') if at.GetAtomicNum()>1 else 't'
    b=[]
    for bd in m.GetBonds(): b+=[inv[bd.GetBeginAtomIdx()],inv[bd.GetEndAtomIdx()],{1.0:1,1.5:1.5,2.0:2,3.0:3}[bd.GetBondTypeAsDouble()]]
    return {'e':e,'h':hy,'p':[int(round(v*100)) for a in o for v in P[a]],'b':b}
def ecrit(f,com,D):
    t=json.dumps(D,separators=(',',':'))
    for k in ('e','h','p','b','n','q','z'): t=t.replace('"%s":'%k,k+':')
    open(S+f,'w',encoding='utf-8').write('/* '+com+' */\nvar GEO = '+t+';\n'); print(f,len(t))
# ---------- cycles : plan xz, normale +y, atomes du cycle d'abord, dans l'ordre du tour ----------
AR={}
def anneau(e,P,db,H):
    """e : symboles, P : positions (x,z) ou (x,y,z), db : liaisons doubles, H : indices portant un H (deux fois : sp3)"""
    P=[np.array([p[0],0,p[1]]) if len(p)==2 else np.array(p,float) for p in P]; n=len(P); E=list(e); Q=list(P); b=[]
    for i in range(n): j=(i+1)%n; b+=[i,j,2 if (i,j) in db or (j,i) in db else 1]
    for i in H:
        u=nrm(P[(i-1)%n]-P[i]); v=nrm(P[(i+1)%n]-P[i]); d=nrm(-(u+v)); E.append('H'); Q.append(P[i]+1.09*d); b+=[i,len(Q)-1,1]
    return {'e':' '.join(E),'h':'s'*n+'t'*(len(E)-n),'p':[round(v*100,1) if round(v*100,1)%1 else int(round(v*100)) for q in Q for v in q],'b':b,'n':n}
def poly(n,l,a0=90):
    r=l/(2*np.sin(np.pi/n)); return [(r*np.cos(np.radians(a0-360*k/n)),-r*np.sin(np.radians(a0-360*k/n))) for k in range(n)]
AR['benzene']=anneau('C'*6,poly(6,1.39),{(0,1),(2,3),(4,5)},range(6))
AR['cp3']=anneau('C'*3,poly(3,1.37),{(1,2)},range(3))
AR['cp5']=anneau('C'*5,poly(5,1.41),{(1,2),(3,4)},range(5))
AR['trop']=anneau('C'*7,poly(7,1.40),{(1,2),(3,4),(5,6)},range(7))
a,b=1.35/2,1.56/2; AR['cbd']=anneau('C'*4,[(-a,-b),(a,-b),(a,b),(-a,b)],{(0,1),(2,3)},range(4))
def cot(z,cc=1.34,c1=1.476):
    k=np.sqrt((c1**2-4*z*z)/2); r=cc/2+k; h=cc/2; L=[]
    p=[np.array([h,z,-r]),np.array([-h,z,-r])]
    for j in range(4):
        L+=p; p=[np.array([-q[2],-q[1],q[0]]) for q in p]     # quart de tour + réflexion (symétrie S4)
    # tour dans l'ordre : double 0-1, simple 1-2 …
    return L
def ordre(L):
    if np.linalg.norm(L[1]-L[2])>1.6: L=[L[j^1] for j in range(8)]
    return L
zt=.408; pl,tb=ordre(cot(0)),ordre(cot(zt))
AR['cot']=anneau('C'*8,tb,{(0,1),(2,3),(4,5),(6,7)},range(8))
def ang(a,b,c): u,v=a-b,c-b; return np.degrees(np.arccos(np.dot(u,v)/np.linalg.norm(u)/np.linalg.norm(v)))
def die(a,b,c,d):
    b0,b1,b2=a-b,c-b,d-c; b1=nrm(b1); v=b0-np.dot(b0,b1)*b1; w=b2-np.dot(b2,b1)*b1; return np.degrees(np.arctan2(np.dot(np.cross(b1,v),w),np.dot(v,w)))
print('COT baquet : C=C %.3f C–C %.3f angle %.1f dièdre C=C–C=C %.1f'%(np.linalg.norm(tb[0]-tb[1]),np.linalg.norm(tb[1]-tb[2]),ang(tb[0],tb[1],tb[2]),die(tb[0],tb[1],tb[2],tb[3])),'| plan : angle %.1f'%ang(pl[0],pl[1],pl[2]))
# hétérocycles, cyclopentadiène, naphtalène : MMFF94
for k,s,n in (('pyridine','[n:1]1[cH:2][cH:3][cH:4][cH:5][cH:6]1',6),('pyrrole','[nH:1]1[cH:2][cH:3][cH:4][cH:5]1',5),('furane','[o:1]1[cH:2][cH:3][cH:4][cH:5]1',5),('thiophene','[s:1]1[cH:2][cH:3][cH:4][cH:5]1',5),('imidazole','[nH:1]1[cH:2][n:3][cH:4][cH:5]1',5),('cpd','[CH2:1]1[CH:2]=[CH:3][CH:4]=[CH:5]1',5),('naph','[c:1]12[cH:2][cH:3][cH:4][cH:5][c:6]1[cH:7][cH:8][cH:9][cH:10]2',10)):
    m,mp=mol(s); confs(m,4); P=m.GetConformer(0).GetPositions(); R=[mp[i+1] for i in range(n)]; c=P[R].mean(0); X=P-c; U,_,V=np.linalg.svd(X[R]); nn=V[2]; u=X[R[0]]-nn*np.dot(X[R[0]],nn)
    if k=='naph': u=(X[mp[1]]-X[mp[6]])
    z=nrm(u); y=nn; x=np.cross(y,z); Q=np.c_[X@x,X@y,-(X@z)]; Q=np.c_[Q[:,0],Q[:,1],Q[:,2]]
    # sens du tour comme les autres cycles ; repère direct
    if np.linalg.det(np.array([x,y,-z]))<0: Q[:,0]*=-1
    AR[k]=dump(m,Q,order(m,R),True); AR[k]['n']=n; print(k,'plan à %.3f Å'%np.abs(Q[R][:,1]).max(),[round(float(np.linalg.norm(Q[R[i]]-Q[R[(i+1)%n]])),3) for i in range(n)])
ecrit('dataAR.js','géométries des cycles, en centièmes d’ångström (plan xz) : cycles réguliers calculés, cyclooctatétraène en baquet (p) et plan (q), hétérocycles MMFF94',AR)
# ---------- effets : chaînes (x vers le groupe attracteur, plan xy) et cations ----------
EF={}
for k,s in (('cl','[Cl:1][CH2:2][CH2:3][CH2:4][CH3:5]'),('f','[F:1][CH2:2][CH2:3][CH2:4][CH3:5]')):
    m,mp=mol(s); best=None
    for i,E in confs(m):
        c=m.GetConformer(i); t=[abs(T.GetDihedralDeg(c,mp[j],mp[j+1],mp[j+2],mp[j+3])) for j in (1,2)]
        if min(t)>170: best=i
    P=m.GetConformer(best).GetPositions(); c=P[[mp[i] for i in range(1,6)]].mean(0); Q=frame(P,c,P[mp[2]]-P[mp[4]],P[mp[2]]-(P[mp[1]]+P[mp[3]])/2); EF[k]=dump(m,Q,order(m,[mp[i] for i in range(1,6)])); print(k,Q[mp[1]].round(2),Q[mp[5]].round(2))
for k,s,n in (('al','[O:1]=[CH:2][CH:3]=[CH2:4]',4),('ph','[OH:1][c:2]1[cH:3][cH:4][cH:5][cH:6][cH:7]1',7)):
    m,mp=mol(s); best=None
    for i,E in confs(m):
        c=m.GetConformer(i)
        t=abs(T.GetDihedralDeg(c,mp[1],mp[2],mp[3],mp[4])) if k=='al' else abs(T.GetDihedralDeg(c,mp[5],mp[1],mp[2],mp[3])) if k=='me' else 180
        if t>170 and (best is None or E<best[1]): best=(i,E)
    if best is None: print(k,'pas de conformère trans'); continue
    P=m.GetConformer(best[0]).GetPositions(); K=[mp[1],mp[2],mp[3],mp[4]] if k=='al' else [mp[1],mp[2],mp[3],mp[5]] if k=='me' else [mp[i] for i in range(1,8)]
    c=P[K].mean(0); Q=frame(P,c,(P[mp[1]]-P[mp[4]]) if k=='al' else (P[mp[5]]-P[mp[3]]) if k=='me' else P[mp[1]]-P[mp[2]],P[mp[2]]-(P[mp[1]]+P[mp[3]])/2); Q=np.c_[Q[:,0],-Q[:,2],Q[:,1]]   # molécule dans le plan xz, orbitales p selon y
    EF[k]=dump(m,Q,order(m,K),True); print(k,'E',round(best[1],1),'plan',np.abs(Q[K][:,1]).max().round(3))
def cation(nMe,lcc=1.46):
    """C+ plan (xz), substituants à 120° ; chaque CH3 a une liaison C–H dans le plan de l'orbitale p (axe y)"""
    e=['C'];P=[np.zeros(3)];b=[]
    dirs=[np.array([np.sin(np.radians(a)),0,-np.cos(np.radians(a))]) for a in (0,120,240)]; me=[]
    for j,d in enumerate(dirs):
        if j<nMe:
            c=d*lcc; e.append('C'); P.append(c); i=len(e)-1; b+=[0,i,1]; me.append((i,d,c))
        else: e.append('H'); P.append(d*1.09); b+=[0,len(e)-1,1]
    for i,d,c in me:
        y=np.array([0,1.,0]); s=np.cross(d,y)
        for q in range(3):
            w=np.radians(120*q); u=np.cos(w)*y+np.sin(w)*s; e.append('H'); P.append(c+1.09*(d/3+0.9428*u)); b+=[i,len(e)-1,1]
    return {'e':' '.join(e),'h':'s'+''.join('t' for _ in e[1:]),'p':[int(round(v*100)) for q in P for v in q],'b':b}
for n,k in enumerate(('c0','c1','c2','c3')): EF[k]=cation(n)
# cation allyle : C2v, 139 pm, 120°
al=[np.array([1.39*np.sin(np.radians(60)),0,0.35]),np.array([0,0,0.35-1.39*np.cos(np.radians(60))]),np.array([-1.39*np.sin(np.radians(60)),0,0.35])]; e=['C']*3; P=list(al); b=[0,1,1.5,1,2,1.5]
def ajoute(i,d): e.append('H'); P.append(P[i]+1.09*nrm(d)); b.extend([i,len(e)-1,1])
ajoute(1,-(nrm(al[0]-al[1])+nrm(al[2]-al[1])))
for i in (0,2):
    u=nrm(al[1]-al[i]); y=np.array([0,1.,0]); s=np.cross(y,u)
    for g in (1,-1): ajoute(i,-0.5*u+g*np.sqrt(3)/2*s)
EF['allyle']={'e':' '.join(e),'h':'sss'+'t'*(len(e)-3),'p':[int(round(v*100)) for q in P for v in q],'b':b}
ecrit('dataEF.js','géométries (MMFF94 ; cations calculés, C–C 146 pm, allyle 139 pm), en centièmes d’ångström ; système π dans le plan xz, orbitales p selon y',EF)
# ---------- dérivés halogénés : Cα à l'origine, Br vers +y, H anti sur le Cβ de Zaïtsev ----------
SE={}
for k,s in (('M','[CH3:1][Br:2]'),('P','[CH2:1]([Br:2])[CH2:3]C'),('S','[C@H:1]([Br:2])([CH2:3]CC)[CH3:4]'),('T','[C:1]([Br:2])(C)(C)[CH2:3]C')):
    m,mp=mol(s); best=None
    if k=='S': print('S :',Chem.FindMolChiralCenters(m,useLegacyImplementation=False))
    for i,E in confs(m):
        c=m.GetConformer(i); P=c.GetPositions(); h=None
        if k!='M':
            H=[a.GetIdx() for a in m.GetAtomWithIdx(mp[3]).GetNeighbors() if a.GetAtomicNum()==1]; D={x:abs(T.GetDihedralDeg(c,mp[2],mp[1],mp[3],x)) for x in H}; h=max(D,key=D.get)
            if D[h]<165: continue
            # l'alcène formé doit être (E) : chaîne et CH3 de part et d'autre
            if k=='S':
                et=[a.GetIdx() for a in m.GetAtomWithIdx(mp[3]).GetNeighbors() if a.GetAtomicNum()==6 and a.GetIdx()!=mp[1]][0]; t=T.GetDihedralDeg(c,mp[4],mp[1],mp[3],et)
                if abs(t)<120: continue
        ref=P[mp[3]]-P[mp[1]] if k!='M' else P[[a.GetIdx() for a in m.GetAtomWithIdx(mp[1]).GetNeighbors() if a.GetAtomicNum()==1][0]]-P[mp[1]]
        Q=frame(P,P[mp[1]],ref-nrm(P[mp[2]]-P[mp[1]])*np.dot(ref,nrm(P[mp[2]]-P[mp[1]])),P[mp[2]]-P[mp[1]])
        if best is None or E<best[0]: best=(E,Q,h)
    E,Q,h=best; f=[mp[1],mp[2]]+([mp[3],h] if k!='M' else []); SE[k]=dump(m,Q,order(m,f)); print(k,m.GetNumAtoms(),'E',round(E,1),'Br',Q[mp[2]].round(2),'H anti',None if h is None else round(T.GetDihedralDeg(m.GetConformer(0),mp[2],mp[1],mp[3],h),0))
ecrit('dataSE.js','bromoalcanes (MMFF94), en centièmes d’ångström : Cα à l’origine, Br vers +y ; ordre : Cα, Br, Cβ, H anti-périplanaire, puis le reste',SE)
# ---------- dérivés d'acides : origine C, O vers +x, plan xz ; ordre C, O, R (CH3), groupe partant ----------
AC={}
for k,s in {'chl':'[CH3:3][C:1](=[O:2])[Cl:4]','anh':'[CH3:3][C:1](=[O:2])[O:4]C(=O)C','est':'[CH3:3][C:1](=[O:2])[O:4]C','ami':'[CH3:3][C:1](=[O:2])[NH2:4]','ald':'[CH3:3][C:1](=[O:2])[H:4]'}.items():
    m,mp=mol(s); best=None
    for i,E in confs(m):
        P=m.GetConformer(i).GetPositions(); Q=frame(P,P[mp[1]],P[mp[2]]-P[mp[1]],P[mp[4]]-P[mp[1]]); Q=np.c_[Q[:,0],-Q[:,2],Q[:,1]]
        sc=-0.15*E-0.35*np.abs(Q[:,1]).max()
        if best is None or sc>best[0]: best=(sc,Q,E)
    AC[k]=dump(m,best[1],order(m,[mp[1],mp[2],mp[3],mp[4]])); print(k,m.GetNumAtoms(),'E',round(best[2],1),'L',best[1][mp[4]].round(2),[round(float(np.linalg.norm(best[1][mp[1]]-best[1][mp[j]])),3) for j in (2,3,4)])
for k,s in {'amine':'[NH2:1][CH3:2]'}.items():
    m,mp=mol(s); confs(m,5); P=m.GetConformer(0).GetPositions(); AC[k]=dump(m,P-P[mp[1]],order(m,[mp[1],mp[2]]))
ecrit('dataAC.js','dérivés d’acides (MMFF94), en centièmes d’ångström : C à l’origine, O vers +x, plan xz ; ordre C, O, CH₃, groupe partant',AC)
