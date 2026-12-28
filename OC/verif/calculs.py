#!/usr/bin/env python3
"""Contrôle indépendant : configurations (table NIST recopiée à la main), règles de Slater recalculées, données de la page, noms lus par OPSIN, structures par RDKit, géométries, températures."""
import json, re, itertools, numpy as np, warnings; warnings.filterwarnings('ignore')
from rdkit import Chem, RDLogger; RDLogger.DisableLog('rdApp.*')
from py2opsin import py2opsin
D=json.load(open('/home/claude/vague7/OC/verif/dump.json')); ko=0
def dit(c,*a):
    global ko
    if not c: ko+=1; print('KO',*a)
norm=lambda t: t.translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹','0123456789'))
SY="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split()
# états fondamentaux (NIST ASD), sous-couches 1s 2s 2p 3s 3p 3d 4s 4p
F="1|2|2 1|2 2|2 2 1|2 2 2|2 2 3|2 2 4|2 2 5|2 2 6|2 2 6 1|2 2 6 2|2 2 6 2 1|2 2 6 2 2|2 2 6 2 3|2 2 6 2 4|2 2 6 2 5|2 2 6 2 6|2 2 6 2 6 0 1|2 2 6 2 6 0 2|2 2 6 2 6 1 2|2 2 6 2 6 2 2|2 2 6 2 6 3 2|2 2 6 2 6 5 1|2 2 6 2 6 5 2|2 2 6 2 6 6 2|2 2 6 2 6 7 2|2 2 6 2 6 8 2|2 2 6 2 6 10 1|2 2 6 2 6 10 2|2 2 6 2 6 10 2 1|2 2 6 2 6 10 2 2|2 2 6 2 6 10 2 3|2 2 6 2 6 10 2 4|2 2 6 2 6 10 2 5|2 2 6 2 6 10 2 6".split('|')
K=['1s','2s','2p','3s','3p','3d','4s','4p']; nist={z+1:{k:int(v) for k,v in zip(K,f.split())} for z,f in enumerate(F)}
gaz={'He':2,'Ne':10,'Ar':18}
def lit(t):
    c={}
    for m in norm(t).split():
        g=re.fullmatch(r'\[(\w+)\]',m)
        if g: c.update(nist[gaz[g[1]]])
        else: c[m[:2]]=int(m[2:])
    return {k:v for k,v in c.items() if v}
cap={'s':1,'p':3,'d':5}
def cel(c): return sum(v if v<=cap[k[1]] else 2*cap[k[1]]-v for k,v in c.items())
for z in range(1,37):
    c={k:v for k,v in nist[z].items() if v}; dit(sum(c.values())==z,'nist',z); dit(lit(D['conf'][str(z)])==c,SY[z-1],D['conf'][str(z)],c); dit(D['se'][str(z)]==cel(c),'célibataires',z)
# groupe et période : gaz noble précédent
for z in range(1,37):
    pl=D['pl'][str(z)]; per=next(i for i,g in enumerate((2,10,18,36),1) if z<=g); prev=(0,2,10,18)[per-1]; k=z-prev; grp={1:lambda k:1 if k==1 else 18,2:lambda k:k if k<3 else k+10,3:lambda k:k if k<3 else k+10,4:lambda k:k}[per](k); dit((pl['p'],pl['g'])==(per,grp),'place',z,pl,per,grp)
# ions connus (écrits à la main)
I={'Li+':'[He]','Be2+':'[He]','N3-':'[Ne]','O2-':'[Ne]','F-':'[Ne]','Na+':'[Ne]','Mg2+':'[Ne]','Al3+':'[Ne]','S2-':'[Ar]','Cl-':'[Ar]','K+':'[Ar]','Ca2+':'[Ar]','Sc3+':'[Ar]','Ti2+':'[Ar] 3d2','Ti4+':'[Ar]','V2+':'[Ar] 3d3','V3+':'[Ar] 3d2','Cr2+':'[Ar] 3d4','Cr3+':'[Ar] 3d3','Mn2+':'[Ar] 3d5','Fe2+':'[Ar] 3d6','Fe3+':'[Ar] 3d5','Co2+':'[Ar] 3d7','Ni2+':'[Ar] 3d8','Cu+':'[Ar] 3d10','Cu2+':'[Ar] 3d9','Zn2+':'[Ar] 3d10','Ga3+':'[Ar] 3d10','Se2-':'[Kr]','Br-':'[Kr]'}
gaz['Kr']=36
for n,(z,q,t,s) in D['ions'].items():
    a=norm(n).replace('⁺','+').replace('⁻','-'); dit(a in I and lit(t)==lit(I[a]) and sum(lit(t).values())==z-q and s==cel(lit(I[a])),'ion',a,t)
