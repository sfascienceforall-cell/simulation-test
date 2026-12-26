"""valeurs affichées recalculées à partir des lois et des données, sans reprendre le code de la page"""
import sys; sys.path.insert(0,'/home/claude/vague7/CG/outils')
from fractions import Fraction as F
from decimal import Decimal as D, ROUND_HALF_UP
def arr(x,n): return float(D(repr(round(float(x),10))).quantize(D(1).scaleb(-n),ROUND_HALF_UP))
# masses molaires à partir des masses atomiques (UICPA abrégées)
C,H,O,I=12.011,1.008,15.999,126.904
def tg(n,db): return 3*(n*C+(2*n-2*db)*H+2*O)+3*C+5*H-3*0 - 0 if False else (3*(n*C+(2*n-2*db)*H+2*O) + 3*C+8*H+3*O - 3*(2*H+O))
M={'sat':tg(16,0),'ole':tg(18,1),'lin':tg(18,2),'lnc':tg(18,3)}; print('M triglycérides',{k:round(v,2) for k,v in M.items()},'M(I2)',round(2*I,2))
print('indices homogènes',{k:round(100*d*2*I/M[k],1) for k,d in (('ole',3),('lin',6),('lnc',9))})
G={'coco':(92,6,2,0),'beurre':(67,29,3,1),'olive':(15,75,9,1),'tournesol':(10,25,64,1),'lin':(10,20,15,55),'perso':(40,10,20,30)}
for g,f in G.items():
    s=sum(f); cc=sum(x/s*100/M[k]*d for x,(k,d) in zip(f,(('sat',0),('ole',3),('lin',6),('lnc',9)))); nt=sum(x/s*100/M[k] for x,k in zip(f,M))
    nfix=cc/100*0.200*1000; V=arr((2.5-nfix)*2/0.1,2); rest=V*0.1/2; fi=2.5-rest; iv=fi/1000*2*I/0.200*100
    print(f'{g:10s} IV exact {cc*2*I:6.1f} | V = {V:.2f} mL, libre {rest:.4f}, fixé {fi:.4f} mmol, IV lu {iv:.1f} | C=C/TG {cc/nt:.1f} | {cc*1000:.0f} mmol/100 g | H2 {cc*0.0821*298:.2f} L')
print('benzène : 3×120−208 =',3*120-208,'; 1,3-diène : 2×120−232 =',2*120-232,'; écarts C4 :',127-116,120-116,'; série subst. :',[x-111 for x in (137,125,119,113)])
# encombrement cis / trans : champ de forces MMFF94 (RDKit), indépendant de la page
from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np
for n,s in (('cis','C/C=C\\C'),('trans','C/C=C/C')):
    m=Chem.AddHs(Chem.MolFromSmiles(s)); AllChem.EmbedMultipleConfs(m,20,randomSeed=7); r=AllChem.MMFFOptimizeMoleculeConfs(m,maxIters=4000); b=min(range(len(r)),key=lambda i:r[i][1]); P=m.GetConformer(b).GetPositions()
    me=[a.GetIdx() for a in m.GetAtoms() if a.GetSymbol()=='C' and sum(x.GetSymbol()=='H' for x in a.GetNeighbors())==3]; hs=[[x.GetIdx() for x in m.GetAtomWithIdx(a).GetNeighbors() if x.GetSymbol()=='H'] for a in me]
    print(n,'H···H entre CH3 (MMFF94) =',round(min(np.linalg.norm(P[i]-P[j]) for i in hs[0] for j in hs[1])/10,3),'nm ; E =',round(r[b][1]*4.184,1),'kJ/mol')
