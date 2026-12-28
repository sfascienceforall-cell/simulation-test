"""descripteurs R/S de la page comparés à ceux de RDKit, sur les mêmes coordonnées 3D"""
import json,sys; sys.path.insert(0,'/home/claude/vague7/CG/outils')
from prod import mol
from rdkit import Chem
from rdkit.Chem import rdCIPLabeler
ok=0
for d in json.load(open('/tmp/stereo.json')):
    m=mol(d); rdCIPLabeler.AssignCIPLabels(m); L=[m.GetAtomWithIdx(i).GetProp('_CIPCode') for i in (0,1)]
    print(d['a'],d['m'],'voie',d['k']+1,'page',d['d'],'RDKit',L,'racémique' if d['rac'] else 'méso', 'OK' if L==d['d'] and ((L[0]==L[1])==bool(d['rac'])) else 'ÉCART')
