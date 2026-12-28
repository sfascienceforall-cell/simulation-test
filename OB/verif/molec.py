"""contrôle indépendant : noms affichés (OPSIN) contre molécules dessinées (RDKit), R/S, E/Z, angles, longueurs, énergies, populations, charges de Hückel"""
import json,re,math,warnings; warnings.filterwarnings('ignore')
import numpy as np
from rdkit import Chem, RDLogger; RDLogger.DisableLog('rdApp.*')
from rdkit.Chem import rdMolDescriptors as RD
from py2opsin import py2opsin
D=json.load(open('/tmp/ob/dump.json')); ko=0; n=0
def test(lab,c,det=''):
    global ko,n; n+=1
    if not c: ko+=1
    if not c or VERB: print('  ' if c else '**',lab,det)
VERB=False
VAL={'C':4,'O':2,'H':1,'N':3,'Cl':1,'Br':1,'I':1,'F':1,'S':2}
def mol(F,charges=True):
    m=Chem.RWMol(); al=F.get('al') or [1]*len(F['e']); idx={}
    for i,e in enumerate(F['e']):
        if al[i]<.5: continue
        a=Chem.Atom(e); a.SetNoImplicit(True); idx[i]=m.AddAtom(a)
    for i,j,o in F['b']:
        if i in idx and j in idx: m.AddBond(idx[i],idx[j],{1:Chem.BondType.SINGLE,2:Chem.BondType.DOUBLE,1.5:Chem.BondType.AROMATIC}[o])
    for a in m.GetAtoms():
        v=sum(b.GetBondTypeAsDouble() for b in a.GetBonds()); d=int(round(v-VAL[a.GetSymbol()])); s=a.GetSymbol()
        if s=='C': d=0 if d==0 else (1 if any(int(k)==next(x for x in idx if idx[x]==a.GetIdx()) and c=='+' for k,c in (F.get('ch') or {}).items()) else -1)
        a.SetFormalCharge(d)
    c=Chem.Conformer(m.GetNumAtoms())
    for i,k in idx.items(): c.SetAtomPosition(k,[float(x) for x in F['P'][i]])
    m.AddConformer(c); q=m.GetMol(); Chem.SanitizeMol(q); Chem.AssignStereochemistryFrom3D(q); return q,idx
def frags(F): q,_=mol(F); return sorted((Chem.MolToSmiles(Chem.RemoveHs(f)) for f in Chem.GetMolFrags(q,asMols=True)),key=len,reverse=True)
EN={'méthanol':'methanol','iodométhane':'iodomethane','2-méthoxy-2-méthylpropane':'2-methoxy-2-methylpropane','propan-1-ol':'propan-1-ol','1-iodopropane':'1-iodopropane','(S)-2-iodopentane':'(2S)-2-iodopentane','pentan-2-ol':'pentan-2-ol','2-méthylbutan-2-ol':'2-methylbutan-2-ol','propène':'propene','(E)-pent-2-ène':'(2E)-pent-2-ene','pent-1-ène':'pent-1-ene','2-méthylbut-2-ène':'2-methylbut-2-ene','2-méthylbut-1-ène':'2-methylbut-1-ene','N-méthyléthanamide':'N-methylethanamide','éthanoate de méthyle':'methyl ethanoate','1-(méthylamino)éthan-1-ol':'1-(methylamino)ethan-1-ol','1-méthoxyéthan-1-ol':'1-methoxyethan-1-ol','chlorure d’éthanoyle':'ethanoyl chloride','anhydride éthanoïque':'ethanoic anhydride','éthanamide':'ethanamide','éthanal':'ethanal'}
def op(nom): r=py2opsin(EN[nom]); return Chem.CanonSmiles(r)
P=lambda F,i: np.array(F['P'][i]); d=lambda F,i,j: float(np.linalg.norm(P(F,i)-P(F,j)))
def ang(F,i,j,k): u,v=P(F,i)-P(F,j),P(F,k)-P(F,j); return math.degrees(math.acos(np.dot(u,v)/np.linalg.norm(u)/np.linalg.norm(v)))
def die(F,a,b,c,e):
    p=[P(F,x) for x in (a,b,c,e)]; b0,b1,b2=p[0]-p[1],p[2]-p[1],p[3]-p[2]; b1/=np.linalg.norm(b1); v=b0-np.dot(b0,b1)*b1; w=b2-np.dot(b2,b1)*b1; return math.degrees(math.atan2(np.dot(np.cross(b1,v),w),np.dot(v,w)))
