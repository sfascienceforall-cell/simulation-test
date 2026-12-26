"""identité et stéréochimie des produits dessinés (coordonnées 3D de la page) relues par RDKit"""
import json,sys
from rdkit import Chem
from rdkit.Geometry import Point3D
D=json.load(open('/tmp/prod.json'))
def mol(d,keep=None):
    m=Chem.RWMol(); ix={}
    al=d.get('al') or {}
    for i,e in enumerate(d['e']):
        if float(al.get(str(i),1))<.5: continue
        if keep is not None and i not in keep: continue
        a=Chem.Atom(e); a.SetNoImplicit(True); ix[i]=m.AddAtom(a)
    BT={1:Chem.BondType.SINGLE,2:Chem.BondType.DOUBLE,1.5:Chem.BondType.AROMATIC}
    for i,j,o in d['b']:
        if i in ix and j in ix: m.AddBond(ix[i],ix[j],BT[o])
    for a in m.GetAtoms():
        v=sum(b.GetBondTypeAsDouble() for b in a.GetBonds()); s=a.GetSymbol()
        a.SetFormalCharge({'O':int(v)-2,'Br':int(v)-1,'C':0,'H':0,'Hg':0,'B':0,'Os':0}.get(s,0) if s!='Br' or v!=0 else 0)
    cf=Chem.Conformer(m.GetNumAtoms())
    for i,k in ix.items(): cf.SetAtomPosition(k,Point3D(*d['P'][i]))
    m.AddConformer(cf); m=m.GetMol(); Chem.SanitizeMol(m); Chem.AssignStereochemistryFrom3D(m)
    return m
def smi(d):
    m=mol(d); fr=Chem.GetMolFrags(m,asMols=True); 
    out=[]
    for f in fr:
        Chem.AssignStereochemistryFrom3D(f); f=Chem.RemoveHs(f); out.append(Chem.MolToSmiles(f))
    return max(out,key=len)
if __name__=='__main__':
    for k,d in D.items():
        try: print(k,smi(d))
        except Exception as e: print(k,'ERR',str(e)[:100])
