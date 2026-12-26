#!/usr/bin/env python3
"""Assemble universite/chimie/sims-03.js et sims-04.js : blocs d'origine intacts + simulations refaites (src/)."""
import re, subprocess, os
R='/home/claude/sim-v7-CB/universite/chimie/'; S='/home/claude/vague7/CB/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
def cut(t):
    p=re.split(r'(?m)^(?=/\* ---------- \d\. )',t); return p
o3=cut(rd('orig-03.js')); o4=cut(rd('orig-04.js'))
def frag(f,old):
    if os.path.exists(S+f): return rd(f).rstrip('\n')+'\n\n'
    return old
lab=rd('labc.js').rstrip('\n')+'\n'; aid=rd('aides.js').rstrip('\n')+'\n'
def head(t):
    # première ligne (titre) puis LABC, puis la suite du bloc d'origine avec les aides du lot
    l,rest=t.split('\n',1); rest=rest.replace('(function(){\n','(function(){\n'+aid,1); return l+'\n'+lab+rest
tail3='})();\n'
last3=o3[5]; last4=o4[5]
a=head(o3[0])+o3[1]+frag('moment.js',o3[2])+frag('ionique.js',o3[3])+o3[4]
a+=frag('charge.js','')+tail3 if os.path.exists(S+'charge.js') else last3
b=head(o4[0])+frag('ebullition.js',o4[1])+o4[2]+frag('clapeyron.js',o4[3])+frag('tension.js',o4[4])
b+=frag('solides.js','')+tail3 if os.path.exists(S+'solides.js') else last4
for f,t in (('sims-03.js',a),('sims-04.js',b)):
    open(R+f,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+f],check=True)
print('ok',len(a),len(b))