print('== substitution / élimination'); SUB={'M':'bromomethane','P':'1-bromopropane','S':'(2R)-2-bromopentane','T':'2-bromo-2-methylbutane'}
for q in D['sne']:
    F0,Fz=q['F'][0],q['F'][-1]; lab=f"{q['s']}+{q['r']}"; test(lab+' substrat',Chem.CanonSmiles(py2opsin(SUB[q['s']])) in frags(F0),frags(F0))
    fr=frags(Fz); nom=q['alc'] if q['m'] in('E2','E1') else q['subst']
    if q['m'] and not q['lent']:
        ok=op(nom) in (fr if q['m']!='SN1' else [Chem.MolToSmiles(Chem.MolFromSmiles(x),isomericSmiles=False) for x in fr]); test(lab+' '+q['m']+' → '+nom,ok,fr)
        print('  ',lab,q['m'],nom,fr)
    k={F['k']:F for F in q['F']}
    if 'ts' in k and q['m']=='SN2': T_=k['ts']; test(lab+' Nu–C–Br 180°',abs(ang(T_,q['N'],0,1)-180)<3,ang(T_,q['N'],0,1)); nb=[j if i==0 else i for i,j,o in T_['b'] if 0 in(i,j) and o==1]; test(lab+' trois groupes plans',abs(sum(ang(T_,a,0,b) for a,b in ((nb[0],nb[1]),(nb[1],nb[2]),(nb[0],nb[2])))-360)<3,[round(ang(T_,a,0,b)) for a,b in ((nb[0],nb[1]),(nb[1],nb[2]),(nb[0],nb[2]))])
    if q['m']=='E2': t=die(k['base'],q['H'],q['bb'],0,1); test(lab+' H–C–C–Br anti',abs(abs(t)-180)<8,round(t,1)); print('     dièdre H–C–C–Br',round(abs(t),1))
    if 'cation' in k: C=k['cation']; nb=[j if i==0 else i for i,j,o in C['b'] if 0 in(i,j)]; s=sum(ang(C,a,0,b) for a,b in ((nb[0],nb[1]),(nb[1],nb[2]),(nb[0],nb[2]))); test(lab+' cation plan',abs(s-360)<2,s)
    if 'faces' in k: print('     eau–C :',round(d(k['faces'],0,q['N']),2),'Å')
    if q['m'] in('SN1','E1'):
        O=q['W'] if q['m']=='SN1' else q['Zh']; hs=[j if i==O else i for i,j,o in Fz['b'] if O in(i,j)]; A=[ang(Fz,x,O,y) for i,x in enumerate(hs) for y in hs[:i]]; test(lab+' H3O+ : trois H, 107 à 112°',len(hs)==3 and all(105<a<113 for a in A) and all(abs(d(Fz,O,h)-.97)<.03 for h in hs),(hs,[round(a) for a in A]))
    L=[(F['e'][i],F['e'][j],o,round(d(F,i,j),2)) for F in (F0,Fz) for i,j,o in F['b']]
    REF={('C','C',1):(1.44,1.56),('C','C',2):(1.31,1.37),('C','H',1):(1.05,1.13),('Br','C',1):(1.9,1.99),('C','O',1):(1.40,1.47),('C','I',1):(2.08,2.2),('H','O',1):(.94,1.0)}
    for a,b,o,l in L:
        r=REF[tuple(sorted((a,b)))+(o,)]; test(f'{lab} longueur {a}{b}{o}',r[0]<=l<=r[1],l)
