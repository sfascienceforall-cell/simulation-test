#!/usr/bin/env python3
"""Assemble chimie/<id>/scene.js : aides communes + la scène (src/). Usage : build.py [ids]"""
import subprocess, sys
R='/home/claude/sim-v7-OA/chimie/'; S='/home/claude/vague7/OA/src/'
rd=lambda f:open(S+f,encoding='utf-8').read().rstrip()+'\n'
IDS={'ph-metre':['bkv.js'],'predominance-pi':['aa.js','mol3.js'],'stoechiometrie-labo':['bkv.js'],'le-chatelier':[]}
import os
for i in (sys.argv[1:] or IDS):
    if not os.path.exists(S+i+'.js'): print(i,'pas encore écrit'); continue
    h=f'/* SFA · scène animée de la page chimie/{i}/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */\n(function(){{\n'
    t=h+''.join(rd(f) for f in ['labc.js']+(['bkv.js'] if 'bkv.js' in IDS[i] else [])+['aid.js','com.js']+[f for f in IDS[i] if f!='bkv.js']+[i+'.js'])+'})();\n'
    open(R+i+'/scene.js','w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+i+'/scene.js'],check=True); print(i,len(t))