print('configurations : 36 atomes,',len(D['ions']),'ions ; déroulements libres',len(D['libre']),'dont faux',[k for k,v in D['libre'].items() if not v[0]],'durée max',max(v[1] for v in D['libre'].values()))
dit(all(v[0] for v in D['libre'].values()),'libre')
# démo : à chaque instant l'élément affiché a la configuration affichée (sauf Cr et Cu en attente, et l'ion)
bad=[]
for t,Z,n,c,sm in D['demo']:
    if Z==0: continue
    x=lit(c)
    if x==({k:v for k,v in nist[Z].items() if v}): continue
    bad.append((t,SY[Z-1],norm(c)))
print('démo : instants où la configuration écrite n’est pas celle de l’atome :',sorted({(b[1],b[2]) for b in bad}),'durée',D['demoT'])
# ---- tendances ----
h=open('/home/claude/sim-v7-OC/chimie/tendances-periodiques/index.html',encoding='utf-8').read()
g=lambda n: json.loads('['+re.search(r'const '+n+r'=\[([^\]]*)\]',h)[1]+']')
R,IE,EN=g('R'),g('IE'),g('EN'); ion=dict(re.findall(r"'([A-Z][a-z]?\d?[+-])':([\d.]+)",re.search(r'const ION=\{(.*?)\}',h)[1])); n=0
for row in D['tab']:
    for z,r,e,x in row: dit((R[z],IE[z],EN[z])==(r,e,x),'donnée',z,(r,e,x),(R[z],IE[z],EN[z])); n+=3
IO={11:'Na+',12:'Mg2+',19:'K+',20:'Ca2+',8:'O2-',9:'F-',17:'Cl-',16:'S2-'}
for z,(r,q) in D['ion'].items(): dit(float(ion[IO[int(z)]])==r,'ion',z,r,ion[IO[int(z)]]); n+=1
# Slater : couches principales d'un élément des blocs s et p, écrites à la main (n−2 et moins, n−1, n)
def slater(z):
    noy={2:(0,2),3:(2,8),4:(10,8),5:(28,8)}; per=2 if z<=10 else 3 if z<=18 else 4 if z<=36 else 5; bas={2:2,3:10,4:18,5:36}[per]; val=z-bas; a,b=noy[per]
    if val>2 and per>3: val-=10; b+=10   # (n−1)d complète
    return z-0.35*(val-1)-0.85*b-a
for z,v in D['zeff'].items(): dit(abs(slater(int(z))-v)<1e-9,'Slater',z,v,slater(int(z))); n+=1
print('tendances :',n,'valeurs ; Z_eff',{z:round(v,2) for z,v in D['zeff'].items()})
# ---- noms → structures ----
def en(t):
    t=t.replace('é','e').replace('è','e').replace('ï','i')
    if t.startswith('acide '): t=t[6:].replace('oique','oic acid')
    for a,b in (('ethoxyethane','ethoxyethane'),('methylpropane','methylpropane')): t=t.replace(a,b)
    return t
def smi(e,b):
    m=Chem.RWMol()
    for s in e: a=Chem.Atom(s); a.SetNoImplicit(True); m.AddAtom(a)
    bs=b if isinstance(b[0],list) else [b[i:i+3] for i in range(0,len(b),3)]
    for i,j,o in bs: m.AddBond(int(i),int(j),{1:Chem.BondType.SINGLE,2:Chem.BondType.DOUBLE}[int(o)])
    Chem.SanitizeMol(m); return Chem.MolToSmiles(Chem.RemoveHs(m),isomericSmiles=False)
L=[]
for k,m in D['no']['M'].items(): L.append((m['nom'],smi(D['no']['G'][k]['e'].split(),D['no']['G'][k]['b'])))
for k,m in D['is']['mol'].items(): L.append((m['n'],smi(m['e'],m['b'])))
O=py2opsin([en(a) for a,_ in L])
for (a,s),o in zip(L,O): dit(o and Chem.CanonSmiles(o)==s,'nom',a,en(a),o,s)
print('noms lus par OPSIN :',len(L)); from rdkit.Chem.rdMolDescriptors import CalcMolFormula
for k,m in D['is']['mol'].items():
    f=CalcMolFormula(Chem.AddHs(Chem.MolFromSmiles(smi(m['e'],m['b'])))); dit(f=={'c4':'C4H10','c4o':'C4H10O','c3o':'C3H8O'}[k.split('_')[0]],'formule',k,f)
