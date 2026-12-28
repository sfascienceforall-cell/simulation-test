#!/usr/bin/env python3
"""Assemble chimie/<id>/scene.js : une fonction immédiate (aides + moteur moléculaire + géométries + scène). build.py [id…]"""
import subprocess, os, sys
W='/home/claude/sim-v7-OB/chimie/'; S='/home/claude/vague7/OB/src/'
rd=lambda f:open(S+f,encoding='utf-8').read().rstrip()+'\n'
P={'aromaticite':('arom.js','dataAR.js'),'effets-electroniques':('effets.js','dataEF.js'),'conformations':('conf.js',None),'substitution-elimination':('sne.js','dataSE.js'),'carbonyles-derives':('acyl.js','dataAC.js')}
for i in sys.argv[1:] or P:
    f,g=P[i]
    if not os.path.exists(S+f): print(i,'pas encore de source'); continue
    F=['labc.js','aid.js']+([g] if g else [])+['mol.js','rxb.js','draw.js','com.js',f]
    t='/* Scène animée de la page chimie/'+i+'/ : simulation SFA originale (vague 7, 28/12/2026). Fichier assemblé : aides de dessin, moteur moléculaire, scène. */\n(function(){\n'+''.join(rd(x) for x in F)+'})();\n'
    p=W+i+'/scene.js'; open(p,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',p],check=True); print(i,len(t))
