#!/usr/bin/env python3
"""Géométries MMFF94 (RDKit) → src/dataNO.js (molécules à nommer) et src/dataIS.js (isomères). Coordonnées en centièmes d'ångström ; plan de la chaîne = plan de l'écran."""
import json, numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem, rdDepictor
def nrm(v): return v/np.linalg.norm(v)
def confs(m,n=80,seed=11):
    AllChem.EmbedMultipleConfs(m,n,randomSeed=seed); r=AllChem.MMFFOptimizeMoleculeConfs(m,maxIters=5000); E=np.array([e for c,e in r]); E-=E.min(); return [(i,E[i]) for i in range(len(E))]
def hyb(at):
    return {'SP2':'s','SP':'l'}.get(str(at.GetHybridization()),'t') if at.GetAtomicNum()==6 else 't'
def dump(m,P,o):
    inv={a:i for i,a in enumerate(o)}; b=[]
    for bd in m.GetBonds(): b+=[inv[bd.GetBeginAtomIdx()],inv[bd.GetEndAtomIdx()],int(bd.GetBondTypeAsDouble())]
    return {'e':' '.join(m.GetAtomWithIdx(a).GetSymbol() for a in o),'h':''.join(hyb(m.GetAtomWithIdx(a)) for a in o),'p':[int(round(v*100)) for a in o for v in P[a]],'b':b}
def js(D): return '{'+','.join(json.dumps(k)+':{'+','.join(f'{x}:'+json.dumps(v[x],ensure_ascii=False,separators=(',',':')) for x in v)+'}' for k,v in D.items())+'}'
# ---- molécules à nommer : la chaîne principale est notée 1..n de gauche à droite à l'écran ----
NO={
 'alc':('[CH3:1][CH2:2][CH:3](CC)[CH:4](C)[CH3:5]',5),
 'one':('[CH3:1][CH:2](O)[CH2:3][C:4](=O)[CH3:5]',5),
 'cach':('[CH3:1][CH2:2][CH:3](C)[CH2:4][CH3:5]',5),
 'di':('[CH3:1][CH2:2][CH:3](CC)[C:4](C)(C)[CH3:5]',5),
 'hal':('[CH3:1][CH:2](Cl)[CH2:3][CH:4](Br)[CH3:5]',5),
 'aci':('[CH3:1][CH:2](C)[CH2:3][C:4](=O)O',4),
 'ene':('[CH3:1][CH:2](O)[CH:3]=[CH2:4]',4),
 'ami':('[CH3:1][CH:2](O)[CH2:3]N',3),
}
out={}
def repere(m,ci,ch):
    """plan de la chaîne = plan de l'écran, x le long de la chaîne"""
    P=m.GetConformer(ci).GetPositions(); X=nrm(P[ch[-1]]-P[ch[0]]); o=P[ch].mean(0); Q=P[ch]-o; Q=Q-np.outer(Q@X,X); u,sv,vt=np.linalg.svd(Q); Y=nrm(vt[0]-X*np.dot(vt[0],X)); R=(P-o)@np.array([X,Y,np.cross(X,Y)]).T
    if sum(R[a.GetIdx()][2] for a in m.GetAtoms() if a.GetAtomicNum()>1 and a.GetIdx() not in ch)<0: R=R*np.array([1,-1,-1])
    return R
def ecart(m,R):
    """plus petit écart à l'écran entre deux atomes lourds, pour la vue de face et ses deux balancements"""
    hv=[a.GetIdx() for a in m.GetAtoms() if a.GetAtomicNum()>1]; d=9
    for a in (-0.42,0,0.42):
        x=R[:,0]*np.cos(a)+R[:,2]*np.sin(a); z=-R[:,0]*np.sin(a)+R[:,2]*np.cos(a); y=R[:,1]*np.cos(0.22)-z*np.sin(0.22)
        d=min(d,min(np.hypot(x[i]-x[j],y[i]-y[j]) for i in hv for j in hv if i<j))
    return min(d,1.1)
for k,(s,n) in NO.items():
    m=Chem.MolFromSmiles(s); mp={a.GetAtomMapNum():a.GetIdx() for a in m.GetAtoms() if a.GetAtomMapNum()}
    for a in m.GetAtoms(): a.SetAtomMapNum(0)
    m=Chem.AddHs(m); ch=[mp[i] for i in range(1,n+1)]; best=None
    for ci,e in confs(m):
        P=m.GetConformer(ci).GetPositions(); d=np.linalg.norm(P[ch[0]]-P[ch[-1]])
        if e>5: continue
        sc=d*3-0.15*e+3*ecart(m,repere(m,ci,ch))
        if best is None or sc>best[0]+1e-6: best=(sc,ci,e,d)
    R=repere(m,best[1],ch)
    heavy=[a.GetIdx() for a in m.GetAtoms() if a.GetIdx() not in ch and a.GetAtomicNum()>1]; H=[a.GetIdx() for a in m.GetAtoms() if a.GetAtomicNum()==1]; od=ch+heavy+H
    out[k]=dump(m,R,od); out[k]['s']=s; print(k,'E',round(best[2],2),'d',round(best[3],2),[ (m.GetAtomWithIdx(a).GetSymbol(),[round(float(v),2) for v in R[a]]) for a in heavy])
