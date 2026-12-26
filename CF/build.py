#!/usr/bin/env python3
"""Assemble universite/chimie/sims-08.js : aides + simulations refaites (src/) ; l'électrolyse garde son bloc d'origine."""
import re, subprocess, os
R='/home/claude/sim-v7-CF/universite/chimie/sims-08.js'; S='/home/claude/vague7/CF/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
o=re.split(r'(?m)^(?=/\* ---------- \d\. )',rd('orig-08.js'))
tail=lambda b: re.sub(r'\}\)\(\);\s*$','',b).rstrip()+'\n\n'
fr=lambda f,i: (rd(f).rstrip()+'\n\n') if os.path.exists(S+f) else tail(o[i])
h=o[0]; cut=h.index('(function(){')
t=h[:cut]+rd('labc.js')+rd('bkv.js')+h[cut:]+rd('aid.js')+'\n'+fr('redox.js',1)+fr('pile.js',2)+fr('dosage.js',3)+tail(o[4])+fr('membrane.js',5)+'})();\n'
open(R,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',R],check=True)
print('ok',len(t), 'électrolyse intacte :', tail(o[4]).strip() in t)
