#!/usr/bin/env python3
"""Assemble chimie/<id>/scene.js : une fonction immédiate (aides + données + scène). build.py [id…]"""
import subprocess, os, sys
W='/home/claude/sim-v7-OC/chimie/'; S='/home/claude/vague7/OC/src/'
rd=lambda f:open(S+f,encoding='utf-8').read().rstrip()+'\n'
P={'configuration-electronique':['labc.js','aid.js','com.js','elem.js','config.js'],
   'tendances-periodiques':['labc.js','aid.js','com.js','elem.js','tend.js'],
   'nomenclature-organique':['labc.js','aid.js','dataNO.js','mol.js','rxb.js','draw.js','com.js','nomen.js'],
   'isomerie-constitution':['labc.js','aid.js','dataIS.js','mol.js','rxb.js','draw.js','com.js','isom.js']}
for i in sys.argv[1:] or P:
    F=P[i]
    if not all(os.path.exists(S+f) for f in F): print(i,'pas encore de source'); continue
    t='/* Scène animée de la page chimie/'+i+'/ : simulation SFA originale (vague 7, 28/12/2026). Fichier assemblé : aides de dessin, données, scène. */\n(function(){\n'+''.join(rd(x) for x in F)+'})();\n'
    p=W+i+'/scene.js'; open(p,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',p],check=True); print(i,len(t))
