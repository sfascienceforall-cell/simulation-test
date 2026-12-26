#!/usr/bin/env python3
"""Assemble universite/chimie/sims-09.js : aides + moteur moléculaire + les cinq simulations refaites (src/)."""
import re, subprocess, os
R='/home/claude/sim-v7-CG/universite/chimie/sims-09.js'; S='/home/claude/vague7/CG/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
o=re.split(r'(?m)^(?=/\* ---------- \d\. )',rd('orig-09.js'))
tail=lambda b: re.sub(r'\}\)\(\);\s*$','',b).rstrip()+'\n\n'
fr=lambda f,i: (rd(f).rstrip()+'\n\n') if os.path.exists(S+f) else tail(o[i])
h='/* Chimie BA1 · chapitre c09 : additions sur les alcènes — simulations SFA originales (refonte vague 7, 26/12/2026) */\n'
old='' if all(os.path.exists(S+f) for f in ('stabilite.js','stereo.js','explore.js','iode.js')) else 'var P = function(){ return SFA.draw.palette; };\n'
t=h+rd('labc.js').rstrip()+'\n(function(){\n'+old+rd('aid.js').rstrip()+'\n'+rd('mol.js').rstrip()+'\n'+rd('rx.js').rstrip()+'\n'+rd('draw.js').rstrip()+'\n'+rd('com.js').rstrip()+'\n\n'+fr('addition.js',1)+fr('stabilite.js',2)+fr('stereo.js',3)+fr('explore.js',4).replace('__DATA__',rd('data4.js').rstrip())+fr('iode.js',5).replace('__ERLEN__',rd('erlen.js').rstrip())+'})();\n'
open(R,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',R],check=True)
print('ok',len(t))
