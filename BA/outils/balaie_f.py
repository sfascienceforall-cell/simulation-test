import re
ATOMES=False
def defauts(s):
    out=[]; k=min(1,s['w']/340); T=[t for t in s['T'] if t['al']>=.3 and not (ATOMES and re.fullmatch('[HOCNRP]',t['t']) and t['fs']!=15.5*k)]
    for t in T:
        d=[]
        if t['x0']<-.5 or t['x1']>s['w']+.5 or t['y0']<-.5 or t['y1']>s['h']+.5: d.append('HORS CADRE')
        elif t['x0']<11.5*k or t['x1']>s['w']-11.5*k: d.append('touche le bord de la carte')
        if t['cov']>.06 or (t['y1']-t['y0']>=6 and (t.get('win',0)>.3 or t.get('win',0)>.15 and t['cov']>.015)): d.append(f"RECOUVERT encre {100*t['cov']:.0f} %, pire lettre {100*t.get('win',0):.0f} %")
        if t['fs']<8.8 or (t['fs']<11 and len(t['t'])>3): d.append(f"petit {t['fs']:.1f}")
        for x in d: out.append((x.split(' ')[0],t['t'],x,round(t['x0']),round(t['x1']),round(t['y0']),round(t['y1'])))
    for i in range(len(T)):
        for j in range(i+1,len(T)):
            a,b=T[i],T[j]; ox=min(a['x1'],b['x1'])-max(a['x0'],b['x0']); oy=min(a['y1'],b['y1'])-max(a['y0'],b['y0'])
            if ox>1.5 and oy>2 and not a['t']==b['t']: out.append(('SUR',a['t']+' / '+b['t'],f'chevauche {ox:.0f}×{oy:.0f}',round(max(a['x0'],b['x0'])),0,round(max(a['y0'],b['y0'])),0))
    return out
