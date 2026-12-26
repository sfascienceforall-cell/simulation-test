#!/usr/bin/env python3
"""Assemble sims-07.js et sims-L08.js : aides + simulations refaites (src/) ; le mécanisme et l'osmose gardent leur bloc d'origine."""
import re, subprocess, os
R='/home/claude/sim-v7-CE/universite/chimie/'; S='/home/claude/vague7/CE/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
cut=lambda t:re.split(r'(?m)^(?=/\* ---------- \d\. )',t)
def tail(b): return re.sub(r'\}\)\(\);\s*$','',b).rstrip()+'\n\n'
aid=rd('labc.js').rstrip()+'\n'+rd('uce.js').rstrip()+'\n'
o7=cut(rd('orig-07.js')); oL=cut(rd('orig-L08.js'))
def frag(f,old): return (rd(f).rstrip()+'\n\n') if os.path.exists(S+f) else tail(old)
h=o7[0].split('\n',1)
a=h[0]+'\n'+aid+rd('bkv.js').rstrip()+'\n'+h[1].rstrip()+'\n'+rd('com07.js').rstrip()+'\n\n'+frag('vitesses.js',o7[1])+tail(o7[2])+frag('arrhenius.js',o7[3])+frag('pharma.js',o7[4])+frag('michaelis.js',o7[5])+'})();\n'
hL=oL[0].split('\n',1)
b=hL[0]+'\n'+aid+hL[1].rstrip()+'\n\n'+tail(oL[1])+frag('cryo.js',oL[2])+'})();\n'
for f,t in (('sims-07.js',a),('sims-L08.js',b)):
    open(R+f,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+f],check=True)
print('ok',len(a),len(b))
