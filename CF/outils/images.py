"""Toutes les images des démos (60 par seconde) : chaque opération écrite dans le canevas est recalculée avec les nombres écrits, et les valeurs affichées à plusieurs endroits doivent s'accorder.
Usage : images.py <largeur> [ids] ; lit les textes tracés (fillText), recolle les morceaux, évalue. Rien n'est repris du code de la page."""
import sys,re
from decimal import Decimal as D, ROUND_HALF_UP
from math import log
from lib import *
JOIN=r"""()=>{const V=window.__V,T=V.cur.length>3?V.cur:V.last,L=[];let c=null;for(const t of T){if(t.a<.3)continue;const sup=c&&Math.abs(t.x0-c.x1)<2.6&&Math.abs(t.ym-c.y)<14&&t.x0>=c.x1-2.6;
 const raised=sup&&t.fs<c.fs*.8?(t.ym<c.y-1?'^':'_'):'';if(sup){c.t+=raised?raised+'{'+t.t+'}':t.t;c.x1=t.x1;}else{c={t:t.t,x0:t.x0,x1:t.x1,y:t.ym,fs:t.fs};L.push(c);}}return [L.map(q=>q.t),[...document.querySelectorAll('.read .ro b')].map(b=>{const k=b.cloneNode(true);k.querySelectorAll('sup').forEach(s=>s.replaceWith('^{'+s.textContent+'}'));return k.textContent}),[...document.querySelectorAll('.note')].map(n=>n.textContent).join(' ')]}"""
LOOP=r"""([n,js])=>{const f=eval(js),o=[];for(let i=0;i<n;i++){__S.step(1000/60);o.push(f())}return o}"""
num=lambda s: float(s.replace('\u202f','').replace(' ','').replace('−','-').replace(',','.').strip('()'))
def dec(s): s=s.strip('()'); return len(s.split(',')[1]) if ',' in s else 0
def arr(v,d): q=D(1).scaleb(-d); return float(D(repr(round(v,9))).quantize(q,ROUND_HALF_UP))
N=r'\(?[−+]?[\d\u202f ]*\d(?:,\d+)?\)?'
seen={}
START={'c0':1.0,'h0':1.1}
def chk(kind,txt,v,res,d,t):
    seen[kind]=seen.get(kind,0)+1
    if abs(arr(v,d)-res)>10**-d*1e-3: bad.setdefault((kind,txt),[]).append((t,arr(v,d)))
def un(s,i=0): return num(s)
def ligne(x,t):
    y=x.replace('\u202f/\u202f','/')
    m=re.search(rf'= ({N}) − ({N}) × ({N}) = ({N}) V',y)
    if m: a,b,c,e=map(num,m.groups()); chk('E',y,a-b*c,e,dec(m[4]),t)
    m=re.search(r'\((0,\d+)/(\d)\)·log Q = \S+ − (0,\d+)',y)
    if m: chk('pente',y,num(m[1])/num(m[2]),num(m[3]),dec(m[3]),t)
    m=re.search(rf'−(\d) × 96 485 × ({N}) = ({N}) kJ/mol',y)
    if m: chk('ΔG',y,-num(m[1])*96485*num(m[2])/1000,num(m[3]),dec(m[3]),t)
    m=re.search(rf'= \((\d) × ({N})\)/(0,\d+) = ({N})',y)
    if m: chk('log K',y,num(m[1])*num(m[2])/num(m[3]),num(m[4]),dec(m[4]),t)
    m=re.search(rf'({N}) × ln\(({N})/({N})\) = ({N}) mV',y)
    if m: chk('Nernst',y,num(m[1])*log(num(m[2])/num(m[3])),num(m[4]),1,t)
    m=re.search(rf'E° = ({N}) − ({N}) = ({N}) V',y)
    if m: chk('E°',y,num(m[1])-num(m[2]),num(m[3]),2,t)
    m=re.match(r'^(\d+) × (\d+) = (\d+) e\^',y)
    if m: chk('n × e⁻',y,num(m[1])*num(m[2]),num(m[3]),0,t)
    m=re.match(r'^(\d+) − (\d+) = (\d+) H',y)
    if m: chk('H⁺',y,num(m[1])-num(m[2]),num(m[3]),0,t)
    m=re.match(rf'^(Mn|Cr|Fe|O|H|I|Cl|charge|ch\.) ?({N}) ?([=≠]) ?({N})$',y)
    if m: chk('pastille',y,0 if (num(m[2])==num(m[4]))==(m[3]=='=') else 1,0,0,t)
