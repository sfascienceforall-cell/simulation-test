"""Balayage : toute opération écrite à l'écran est refaite avec les nombres AFFICHÉS, puis arrondie comme le résultat affiché."""
import re, math, sys
from lib import *
from decimal import Decimal, ROUND_HALF_UP
SET="""(L)=>{L.forEach(([i,v])=>{const c=document.querySelectorAll('.simhost .ctl')[i]; const s=c.querySelector('select'), r=c.querySelector('input[type=range]'); if(s){if(s.value!==v){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));}} else if(r){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));} else c.querySelectorAll('.seg button')[v].click();})}"""
N=r'[−+-]?\d+(?:[ \u202f\u00a0]\d{3})*(?:,\d+)?(?:·10[−-]?\d+)?'
def f(x):
    x=re.sub(r'[ \u202f\u00a0]','',x).replace('−','-').replace(',','.'); m=re.match(r'(.*?)·10(-?\d+)$',x); return float(m[1])*10**int(m[2]) if m else float(x)
def dec(x): x=x.split('·')[0]; return len(x.split(',')[1]) if ',' in x else 0
n=0; bad={}
def same(lab,calc,shown,d=None):
    """le résultat affiché est l'arrondi du calcul (à une demi-unité du dernier chiffre près)"""
    global n; n+=1; d=dec(shown) if d is None else d
    if abs(calc-f(shown))>0.5*10**-d+1e-7*max(1,abs(calc)): bad.setdefault(lab.split('|')[0],[]).append((lab,round(calc,5),shown))