print('== dérivés d’acides')
for q in D['acy']:
    F0,Fz=q['F'][0],q['F'][-1]; lab=f"{q['s']}+{q['r']}"; test(lab+' substrat '+q['n'],op(q['n']) in frags(F0),frags(F0)); fr=frags(Fz); a=ang(q['F'][1],q['N'],0,1); test(lab+' attaque 107°',abs(a-107)<1.5,a)
    if not q['ko']:
        nom=q['ad'] if q['al'] else q['p']; fl=[Chem.MolToSmiles(Chem.MolFromSmiles(x),isomericSmiles=False) for x in fr]; test(lab+' → '+nom,op(nom) in fl,fl); print('  ',lab,nom,fl,'attaque',round(a,1)); T_=q['F'][2]; nb=[j if i==0 else i for i,j,o in T_['b'] if 0 in(i,j)]; A=[ang(T_,x,0,y) for i,x in enumerate(nb) for y in nb[:i]]; test(lab+' tétraèdre',len(nb)==4 and min(A)>98 and max(A)<120,[round(x) for x in A])
print('== conformations')
for q in D['ch']:
    t=die(q,q['f0'],0,1,q['b0'])%360; test(f"dièdre {q['t']}",min(abs(t-q['t']),abs(360-t+q['t']),abs(t-360-q['t']))<.5 or abs((360-t)-q['t'])<.5,t); 
    # sens horaire vu de l'avant (z > 0) : angle du groupe arrière dans le plan (x à droite, y en haut), compté depuis le haut
    v=P(q,q['b0'])-P(q,1); a=math.degrees(math.atan2(v[0],v[1]))%360; test(f"sens horaire {q['t']}",abs((a-q['t']+180)%360-180)<.5,a)