def croise(sid,T,ro,nt,t):
    g=T[0]; J=' | '.join(T)
    f=lambda pat,s=J: (re.search(pat,s) or [None,None])[1]
    def eg(k,a,b,d): 
        seen[k]=seen.get(k,0)+1
        if a is not None and b is not None and abs(arr(num(a),d)-arr(num(b),d))>10**-d*1e-3: bad.setdefault((k,a+' / '+b),[]).append((t,''))
    if 'nernst' in sid:
        h=f(r'^E = ([−\d,]+) V'); l=f(r'= ([−\d,]+) V(?: \||$)'); 
        if h: d=dec(h); eg('E titre/calcul',h,l,d); eg('E lecture/calcul',ro[2].replace(' V',''),l,dec(l)); eg('E voltmètre',f(r'\| ([−\d,]+) V \|'),h,d)
        c=f(r'ΔG = ([−+\d,]+) kJ/mol \|'); l2=f(r'96 485 × \S+ = ([−+\d,]+) kJ')
        if c and 'ΔG° = −' not in J: eg('ΔG pastille/calcul',c,l2,dec(c)); eg('ΔG lecture',ro[3].replace(' kJ/mol',''),c,dec(c))
        m=re.search(r'(\d+) % des (\w\w\^\{2?\+\}) ont réagi : \|?E\|? (?:n’a perdu que|a perdu) ([\d,]+) V',J)
        if m:
            cu=re.findall(re.escape('['+m[2]+']')+r' = ([\d,]+)(?:·10\^\{−(\d+)\})? mol/L',J); cu=cu[START.get('i',-1)]; cv=num(cu[0])*10**-int(cu[1] or 0); chk('% réagi',m[0]+' '+str(cu),100*(1-cv/START['c0']),num(m[1]),0,t); dd=dec(m[3]); chk('perdu',m[0]+' '+h,arr(abs(START['h0']),dd)-arr(abs(num(l)),dd),num(m[3]),dd,t)
    if 'dosage' in sid:
        m=re.search(r'\[Fe\^\{2\+\}\]_\{0\} = ([\d,]+) mol/L',J); o=re.search(r'(\d) × (0,\d+) × ([\d,]+) ÷ (\d+)',J)
        if m and o: chk('[Fe²⁺]₀',m[0]+' ← '+o[0],num(o[1])*num(o[2])*num(o[3])/num(o[4]),num(m[1]),3,t)
        m2=re.search(r'= (\d) × (0,\d+) × ([\d,]+)·10\^\{?−3\}? = ([\d,]+)·10\^\{?−(\d)\}? mol',nt.replace('10−3','10^−3'))
        e1=f(r'E = ([\d,]+) V'); lcd=[x for x in T if re.fullmatch(r'[\d,]+ V',x)]
        if e1 and lcd: eg('E pastille/voltmètre',e1,lcd[0][:-2],2)
        if lcd and ro[1]!='—': eg('E voltmètre/lecture',ro[1].replace(' V',''),lcd[0][:-2],2)
        if 'il reste du Fe' in J: seen['il reste du Fe²⁺']=seen.get('il reste du Fe²⁺',0)+1
    if 'membrane' in sid:
        h=re.search(r'([−+\d,]+) mV',g); lcd=[x for x in T[1:] if re.fullmatch(r'[−+\d,]+ mV',x)]; v=f(r'\| V ([−+\d,]+)')
        eg('V titre/voltmètre',h[1],lcd[0][:-3],1); eg('V titre/courbe',h[1],v,1); eg('V lecture',h[1],ro[4].replace(' mV',''),1)
        m=re.search(r'hyperkaliémie : ([−\d,]+) → ([−\d,]+) mV',J)
        if m: chk('hyperkaliémie',m[0]+' '+h[1],num(h[1]),num(m[2]),1,t); chk('hyper départ',m[0],26.71*log(12.1/189.98),num(m[1]),1,t)
        if '≈ 0 mV' in J: bad.setdefault(('dépolarisation nulle',J[:80]),[]).append((t,''))
        m=re.search(r'V = (26,71|[\d,]+) × ln\[\(([\d,]+) \+ ([\d,]+) × 145 \+ ([\d,]+) × 4\)/\((\d+) \+ ([\d,]+) × 12 \+ ([\d,]+) × 110\)\] = ([−+\d,]+) mV',nt)
        if m: a=[num(z) for z in m.groups()]; chk('Goldman (note)',m[0],a[0]*log((a[1]+a[2]*145+a[3]*4)/(a[4]+a[5]*12+a[6]*110)),a[7],1,t)
DUR={'uc-c08-equilibrage-redox':42,'uc-c08-nernst-deltag':28,'uc-c08-dosage-redox':41,'uc-c08-potentiel-membrane':21}
if __name__=='__main__':
    w=int(sys.argv[1]); ids=sys.argv[2].split(',') if len(sys.argv)>2 else IDS; tot=0
    with sync_playwright() as p:
        br=p.chromium.launch()
        for sid in ids:
            bad={}; seen.clear(); globals()['bad']=bad; errs=[]; cx,pg=open_page(br,sid,w,errs=errs); t=.3; n=0
            while t<DUR[sid]:
                for T,ro,nt in pg.evaluate(LOOP,[60,JOIN]):
                    t+=1/60; n+=1
                    for x in T: ligne(x,round(t,2))
                    croise(sid,T,ro,nt,round(t,2))
            print(w,sid[7:],n,'images | contrôles :',dict(seen),'| écarts',len(bad),errs[:2],flush=True); tot+=len(bad)
            for k,v in list(bad.items())[:14]: print('    ',k,len(v),'×',v[0])
            cx.close()
        br.close()
    print('TOTAL ÉCARTS',tot)
