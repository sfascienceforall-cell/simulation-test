#!/usr/bin/env python3
"""Assemble sims-06.js et sims-L12.js : blocs d'aides + simulations refaites (src/) ; une simulation pas encore refaite garde son bloc d'origine."""
import re, subprocess, os, sys
R='/home/claude/sim-v7-CD/universite/chimie/'; S='/home/claude/vague7/CD/src/'
rd=lambda f:open(S+f,encoding='utf-8').read()
cut=lambda t:re.split(r'(?m)^(?=/\* ---------- \d\. )',t)
def tail(b): return re.sub(r'\}\)\(\);\s*$','',b).rstrip()+'\n\n'
aid=rd('labc.js')+rd('bkv.js')+rd('ucd.js')
o6=cut(rd('orig-06.js')); oL=cut(rd('orig-L12.js'))
def frag(f,old): return (rd(f).rstrip()+'\n\n') if os.path.exists(S+f) else tail(old)
h6=o6[0].split('\n',1); hL=oL[0].split('\n',1)
allL=os.path.exists(S+'dilution.js') and os.path.exists(S+'echelle.js')
a=h6[0]+'\n'+aid+'(function(){\nvar P = function(){ return SFA.draw.palette; };\n\n' if not all(os.path.exists(S+f) for f in ('precip.js','ice.js','solph.js','vanthoff.js','complex.js')) else h6[0]+'\n'+aid+'(function(){\n'
a+=(rd('com06.js').rstrip()+'\n\n' if os.path.exists(S+'com06.js') else '')
a+=frag('precip.js',o6[1])+frag('ice.js',o6[2])+frag('solph.js',o6[3])+frag('vanthoff.js',o6[4])+frag('complex.js',o6[5])+'})();\n'
b=hL[0]+'\n'+aid+('(function(){\n' if allL else hL[1])+rd('comL12.js').rstrip()+'\n\n'+frag('echelle.js',oL[1])+frag('dilution.js',oL[2])+'})();\n'
for f,t in (('sims-06.js',a),('sims-L12.js',b)):
    open(R+f,'w',encoding='utf-8').write(t); subprocess.run(['node','--check',R+f],check=True)
print('ok',len(a),len(b))
