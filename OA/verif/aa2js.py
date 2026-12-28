"""aa.json (RDKit) → src/mol3-data : géométries en centièmes d'ångström, groupes ionisables dans l'ordre des pKa"""
import json
A=json.load(open('aa.json')); o='var AA0 = {'
def nb(m,i): return [ (b[1] if b[0]==i else b[0]) for b in m['b'] if i in b[:2]]
def cooh(m,C):
    O=[x for x in nb(m,C) if m['e'][x]=='O']; oh=[x for x in O if any(m['e'][h]=='H' for h in nb(m,x))][0]; od=[x for x in O if x!=oh][0]; h=[x for x in nb(m,oh) if m['e'][x]=='H'][0]; return ['c',C,oh,od,h]
def nh3(m,N): return ['n',N,[x for x in nb(m,N) if m['e'][x]=='H'][0]]
G={'gly':lambda m:[cooh(m,2),nh3(m,0)],'ala':lambda m:[cooh(m,3),nh3(m,0)],'asp':lambda m:[cooh(m,6),cooh(m,3),nh3(m,0)],'lys':lambda m:[cooh(m,7),nh3(m,0),nh3(m,6)]}
L=[]
for k,m in A.items():
    L.append(f"{k}:{{e:\"{' '.join(m['e'])}\", p:{json.dumps([round(100*v) for p in m['P'] for v in p],separators=(',',':'))}, b:{json.dumps([v for b in m['b'] for v in b],separators=(',',':'))}, g:{json.dumps(G[k](m),separators=(',',':'))}}}")
print(G['lys'](A['lys']),G['asp'](A['asp']))
open('../src/aa.js','w').write('/* géométries des acides aminés L, forme la plus protonée (champ de forces MMFF94), en centièmes d’ångström ; g = groupes qui perdent un H⁺, dans l’ordre des pKa */\n'+o+',\n  '.join(L)+'};\n')
