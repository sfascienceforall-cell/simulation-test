#!/usr/bin/env python3
"""Assemble universite/statistique/sims-04, 05, 08, 09, 10.js : fichiers d'origine (src/orig-NN.js) dont les blocs refaits sont remplacés par src/<nom>.js.
Les aides de dessin (base.js, plus.js) vont dans chaque fichier, juste avant le premier bloc refait (variable LX locale au fichier, aucun nom global).
Le reste du fichier est identique au caractère près."""
import re, subprocess, os
C='/home/claude/sim-v7-SB/universite/statistique/'; S='/home/claude/vague7/SB/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
NEUF={'04':{'us-c04-log-qq':'henry.js'},'05':{'us-c05-biais-selection':'biais.js','us-c05-regression-moyenne':'regres.js'},'08':{'us-c08-student-apparie':'apparie.js'},'09':{'us-c09-fisher-effectifs-faibles':'fisher.js'},'10':{'us-c10-correlation-contre-causalite':'cause.js'}}
for ch,neuf in NEUF.items():
    o=rd('orig-%s.js'%ch); blocs=[(m.start(),o.index('\n});\n',m.start())+5) for m in re.finditer(r'(?m)^SFA\.sim\(\{',o)]; assert len(blocs)=={'05':4}.get(ch,5),(ch,len(blocs))
    out=[]; pos=0; premier=True; n=0
    for a,b in blocs:
        x=o[a:b]; i=re.search(r'id: ?"([^"]+)"',x).group(1)
        if i in neuf and os.path.exists(S+neuf[i]):
            out.append(o[pos:a]); 
            if premier: out.append(rd('base.js').rstrip()+'\n'+rd('plus.js').rstrip()+'\n\n'); premier=False
            out.append('(function(){\nvar D = LX;\n'+rd(neuf[i]).rstrip()+'\n})();\n'); pos=b; n+=1
    out.append(o[pos:]); t=''.join(out)
    for a,b in blocs:
        x=o[a:b]; i=re.search(r'id: ?"([^"]+)"',x).group(1)
        if i not in neuf: assert x in t
    f=C+'sims-%s.js'%ch; open(f,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',f],check=True); print(ch,len(t),'refaits',n)
