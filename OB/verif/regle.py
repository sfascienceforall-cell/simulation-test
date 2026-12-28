"""la règle de la scène SN/E contre l'outil de la page (window.__sne.predict), pour les 4 substrats communs et les 5 conditions"""
import sys,json; sys.path.insert(0,'/home/claude/vague7/OB/outils')
from lib import *
D=json.load(open('/tmp/ob/dump.json'))
MAP={'OH':('OH','pro','amb'),'tBu':('tBuO','pro','amb'),'I':('I','apro','amb'),'H2O':('H2O','pro','amb'),'H2Oc':('H2O','pro','chaud')}
with sync_playwright() as p:
    br=p.chromium.launch(); cx,pg=open_page(br,'substitution-elimination',1280,step=False,hook=False); ko=0
    for q in D['sne']:
        n,sv,T=MAP[q['r']]; R=pg.evaluate("([s,n,sv,T])=>{const R=__sne.predict(s,n,sv,T);return {maj:R.maj,min:R.min,speed:R.speed,P:__sne.prodList(s,n,R).map(x=>[x.nom,x.role,x.mech])}}",[q['s'],n,sv,T])
        ok=(q['m'] in R['maj']) if q['m'] else R['speed']=='nulle'; nom=q['alc'] if q['m'] in('E2','E1') else q['subst']
        ok2=q['m'] is None or q['lent'] or any(nom in x[0] and x[1]=='majoritaire' for x in R['P']); ok3=(R['speed']=='très lente')==q['lent']; b=q['b']; low=min((v,k) for k,v in b.items() if v is not None)[1]; ok4=q['m'] is None or q['lent'] or low==('SN1' if q['m']=='E1' else q['m'])
        if not(ok and ok2 and ok3 and ok4): ko+=1
        print('  ' if ok and ok2 and ok3 and ok4 else '**',q['s'],q['r'],'scène',q['m'],nom,'| page',R['maj'],R['speed'],'| plus basse',low,b)
    print(ko,'écarts'); br.close()