KE={'ethane':[12,0,12,0,12,0,12],'butane':[19,3.8,16,0,16,3.8,19]}
for t,e,b in D['E']['eth']:
    for nm,v in (('ethane',e),('butane',b)):
        k=min(5,int(t//60)); u=(t-60*k)/60; test(f'E {nm} {t}',abs(v-(KE[nm][k]+KE[nm][k+1])/2-(KE[nm][k]-KE[nm][k+1])/2*math.cos(math.pi*u))<1e-9,v)
R=8.314; 
for nm,dE in (('CH3',7.6),('tBu',20)): x=math.exp(-dE*1000/R/298.15); print(f'   {nm} : écart {dE} kJ/mol → {100/(1+x):.2f} % équatorial à 25 °C')
for q in D['an']:
    X=np.array(q['P'][:6]); c=X.mean(0); nn=np.linalg.svd(X-c)[2][2]; nn=nn*np.sign(nn[1]); test(f"C–C {q['g']} {q['u']}",all(abs(d(q,i,(i+1)%6)-1.53)<.01 for i in range(6)))
    if q['u'] in(0,1):
        test('angles CCC',all(109<ang(q,(i+5)%6,i,(i+1)%6)<113 for i in range(6))); test('dièdres ±55',all(abs(abs(die(q,i,(i+1)%6,(i+2)%6,(i+3)%6))-55)<3 for i in range(6)))
        nax=0
        for h in q['H']:
            v=P(q,h['k'])-P(q,h['i']); v/=np.linalg.norm(v); a=abs(np.dot(v,nn)); ax=a>.9; nax+=ax; test('couleur axiale/équatoriale',(h['ax']>.9)==ax and (h['ax']<.1)==(not ax),(h,a)); test('« en haut » reste en haut',(np.dot(v,nn)>0)==(h['f']==0) if True else 0,(h['i'],h['f'],np.dot(v,nn)))
        test('6 axiaux',nax==6,nax); s=[h for h in q['H'] if h['i']==0 and h['f']==0][0]; test('groupe C1 axial au départ, équatorial à la fin',(s['ax']>.9)==(q['u']==0))
print('== aromaticité')
S=open('/home/claude/sim-v7-OB/chimie/aromaticite/index.html',encoding='utf-8').read()
for q in D['ar']:
    F=dict(q); F['ch']={'0':q['ch']} if q['ch'] else {}; F['al']=None; m,_=mol(F); f=RD.CalcMolFormula(m); sub=str.maketrans('₀₁₂₃₄₅₆₇₈₉⁺⁻','0123456789+-'); test(q['n']+' formule',f==q['f'].translate(sub),(f,q['f'])); test(q['n']+' nom dans l’outil',q['n'] in S,q['n'])
    A=[a.GetIsAromatic() for a in m.GetAtoms()][:q['nr']]; test(q['n']+' verdict (RDKit)',(all(A))==(q['v']=='aro'),(A,q['v']))
    # électrons π : 2 par double liaison du cycle + doublets p (hétéroatome sp² sans double liaison, C−) 
    pi=2*sum(1 for i,j,o in q['b'] if o==2 and i<q['nr'] and j<q['nr']); 
    for i in range(q['nr']):
        dbl=any(o==2 and i in(a,b) for a,b,o in q['b']); 
        if not dbl and (q['e'][i] in('N','O','S') or (q['ch']=='−' and i==0)): pi+=2
    test(q['n']+' électrons π',pi==q['pi'],(pi,q['pi'])); pl=np.abs(np.array(q['P'])[:q['nr'],1]).max(); test(q['n']+' plan',(pl<.05)==(q['k']!='cot'),pl)
    if q['L']:
        for i,j,t in q['L']: test(q['n']+' '+t,abs(d(q,i,j)*100-float(re.sub(r'[^\d]','',t)))<=.6,(d(q,i,j),t))
    if q['k']=='benzene': test('benzène 139 pm',all(abs(d(q,i,(i+1)%6)-1.39)<.005 for i in range(6)),[d(q,i,(i+1)%6) for i in range(6)])
    if q['k']=='cot': test('58° entre C=C voisines',abs(abs(die(q,0,1,2,3))-58)<1,die(q,0,1,2,3))
    print('  ',q['n'],f,q['pi'],q['v'])
print('== effets')
def hk(n,b,h,ne):
    H=np.zeros((n,n))
    for i,j,k in b: H[i,j]=H[j,i]=k
    for i,v in h.items(): H[i,i]=v
    e,c=np.linalg.eigh(-H); return 2*(c[:,:ne//2]**2).sum(1)
a=np.ones(4)-hk(4,[(0,1,1),(1,2,1),(2,3,1)],{0:1.},4); b=np.array([2]+[1]*6)-hk(7,[(0,1,.8)]+[(1+i,1+(i+1)%6,1) for i in range(6)],{0:2.},8)
for i,nm,v in D['mes']['al']['at']: test('Hückel propénal '+nm,abs(a[i]-v)<6e-4,(a[i],v))
for i,nm,v in D['mes']['ph']['at']: test('Hückel phénol '+(nm or str(i)),abs(b[i]-v)<6e-4,(b[i],v))
test('O',abs(a[0]-D['mes']['al']['O'])<6e-4 and abs(b[0]-D['mes']['ph']['O'])<6e-4)
pk=[4.82-2.86,4.82-4.05,4.82-4.52]; print('   écarts de pKa 2-, 3-, 4-Cl :',[round(x,2) for x in pk],'rapports',round(pk[0]/pk[1],2),round(pk[1]/pk[2],2))
NM={'cl':'1-chlorobutane','f':'1-fluorobutane','al':'prop-2-enal','ph':'phenol'}
for q in D['ef']:
    F=dict(q); F['al']=None; F['ch']={'0':'+'} if q['k'][0]=='c' and q['k']!='cl' else {}
    if q['k'] in NM: test(q['k'],Chem.CanonSmiles(py2opsin(NM[q['k']]))==frags(F)[0],frags(F))
    elif q['k']!='allyle':
        C=D['cat'][q['k']]; nb=[j for i,j,o in q['b'] if i==0]; me=[j for j in nb if q['e'][j]=='C']; h=sum(1 for i,j,o in q['b'] if i in me and q['e'][j]=='H'); test('C–H voisines '+q['k'],h==C['k'] and len(me)==C['al'],(h,C)); s=[ang(q,nb[0],0,nb[1]),ang(q,nb[1],0,nb[2]),ang(q,nb[0],0,nb[2])]; test('cation plan 120°',all(abs(x-120)<1.5 for x in s),s)
print(n,'contrôles,',ko,'écarts')
