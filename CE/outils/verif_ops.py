"""lecture des nombres affichés et réévaluation des opérations écrites (partagé par verif.py et grille.py)"""
import re
LINES="""()=>{const T=(__V.cur.length>3?__V.cur:__V.last); const L=[]; let cur=null; for(const t of T){ if(cur && Math.abs(t.x0-cur.x)<1.6 && Math.abs(t.ym-cur.y)<9){ const k=t.fs/cur.fs; if(k<0.8){ cur.s+= t.ym<cur.y-1 ? '^{'+t.t.replace('−','-')+'}' : '_'+t.t+' '; } else cur.s+=t.t; cur.x=t.x1; } else { cur={s:t.t,x:t.x1,y:t.ym,fs:t.fs}; L.push(cur);} } return L.map(l=>l.s)}"""
def num(t):
    m=re.search(r'(-?\d+(?:\.\d+)?)',t.replace('\u202f','').replace('−','-').replace(',','.')); return float(m[1])
def arrondi(t,val):
    m=re.search(r'(-|−)?(\d+)(?:,(\d+))?',t.replace('\u202f','')); v=float(m[2]+'.'+(m[3] or '0')); return abs(v-val)<=.5000001*10**-len(m[3] or '')*1.0001+1e-12
def ops(lines):
    n=0; bad=[]
    for s in lines:
        q=re.sub(r'_\S*\s?','',s); P=q.split('=')
        for a,b in zip(P,P[1:]):
            a=a.split(':')[-1].strip(); b=b.strip()
            if not re.search('[×÷+−]',a) or re.search(r'[A-Za-zÀ-ÖØ-öø-ÿΔτ½\[\]#^{]',a): continue
            try: v=eval(a.replace('\u202f','').replace(',','.').replace('−','-').replace('×','*').replace('÷','/'))
            except Exception: continue
            n+=1
            if '≈' in b: continue
            if not arrondi(b,v): bad.append(('OPERATION',s,v))
    return n,bad