# locants et chaîne : recalcul par énumération des chemins
def chaines(m):
    C=[a.GetIdx() for a in m.GetAtoms() if a.GetSymbol()=='C']; best=[]
    for i in C:
        for j in C:
            if i==j: continue
            p=Chem.GetShortestPath(m,i,j)
            if all(m.GetAtomWithIdx(x).GetSymbol()=='C' for x in p): best.append(p)
    return best
FN={'one':'[CX3;!$(C[OX2])](=O)([#6])[#6]','aci':'[CX3](=O)[OX2H1]','ene':'[CX4][OX2H]','ami':'[CX4][OX2H]'}
for k,mm in D['no']['M'].items():
    g=D['no']['G'][k]; m=Chem.MolFromSmiles(smi(g['e'].split(),g['b'])); P=chaines(m); f=[x[0] for x in m.GetSubstructMatches(Chem.MolFromSmarts(FN[k]))] if k in FN else []
    P=[p for p in P if all(x in p for x in f)]; ml=max(len(p) for p in P); P=[p for p in P if len(p)==ml]; dit(ml==mm['n'],'longueur',k,ml)
    def cle(p):
        fn=sorted(p.index(x)+1 for x in f); db=sorted(min(p.index(b.GetBeginAtomIdx()),p.index(b.GetEndAtomIdx()))+1 for b in m.GetBonds() if b.GetBondTypeAsDouble()==2 and b.GetBeginAtomIdx() in p and b.GetEndAtomIdx() in p)
        pr=sorted(p.index(a)+1 for a in p for nb in m.GetAtomWithIdx(a).GetNeighbors() if nb.GetIdx() not in p and not (a in f and nb.GetSymbol()=='O')); return (fn,db,pr)
    # nombre de substituants d'abord, puis locants
    c=sorted(P,key=lambda p:(cle(p)[0],-len(cle(p)[2]),cle(p)[1],cle(p)[2])); b=cle(c[0]); mine=[q[0] for q in mm['R'][0 if mm['se']>0 else 1]]; dit(mine==b[0]+b[1]+b[2],'locants',k,mine,b)
print('locants recalculés :',len(D['no']['M']))
# ---- passages : même graphe à l'arrivée, longueurs, pas d'atomes qui se touchent ----
mx=0; mind=9
for t in D['is']['tr']:
    ref=smi(D['is']['mol'][t['f']+'_'+t['b']]['e'],D['is']['mol'][t['f']+'_'+t['b']]['b']); dit(smi(t['e'],t['b2'])==ref,'passage',t['a'],t['b']); P=np.array(t['P']); bo={tuple(sorted(b[:2])) for b in t['b2']}
    LG={'CC':1.54,'CH':1.09,'CO':1.43,'HO':0.97}
    for i,j in bo: mx=max(mx,abs(np.linalg.norm(P[i]-P[j])-LG[''.join(sorted(t['e'][i]+t['e'][j]))]))
    for Pk in t['K']+[t['P']]:
        Pk=np.array(Pk); ref_b=bo if Pk is t['P'] else {tuple(sorted(b[:2])) for b in t['kb']}|bo
        for i,j in itertools.combinations(range(len(Pk)),2):
            if (i,j) not in ref_b: mind=min(mind,np.linalg.norm(Pk[i]-Pk[j]))
print('passages',len(D['is']['tr']),'écart max de longueur',round(mx,3),'Å ; plus petite distance entre atomes non liés, étapes comprises',round(mind,2),'Å')
print('distance minimale pendant le mouvement (Å) :',{t['a']+'>'+t['b']:round(t['md'],2) for t in D['is']['tr'] if t['md']<0.75 or (t['a'],t['b']) in (('but','ibu'),('b1','b2'),('b2','t'),('t','e'))})
# températures (°C) : NIST WebBook (K) et tables usuelles
TK={'butan-1-ol':390.6,'2-méthylpropan-1-ol':380.8,'butan-2-ol':372.,'2-méthylpropan-2-ol':355.5,'éthoxyéthane':307.7,'1-méthoxypropane':312.2,'2-méthoxypropane':303.9}
for m in D['is']['mol'].values():
    if m['n'] in TK: d=m['T']-(TK[m['n']]-273.15); print('   ',m['n'],m['T'],'°C ; NIST',round(TK[m['n']]-273.15,1),'écart',round(d,1)); dit(abs(d)<=1.0,'T',m['n'])
T={m['n']:m['T'] for m in D['is']['mol'].values()}; print('écart annoncé 83 °C :',round(T['butan-1-ol']-T['éthoxyéthane'],1)); print('ÉCARTS',ko)
