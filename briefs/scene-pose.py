#!/usr/bin/env python3
"""Pose la scène animée en tête d'une ancienne page de chimie :  (depuis la racine du worktree) python3 /home/claude/briefs/scene-pose.py <id> "<titre des outils>"
La page doit déjà avoir son fichier chimie/<id>/scene.js. Sans effet si la scène est déjà posée."""
import sys, os
i, t = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else "Les outils de la page")
R = os.getcwd(); p = f'{R}/chimie/{i}/index.html'; s = open(p, encoding='utf-8').read()
if 'id="scene"' in s: print(i, ': scène déjà posée'); sys.exit()
def une(a, b):
    global s
    assert s.count(a) >= 1, (i, 'introuvable', a); s = s.replace(a, b, 1)
une('<link rel="stylesheet" href="../../kit/sfa-nav.css"></head>', '<link rel="stylesheet" href="../../secondaire/_lib/sfa-sec.css"><link rel="stylesheet" href="../../kit/sfa-nav.css"></head>')
une('<section class="sfa-sim">', f'<section class="sfa-sim simhost" id="scene" aria-label="Simulation animée"></section>\n<h2 class="anc-titre">{t}</h2>\n<section class="sfa-sim">')
une('<link rel="stylesheet" href="../../kit/sfa-shell.css">', f'<script>window.SFA_SIMPAGE="{i}";</script><script src="../../secondaire/_lib/sfa-sec.js"></script><script src="scene.js"></script><script src="../_scene.js"></script><link rel="stylesheet" href="../../kit/sfa-shell.css">')
open(p, 'w', encoding='utf-8').write(s); print(i, ': scène posée')
