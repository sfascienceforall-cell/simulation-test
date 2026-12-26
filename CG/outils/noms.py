"""pour chaque alcène × réactif : le nom affiché, la molécule 3D dessinée et la formule topologique proposée désignent-ils la même molécule ? (noms lus par OPSIN, structures par RDKit)"""
import json,sys,warnings; warnings.filterwarnings('ignore'); sys.path.insert(0,'/home/claude/vague7/CG/outils')
from prod import smi
from rdkit import Chem, RDLogger; RDLogger.DisableLog('rdApp.*')
from py2opsin import py2opsin
D=json.load(open('/tmp/explore.json'))
def en(n):
    n=n.replace('é','e').replace('-dimethyl','-dimethyl')
    for a,b in (('methylcyclohexane','methylcyclohexane'),('diol','diol')): n=n.replace(a,b)
    return n
names=sorted({c['n'] for d in D for c in d['C']}|{d['N'] for d in D})
S=dict(zip(names,py2opsin([en(n) for n in names])))
bad=[n for n in names if not S[n]]; print('noms non lus :',bad)
flat=lambda s: Chem.MolToSmiles(Chem.MolFromSmiles(s),isomericSmiles=False)
iso=lambda s: Chem.CanonSmiles(s)
def mir(s):
    m=Chem.MolFromSmiles(s)
    for a in m.GetAtoms():
        if a.GetChiralTag()!=Chem.ChiralType.CHI_UNSPECIFIED: a.InvertChirality()
    return Chem.MolToSmiles(m)
def top(c):
    """formule topologique → molécule (coins pleins et hachurés compris)"""
    import math
    pts=[(x,-y) for x,y in c['p']]; hh={(i,j):w for i,j,w in c.get('H',[])}; bl=[(i,j,hh.get((i,j),0)) for i,j in c['b']]; el=['C']*len(pts)
    for i,t,w,a in c['L']:
        pts.append((pts[i][0]+math.cos(a),pts[i][1]-math.sin(a))); el.append('O' if t=='OH' else 'Br'); bl.append((i,len(pts)-1,w))
    L=['','  x','', f"{len(pts):3d}{len(bl):3d}  0  0  0  0  0  0  0  0999 V2000"]
    for (x,y),e in zip(pts,el): L.append(f"{x:10.4f}{y:10.4f}{0:10.4f} {e:<3} 0  0  0  0  0  0  0  0  0  0  0  0")
    for i,j,w in bl: L.append(f"{i+1:3d}{j+1:3d}  1{ {0:0,1:1,-1:6}[w]:3d}")
    L.append('M  END'); m=Chem.MolFromMolBlock('\n'.join(L)); return Chem.MolToSmiles(m)
ko=0
for d in D:
    p=smi(d['seq']); ref=S[d['N']]; ok=flat(p)==flat(ref); chi='@' in p
    if '@' in ref: ok=ok and iso(p) in (iso(ref),mir(ref))
    rac=chi and iso(p)!=mir(p)
    if d['id']=='mch' and d['r']=='rad': rac=True
    if rac!=bool(d['R']): ok=False
    if d['k']=='meso': ok=ok and chi and iso(p)==mir(p)
    if d['k']=='rac': ok=ok and rac
    msg=[]
    for c in d['C']:
        t=top(c); r2=S[c['n']]
        if flat(t)!=flat(r2): msg.append(('formule',c['k'],t,r2))
        if '@' in r2 and iso(t) not in (iso(r2),mir(r2)): msg.append(('stéréo',c['k'],t,r2))
        if c['k']=='rac' and iso(t)==mir(t): msg.append(('rac dessiné méso',t))
        if c['k']=='meso' and iso(t)!=mir(t): msg.append(('méso dessiné chiral',t))
    if d['k'] not in [c['k'] for c in d['C']]: msg.append('produit absent des propositions')
    if not ok or msg: ko+=1; print('ÉCART',d['id'],d['r'],d['N'],'R' if d['R'] else '',p,ref,msg)
print(len(D),'réactions,',ko,'écarts')
