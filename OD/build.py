#!/usr/bin/env python3
"""Assemble chimie/<id>/scene.js : aides communes + la scène (src/). Usage : build.py [ids]"""
import subprocess, sys, os
R='/home/claude/sim-v7-OD/chimie/'; S='/home/claude/vague7/OD/src/'
rd=lambda f:open(S+f,encoding='utf-8').read().rstrip()+'\n'
IDS={'cinetique':['labo.js'],'thermochimie':['mol2.js'],'proprietes-colligatives':[],'diagramme-phases':['mol2.js']}
for i in (sys.argv[1:] or IDS):
    if not os.path.exists(S+i+'.js'): print(i,'pas encore écrit'); continue
    h=f'/* SFA · scène animée de la page chimie/{i}/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */\n(function(){{\n'
    t=h+''.join(rd(f) for f in ['labc.js','aid.js','com.js']+IDS[i]+[i+'.js'])+'})();\n'
    open(R+i+'/scene.js','w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+i+'/scene.js'],check=True); print(i,len(t))