import re
for k in out: out[k]['s']=Chem.MolToSmiles(Chem.MolFromSmiles(re.sub(r':\d+','',out[k]['s'])))
open('/home/claude/vague7/OC/src/dataNO.js','w').write('/* molécules à nommer (géométries MMFF94, centièmes d’ångström) : les premiers atomes sont ceux de la chaîne principale, de gauche à droite */\nvar GEO = '+js(out)+';\n')
# ---- isomères : C (chaîne d'abord), O, puis H, dans un ordre commun à chaque formule ----
IS={'c4':[('but','CCCC','butane'),('ibu','CC(C)C','2-méthylpropane')],
 'c4o':[('b1','CCCCO','butan-1-ol'),('b2','CCC(C)O','butan-2-ol'),('t','CC(C)(C)O','2-méthylpropan-2-ol'),('i','CC(C)CO','2-méthylpropan-1-ol'),('e','CCOCC','éthoxyéthane'),('mp','CCCOC','1-méthoxypropane'),('mi','COC(C)C','2-méthoxypropane')],
 'c3o':[('p1','CCCO','propan-1-ol'),('p2','CC(C)O','propan-2-ol'),('me','CCOC','méthoxyéthane')]}
res={}
# formules topologiques dessinées à la main (unité = longueur d'une liaison), dans l'ordre des atomes du SMILES : l'oxygène toujours au bout, à l'horizontale
Z=lambda n:[[0.87*i,0.25 if i%2==0 else -0.25] for i in range(n)]
T2={'c4_but':Z(4),'c4_ibu':[[0,.25],[.87,-.25],[.87,-1.25],[1.73,.25]],'c4o_b1':Z(5),'c4o_b2':[[0,.25],[.87,-.25],[1.73,.25],[1.73,1.25],[2.6,-.25]],'c4o_t':[[0,0],[1,0],[1,-1],[1,1],[2,0]],'c4o_i':[[0,.25],[.87,-.25],[.87,-1.25],[1.73,.25],[2.6,-.25]],
 'c4o_e':Z(5),'c4o_mp':Z(5),'c4o_mi':[[0,.25],[.87,-.25],[1.73,.25],[1.73,1.25],[2.6,-.25]],'c3o_p1':Z(4),'c3o_p2':[[0,.25],[.87,-.25],[.87,-1.25],[1.73,.25]],'c3o_me':Z(4)}
for f,L in IS.items():
    for k,s,nm in L:
        m=Chem.AddHs(Chem.MolFromSmiles(s)); C=confs(m,60); hv=[a.GetIdx() for a in m.GetAtoms() if a.GetAtomicNum()>1]; best=None
        for ci,e in C:
            P=m.GetConformer(ci).GetPositions(); D=max(np.linalg.norm(P[a]-P[b]) for a in hv for b in hv); sc=D*2-0.5*e
            if e<5 and (best is None or sc>best[0]+1e-6): best=(sc,ci,e)
        P=m.GetConformer(best[1]).GetPositions(); c=P[hv].mean(0); Q=P[hv]-c; u,sv,vt=np.linalg.svd(Q); R=(P-c)@np.array([vt[0],vt[1],np.cross(vt[0],vt[1])]).T
        od=[a for a in hv if m.GetAtomWithIdx(a).GetSymbol()=='C']+[a for a in hv if m.GetAtomWithIdx(a).GetSymbol()=='O']+[a.GetIdx() for a in m.GetAtoms() if a.GetAtomicNum()==1]
        g=dump(m,R,od); g['s']=Chem.CanonSmiles(s)
        t2=T2[f+'_'+k]; xs=[q[0] for q in t2]; ys=[q[1] for q in t2]; t2=[[round(x-(min(xs)+max(xs))/2,2),round(y-(min(ys)+max(ys))/2,2)] for x,y in t2]; g['t']=[t2[a] for a in od[:len(hv)]]
        res[f+'_'+k]=g; print(f,k,round(best[2],2),g['t'])
open('/home/claude/vague7/OC/src/dataIS.js','w').write('/* isomères (géométries MMFF94, centièmes d’ångström) : C, puis O, puis H ; t = formule topologique */\nvar GEO = '+js(res)+';\n')
