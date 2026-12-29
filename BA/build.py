#!/usr/bin/env python3
"""Assemble universite/biologie/sims-01, 02, 05, 07.js : fichiers d'origine (src/orig-NN.js) où cinq blocs SFA.sim sont remplacés par ceux de src/ ;
les aides (base.js) et la géométrie (data1.js) entrent dans sims-01.js, chargé avant tous les autres. Les autres simulations restent identiques."""
import re, subprocess, os
R='/home/claude/sim-v7-BA/universite/biologie/'; S='/home/claude/vague7/BA/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
NEW={'01':[('ub-c01-condensation','condensation.js')],'02':[('ub-c02-surface-volume','surface.js')],'05':[('ub-c05-couplage-atp',['data5.js','couplage.js'])],'07':[('ub-c07-maturation-arn','maturation.js'),('ub-c07-pcr-gel','pcr.js')]}
def bloc(t,i):
    """début et fin du bloc SFA.sim({ … }); qui porte l'id i"""
    p=t.index('id:"'+i+'"'); a=t.rindex('SFA.sim({',0,p); b=t.index('\n});',p)+4; return a,b
for nn,L in NEW.items():
    o=rd(f'orig-{nn}.js'); t=o; gardes=[m for m in re.findall(r'id:"(ub-[^"]+)"',o) if m not in dict(L)]; avant={g:o[slice(*bloc(o,g))] for g in gardes}
    for i,f in L:
        f=[f] if isinstance(f,str) else f
        if not all(os.path.exists(S+x) for x in f): continue
        a,b=bloc(t,i); t=t[:a]+'\n'.join(rd(x).strip() for x in f)+t[b:]
    if nn=='01': a=t.index('SFA.sim({') if 'SFA.sim({' in t else 0; j=t.index('})(window.SFA);')+len('})(window.SFA);'); t=t[:j]+'\n\n'+rd('base.js').strip()+'\n'+rd('data1.js').strip()+'\n'+t[j:]
    assert all(v in t for v in avant.values()), nn
    open(R+f'sims-{nn}.js','w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+f'sims-{nn}.js'],check=True); print(nn,len(o),'→',len(t),'gardées',len(gardes))
