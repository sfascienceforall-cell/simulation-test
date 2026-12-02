"""Génère universite/physique/phys-meta.js à partir de l'accueil de la physique (chapitres, simulations, chapitre d'exercices)."""
import re,json,html,sys
import os
root=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(root+'/universite/physique/catalogue.html',encoding='utf-8').read()
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from phys_exo_counts import EXOS, REVISION
EXN=json.load(open(root+'/universite/physique/exercices/compte.json',encoding='utf-8'))   # relu par kit/phys_exo_counts.py
chs=[]
for m in re.finditer(r'<section id="([A-Z0-9]+)"><h2>([^<]*)<em[^>]*>[^<]*</em></h2><div class="grid">(.*?)</div></section>',s,re.S):
    sid,t,body=m.groups(); sims=[]
    for a in re.finditer(r'<a class="card" href="([^"]+)"[^>]*>.*?<b>(.*?)</b>',body,re.S):
        href,b=a.groups(); b=re.sub(r'<span[^>]*>.*?</span>','',b)
        sims.append({'id':href.rstrip('/').split('/')[-1],'t':html.unescape(re.sub('<[^>]+>','',b)).strip()})
    ex=EXOS.get(sid,[])
    chs.append({'id':sid,'t':html.unescape(t).strip(),'exo':ex[0] if ex else None,'exos':ex,'xn':sum(EXN[e]['n'] for e in ex),'sims':sims})
assert len(chs)>=15,len(chs)
out='/* généré par build_phys_meta.py : chapitres de la physique BA1 (ordre de l\'accueil) */\nwindow.SFA_PHYS='+json.dumps({'cours':'Physique BA1','matiere':'physique','chapitres':chs,
  'exercices':[{'t':c['t'],'n':c['n'],'theo':c['theo']} for c in EXN],'revision':REVISION},ensure_ascii=False)+';\n'
open(root+'/universite/physique/phys-meta.js','w',encoding='utf-8').write(out)
print(len(chs),sum(len(c['sims']) for c in chs))
