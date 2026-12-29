#!/usr/bin/env python3
"""Assemble universite/statistique/sims-01.js, sims-02.js, sims-03.js : fichiers d'origine (src/orig-NN.js) dont les blocs refaits sont remplacés par src/<nom>.js.
Les aides de dessin (base.js, plus.js) vont dans sims-01.js, juste avant la première simulation (servies par SFA.st.LX). Les blocs gardés restent identiques au caractère près."""
import re, subprocess, os
C='/home/claude/sim-v7-SA/universite/statistique/'; S='/home/claude/vague7/SA/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
NEUF={'01':{'us-c01-aberrante':'aberrante.js','us-c01-et-contre-es':'etes.js'},'02':{'us-c02-arbre':'arbre.js','us-c02-anniversaire':'anniv.js'},'03':{'us-c03-tests-successifs':'tests.js'}}
for ch,neuf in NEUF.items():
    o=rd('orig-%s.js'%ch).rstrip(); assert o.endswith('})();'); corps=o[:-len('})();')].rstrip()+'\n'
    b=re.split(r'(?m)^(?=/\* \d -{20,} \*/)',corps); assert len(b)=={'01':5,'02':6,'03':6}[ch],len(b); out=[b[0].rstrip()+'\n\n']; garde=[]; n=0
    if ch=='01': out.append(rd('base.js').rstrip()+'\n'+rd('plus.js').rstrip()+'\n\n')
    for x in b[1:]:
        i=re.search(r'id: "([^"]+)"',x).group(1); tete=x.split('\n',1)[0]
        if i in neuf and os.path.exists(S+neuf[i]): out.append(tete+'\n(function(){\nvar D = ST.LX;\n'+rd(neuf[i]).rstrip()+'\n})();\n\n'); n+=1
        else: out.append(x.rstrip()+'\n\n'); garde.append(x.strip())
    t=''.join(out).rstrip()+'\n})();\n'; assert all(g in t for g in garde)
    f=C+'sims-%s.js'%ch; open(f,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',f],check=True); print(ch,len(t),'gardés',len(garde),'refaits',n)
