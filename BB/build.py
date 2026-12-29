#!/usr/bin/env python3
"""Assemble universite/biologie/sims-08.js et sims-09.js : fichiers d'origine (src/orig-NN.js) où deux blocs SFA.sim voisins sont remplacés par une seule fonction
immédiate : aides (aides.js, cellule.js) + les deux simulations de src/. Aucune variable globale. Les autres simulations restent identiques (contrôlé)."""
import re, subprocess, os
R='/home/claude/sim-v7-BB/universite/biologie/'; S='/home/claude/vague7/BB/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
NEW={'08':[('ub-c08-caryotype',['caryotype.js']),('ub-c08-gametogenese-embryon',['data8.js','gameto.js'])],'09':[('ub-c09-liaison-trois-points',['liaison.js']),('ub-c09-risque-heredite',['risque.js'])]}
def bloc(t,i):
    """début et fin du bloc SFA.sim({ … }); qui porte l'id i"""
    p=t.index('id:"'+i+'"'); a=t.rindex('SFA.sim({',0,p); b=t.index('\n});',p)+4; return a,b
for nn,L in NEW.items():
    o=rd(f'orig-{nn}.js'); gardes=[m for m in re.findall(r'id:"(ub-[^"]+)"',o) if m not in dict(L)]; avant={g:o[slice(*bloc(o,g))] for g in gardes}
    a=bloc(o,L[0][0])[0]; b=bloc(o,L[1][0])[1]; assert o.count('SFA.sim({',a,b)==2
    corps=[]
    for i,f in L:
        if all(os.path.exists(S+x) for x in f): corps+=[rd(x).strip() for x in f]
        else: corps.append(o[slice(*bloc(o,i))])
    t=o[:a]+'/* ---- vague 7 (29/12/2026) : deux simulations refaites ; leurs aides restent dans cette fonction ---- */\n(function(){\n'+rd('aides.js').strip()+'\n'+rd('cellule.js').strip()+'\n'+'\n'.join(corps)+'\n})();'+o[b:]
    assert all(v in t for v in avant.values()), nn
    open(R+f'sims-{nn}.js','w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+f'sims-{nn}.js'],check=True); print(nn,len(o),'→',len(t),'gardées',len(gardes))
