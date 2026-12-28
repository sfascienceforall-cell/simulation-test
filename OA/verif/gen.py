"""Géométries 3D (MMFF94, RDKit) des quatre acides aminés L, forme la plus protonée ; sortie src/acides.js (centièmes d'ångström)."""
from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np, json
MOL={'gly':('[NH3+]CC(=O)O',),'ala':('[NH3+][C@@H](C)C(=O)O',),'asp':('[NH3+][C@@H](CC(=O)O)C(=O)O',),'lys':('[NH3+][C@@H](CCCC[NH3+])C(=O)O',)}
out={}
for k,(s,) in MOL.items():
    m=Chem.AddHs(Chem.MolFromSmiles(s)); print(k,Chem.FindMolChiralCenters(m,useLegacyImplementation=False))
    ids=AllChem.EmbedMultipleConfs(m,60,randomSeed=7); AllChem.MMFFOptimizeMoleculeConfs(m,maxIters=4000)
    best=None
    for c in ids:
        P=m.GetConformer(c).GetPositions(); ext=np.sort(np.linalg.svd(P-P.mean(0))[1])[::-1]
        q=ext[0] if k!='lys' else ext[0]      # la conformation la plus étirée : groupes bien séparés
        # distance entre groupes ionisables
        if best is None or q>best[0]: best=(q,c)
    P=m.GetConformer(best[1]).GetPositions(); P=P-P.mean(0); U=np.linalg.svd(P)[2]
    if np.linalg.det(U)<0: U[2]*=-1
    P=P@U.T
    print(k,m.GetNumAtoms(),[ (a.GetIdx(),a.GetSymbol()) for a in m.GetAtoms()]); 
    e=[a.GetSymbol() for a in m.GetAtoms()]; b=[(x.GetBeginAtomIdx(),x.GetEndAtomIdx(),int(x.GetBondTypeAsDouble())) for x in m.GetBonds()]
    out[k]=dict(e=e,P=P.tolist(),b=b); print(b); print('étendue',P.max(0)-P.min(0))
json.dump(out,open('aa.json','w'))