def st(pg): s=pg.evaluate(STATE); return {r.split(' = ')[0]:r.split(' = ',1)[1] for r in s['ro']}, s['texts'], s['nt']
def band(tx,y0,y1): return ' '.join(x['t'] for x in tx if y0<x['y0']<y1)
with sync_playwright() as p:
    br=p.chromium.launch(); W=538
    if 1:
        cx,pg=open_page(br,'uc-c03-charge-formelle',W)
        for sp,k in (('so4',range(5)),('po4',range(5)),('clo4',range(5)),('co2',(1,2)),('nco',(1,2,3)),('n2o',(1,2,3))):
            for i in k:
                pg.evaluate(SET,[[0,sp],[1,i]]); seen=set()
                for _ in range(80):
                    run(pg,120,60); ro,tx,nt=st(pg); b=band(tx,10,48)
                    m=re.search(r'Somme = (.*) = +([−+]?\d+)$',b)
                    if m and b not in seen:
                        seen.add(b); e=m[1].replace('−','-').replace('×','*').replace(' ',''); same('charge somme|'+b,eval(e),m[2])
                    m=re.match(r'\w+ : +(\d) +− (\d) +− (\d) +=\s*([−+]?\d+)',b)
                    if m and b not in seen: seen.add(b); same('charge bandeau|'+b,int(m[1])-int(m[2])-int(m[3]),m[4])
                for x in tx:
                    m=re.search(r': (\d) − (\d) − (\d) = ([−+]?\d+)$',x['t'])
                    if m: same('charge pastille|'+x['t'],int(m[1])-int(m[2])-int(m[3]),m[4])
                m=re.search(r'FC\(\w+\) = (\d) − (\d) − (\d) = ([−+]?\d+)',nt); same('charge note|'+nt[:80],int(m[1])-int(m[2])-int(m[3]),m[4])
                if not any(s.startswith('Somme') for s in seen): bad.setdefault('charge : somme jamais vue',[]).append((sp,i))
        cx.close(); print('charges',n,flush=True)
        cx,pg=open_page(br,'uc-c03-pourcentage-ionique',W)
        for q in ('hi','hbr','hcl','hf','nacl','kcl','lif'):
            pg.evaluate(SET,[[0,q]]); run(pg,2500,50); ro,tx,nt=st(pg); b=band(tx,10,48); c=band(tx,50,82); pc=re.search(r', (\d+) %',b)[1]; m=re.search(rf'\) = ({N}) / ({N}) = (\d+) %',c); same('ionique bandeau|'+q,100*f(m[1])/f(m[2]),pc); same('ionique sous-titre|'+q,100*f(m[1])/f(m[2]),m[3])
            m=re.search(rf'= ({N}) / ({N}) = ({N}), soit (\d+) %',nt); same('ionique δ|'+q,f(m[1])/f(m[2]),m[3]); same('ionique %|'+q,100*f(m[3]),m[4],0)
        for j in range(0,331):
            pg.evaluate(SET,[[1,j/100]]); run(pg,50,50); ro,tx,nt=st(pg); b=band(tx,10,48); m=re.search(rf'Δχ = ({N}) : .*, (\d+) %',b); x=f(m[1]); same('Pauling|'+b,100*(1-math.exp(-x*x/4)),m[2]); same('Pauling sous-titre|'+b,100*(1-math.exp(-x*x/4)),re.search(r'= (\d+) %$',band(tx,50,82))[1]); n+=1; at='covalente apolaire' if x==0 else 'covalente'
            if ('entre' in b)!=(1.5<=x<2.0) and ('covalente' in b)!=(x<1.5): bad.setdefault('type libre',[]).append(b)
        cx.close(); print('ionique',n,flush=True)
        cx,pg=open_page(br,'uc-c04-clausius-clapeyron',W)
        for l in ('h2o','etoh','meoh','ace','eth','benz'):
            pg.evaluate(SET,[[0,l],[2,20]]); hi=pg.evaluate("+document.querySelectorAll('.simhost input[type=range]')[0].max")
            for t in range(0,int(hi)+1):
                Pe=(101.3,10,55,300,33.7,200)[t%6]; pg.evaluate(SET,[[2,t],[3,Pe]]); run(pg,50,50); ro,tx,nt=st(pg)
                m=re.search(rf'101,325·exp\[−\(({N})·10³/8,314\)\(1/({N}) − 1/({N})\)\] = ({N}) kPa',nt); P=101.325*math.exp(-f(m[1])*1000/8.314*(1/f(m[2])-1/f(m[3]))); same(f'Clapeyron note|{l} {t}',P,m[4])
                b=band(tx,10,48); c=band(tx,48,84); hh=re.search(rf'P = ({N}) kPa',b) or re.search(rf'P vap +={{1}} ({N}) kPa',c); h=hh[1]
                bt=re.search(rf'bout à +({N}) °C',b)
                if bt: n+=1; _=(bt[1]==re.match(N,ro["T d'ébullition sous Pext"])[0]) or bad.setdefault('Téb bandeau',[]).append((b,ro)); same(f'Pext bandeau|{l} {t}',Pe,re.search(rf'P ext +={{1}} ({N}) kPa',c)[1])
                if bool(bt)!=(ro['Bécher ouvert']=='il bout'): bad.setdefault('bandeau bout/ne bout pas',[]).append((l,t,Pe,b,ro['Bécher ouvert']))
                same(f'Clapeyron bandeau|{l} {t}',P,h); same(f'Clapeyron lecture|{l} {t}',P,re.match(N,ro['Pvap à T'])[0])
                tb=ro["T d'ébullition sous Pext"]; T=f(re.match(N,tb)[0]); a=[101.325*math.exp(-f(m[1])*1000/8.314*(1/(T+s+273.15)-1/f(m[3]))) for s in (-.0501,.0501)]; n+=1
                if not a[0]<=Pe<=a[1]: bad.setdefault('Téb',[]).append((l,Pe,tb,a))
                tg=[x['t'] for x in tx if x['t'].startswith('il bout à ')]; n+=1
                if tg and tg[0].replace('il bout à ','')!=tb: bad.setdefault('Téb canevas/lecture',[]).append((tg,tb))
            s=f(re.match(N,ro['Pente −ΔHvap/R'])[0]); H=f(m[1]); same('pente × R|'+l,-s*8.314/1000,re.search(rf'({N})·10³/8,314',nt)[1])
        cx.close(); print('Clapeyron',n,flush=True)
        cx,pg=open_page(br,'uc-c04-forces-ebullition',W)
        for g in range(4):
            pg.evaluate(SET,[[1,g]]); run(pg,14000,100); ro,tx,nt=st(pg); gp=re.match(rf'({N}) K',ro['Écart à la tendance'])[1]; T0=[-161.5,-33.3,100,19.5][g]; m=re.search(rf'vers ({N}) °C',nt); c=band(tx,50,82)
            if m: same(f'écart lecture|{g}',T0-f(m[1]),gp); same(f'écart bandeau|{g}',f(gp),re.search(rf'({N}) K au-dessus',c)[1]); same(f'écart pastille|{g}',f(gp),[x['t'] for x in tx if re.match(r'\+\d+ K$',x['t'])][0][:-2])
            else: same('écart CH4',abs(f(gp)),re.search(rf'écart : ({N}) K',c)[1])
        cx.close(); print('ébullition',n,flush=True)
        cx,pg=open_page(br,'uc-c04-tension-superficielle',W)
        for l in ('eau','etoh','hg','surf'):
            for j in list(range(10,201)):
                pg.evaluate(SET,[[1,l],[2,j/100]]); run(pg,6000 if j==10 else 400,100); ro,tx,nt=st(pg)
                for _ in range(20):
                    if ro['Hauteur h']!='…': break
                    run(pg,500,100); ro,tx,nt=st(pg)
                m=re.search(rf'h = 2 × ({N}) × cos ({N})° / \(({N}) × 9,81 × ({N})\) = ({N}) m, soit ({N}) mm',nt); h=2*f(m[1])*math.cos(math.radians(f(m[2])))/(f(m[3])*9.81*f(m[4])); same(f'Jurin m|{l} {j}',h,m[5]); same(f'Jurin mm|{l} {j}',h*1000,m[6]); n+=1
                bd=band(tx,10,48); sb=band(tx,50,82); bb=re.search(rf'(monte de|descend de|surfactant :) +({N}) mm',bd); b=('−' if bb[1]=='descend de' else '')+bb[2]; rs=(re.search(rf'r = ({N}) mm',sb) or [0,'0,25'])[1]; sh=re.search(rf'\(ρ·g·r\) = ({N}) mm',sb); hc=[x['t'] for x in tx if x['t']==b]; n+=2
                if sh and sh[1]!=b: bad.setdefault('Jurin sous-titre',[]).append((bd,sb))
                if not hc: bad.setdefault('Jurin hauteur sur le tube',[]).append((l,j,b,[x['t'] for x in tx][:20]))
                if 'deux fois' in sb: n+=1; dd=f(b)/(f(m[6])*(.25/.5)); _=abs(dd-2)<.02 or bad.setdefault('deux fois',[]).append((l,b))
                if not b==m[6]==re.match(N,ro['Hauteur h'])[0] or abs(f(rs)-f(m[4])*1000)>1e-9: bad.setdefault('Jurin incohérent',[]).append((l,j,b,m[6],ro['Hauteur h'],rs))
        pg.evaluate(SET,[[0,1]])
        def alv(lab):
            global n
            ro,tx,nt=st(pg); m=re.search(rf'2 × ({N}) / ({N}) = ({N}) Pa ≈ ({N}) cmH',nt); same(lab+' note|',2*f(m[1])/f(m[2]),m[3]); same(lab+' cmH2O|',f(m[3])/98.07,m[4]); P=[x['t'] for x in tx if x['t'].startswith('ΔP = ') and x['y0']>200 and 'γ' not in x['t']]
            if any(x['t']=='vidé' for x in tx):
                assert len(P)==1 and 'vidé' in ro.values(),(P,ro); same(lab+' un seul alvéole|',f(m[3]),re.search(rf'({N}) Pa',P[0])[1]); return ['vidé',P[0]]
            sb=re.search(rf'2γ/r : ({N}) Pa contre ({N}) Pa',band(tx,50,82)); R=[x['t'] for x in tx if x['t'].startswith('r = ')]
            a=[re.search(rf'({N}) Pa',x)[1] for x in P]; r=[f(re.search(N,x)[0]) for x in R]; g=f(m[1])
            for q in (0,1): same(lab+' alvéole|'+str((g,r)),2*g/(r[q]*1e-6),a[q])
            if sb: n+=1; _=sorted(map(f,sb.groups()))==sorted(map(f,a)) or bad.setdefault('bandeau alvéoles',[]).append((sb.groups(),a))
            sf=re.search(rf'écart de ({N}) Pa',band(tx,10,48)); s0=re.search(rf'au lieu de ({N}) Pa',band(tx,50,82))
            if sf and s0: same(lab+' surfactant|',abs(2*g/(r[0]*1e-6)-2*g/(r[1]*1e-6)),sf[1]); same(lab+' sans surfactant|',abs(0.1/(r[0]*1e-6)-0.1/(r[1]*1e-6)),s0[1])
            e=ro['Écart de pression']; same(lab+' écart|'+str((a,e)),abs(2*g/(r[0]*1e-6)-2*g/(r[1]*1e-6)),re.match(N,e)[0]); return r
        for g in range(5,73,3):
            for A,B in ((20,300),(35,40),(100,150),(155,95),(210,210),(300,25),(65,285)): pg.evaluate(SET,[[3,g],[4,A],[5,B]]); run(pg,50,50); alv('Laplace')
        pg.evaluate(SET,[[3,50],[4,100],[5,150]]); pg.evaluate("document.querySelectorAll('.simhost input[type=checkbox]')[0].click()")
        for _ in range(60): run(pg,100,50); r=alv('Laplace ouvert')
        print('  alvéoles à la fin :',r); cx.close()
    br.close()
print('opérations refaites :',n,'· en désaccord :',sum(map(len,bad.values())))
for k,v in bad.items(): print(' ',k,len(v),v[:4])
