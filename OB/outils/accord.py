"""accord.py [largeur] : (b) 20 cas SN/E, 10 cas carbonyles et le duel avec les deux nucléophiles, du début à la fin : titre, étiquettes, cases et note ; le groupe partant ne finit sur aucun atome étranger.
(c) 13 molécules d'aromaticité : aucun nombre d'électrons écrit (titre, sous-titre, cases) avant que le compteur l'ait atteint. -t : transcription complète."""
import sys, re, json
from lib import *
import tourne
W=int(sys.argv[1]) if len(sys.argv)>1 and sys.argv[1].isdigit() else 538
JS=r"""([sets,T,pas])=>{ const ctl=()=>document.querySelectorAll('.simhost .ctl'),S=__S,V=__V; const set=([i,v])=>{const c=ctl()[i],e=c.querySelector('input,select');if(e){ if(typeof v==='number')e.selectedIndex=v; else e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}))}else c.querySelectorAll('.seg button')[v].click()};
 sets.forEach(set); const O=[]; let pr=''; const z=Math.min(1,document.querySelector('.simhost canvas').offsetWidth/335);
 for(let t=0;t<T;t+=pas){ S.step(pas*1000); const X=V.cur.filter(q=>q.a>.35&&q.t.trim()).map(q=>({t:q.t,x:q.x0/z,y:q.ym/z,f:q.fs/z}));
  const li=(a,b)=>X.filter(q=>q.y>=a&&q.y<b).map(q=>q.t).join(''); const ti=li(0,46),so=li(46,84); const ro=[...document.querySelectorAll('.simhost .read .ro b')].map(e=>e.innerText.trim()); const nt=(document.querySelector('.simhost .note')||{}).innerText||''; const eti=X.filter(q=>q.y>92&&q.y<396&&!/^(C\d?|H|O|N|S|I|F|Cl|Br|CH|3|CH₃|[omp]|[+−]|δ+[+−]?|\d)$/.test(q.t)).map(q=>q.t).join(' ¦ '); const bas=X.filter(q=>q.y>=404).map(q=>q.t).join(' ¦ ');
  const cpt=X.filter(q=>Math.abs(q.y-464)<14&&q.f>19&&/^\d+$/.test(q.t)).map(q=>q.t)[0]; const k=[ti,so,eti,ro.join('|'),nt,cpt].join('§'); if(k!==pr){pr=k;O.push({t:+(t+pas).toFixed(2),ti,so,eti,ro,nt,cpt,bas})} }
 return {O,mol:V.mol}; }"""
def page(br,sid,errs):
    cx=br.new_context(viewport={'width':W,'height':1000}); pg=cx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort()); pg.route('**/scene.js',tourne.patch); pg.add_init_script(HOOK); pg.add_init_script(STEP)
    pg.goto(BASE+sid+'/'); pg.wait_for_selector('.simhost canvas'); pg.evaluate('document.fonts.ready.then(()=>1)'); pg.wait_for_timeout(300); pg.evaluate('__S.run(300)'); return cx,pg
PB=[]
def pb(cas,t,m): PB.append(f'{cas} à {t} s : {m}'); print('   !!',cas,t,m)
if __name__=='__main__':
    TR='-t' in sys.argv
    with sync_playwright() as p:
        br=p.chromium.launch(); errs=[]
        cx,pg=page(br,'aromaticite',errs)
        for i in range(13):
            r=pg.evaluate(JS,[[[0,i]],15.0 if i==0 else 9.0,0.05]); fin=r['O'][-1]; N=int(fin['cpt'])
            for o in r['O']:
                ec=[int(x) for x in re.findall(r'(\d+) électrons? π',o['ti']+' '+o['so'])]+[int(x) for x in re.findall(r'(\d+) = 4n',o['ti'])]
                ro0=int(re.match(r'\d+',o['ro'][0]).group()) if re.match(r'\d+',o['ro'][0]) else None; cp=int(o['cpt']) if o['cpt'] else None
                if ec and (cp!=ec[0] or ro0!=ec[0]): pb('arom %d'%i,o['t'],f"titre {ec} compteur {cp} case {o['ro'][0]}")
                if cp is not None and ro0!=cp: pb('arom %d'%i,o['t'],f"compteur {cp} case {o['ro'][0]}")
                if re.search(r'^[01] comptés|^([2-9]|1\d) compté$',o['ro'][0]): pb('arom %d'%i,o['t'],'accord : '+o['ro'][0])
            d=[o['t'] for o in r['O'] if re.search(r'\d+ électrons? π|= 4n',o['ti'])]; print('aromaticité',i,fin['ro'],'nombre au titre dès',d[:1],'| titres',list(dict.fromkeys(o['ti'] for o in r['O'])))
        cx.close()
        for sid,cas in (('substitution-elimination',[[[0,a],[1,b]] for a in 'MPST' for b in ('OH','tBu','I','H2O','H2Oc')]),('carbonyles-derives',[[[2,'am'],[0,0]],[[2,'ol'],[0,0]]]+[[[1,a],[2,b]] for a in ('chl','anh','est','ami','ald') for b in ('am','ol')])):
            cx,pg=page(br,sid,errs)
            for s in cas:
                r=pg.evaluate(JS,[s,13.0,0.1]); O=r['O']; f=O[-1]; nom='+'.join(str(c[1]) for c in s)
                print('==',sid[:5],nom); L=O if TR else [f]; vu=None
                for o in L:
                    k=(o['ti'],o['so'],o['eti'],tuple(o['ro'])); 
                    if k!=vu: print(f"  {o['t']:5.1f} {o['ti']} — {o['so']} [{o['eti']}] {o['ro']}"); vu=k
                print('        note :',f['nt'][:230])
                for o in O:
                    tx=' '.join([o['ti'],o['so'],o['eti']]+o['ro'])
                    if 'à chaud' in o['eti'] and '25 °C' in tx: pb(nom,o['t'],'à chaud et 25 °C')
                    if 'pas une SN2' in tx and 'SN2' in f['ti']: pb(nom,o['t'],'« pas une SN2 » puis SN2')
                    if '—' in o['ro']: pb(nom,o['t'],'case vide')
                if sid[0]=='s':
                    m=re.search(r'SN1|SN2|E1|E2',f['ro'][0]); m=m.group() if m else None
                    mt=re.search(r'^(SN1|SN2|E1|E2)|^(Inversion)',f['ti']); mt=(mt.group(1) or 'SN2') if mt else None
                    if m!=mt and not (m is None and 'Presque' in f['ti']): pb(nom,f['t'],f"titre {f['ti']} case {f['ro'][0]}")
                    if ': ' in f['ti'].replace('\u00a0',' ') and 'inversion' not in f['ti'].lower() or f['ti'].startswith('Inversion'):
                        pd=re.split(r'\s*:\s*',f['ti'].replace('\u00a0',' '),maxsplit=1)[-1]
                        if pd!=f['ro'][1]: pb(nom,f['t'],f'produit titre « {pd} » case « {f["ro"][1]} »')
                # groupe partant (Br, Cl ou groupe lié au départ à C) contre les atomes étrangers, à la fin
                for M in r['mol']:
                    for i,q in enumerate(M):
                        if q['e'] in ('Br','Cl') and q['al']>.5:
                            g=min(((((q['x']-z['x'])**2+(q['y']-z['y'])**2)**.5-q['r']-z['r']),z['e']) for j,z in enumerate(M) if j!=i and z['al']>.5)
                            if 'à prévoir' not in f['ti'] and g[0]<3 and not re.search(r'lente|Presque|Rien',f['ti']): pb(nom,'fin',f"{q['e']} à {g[0]:.1f} px de {g[1]}")
                            else: print(f"        {q['e']} : atome le plus proche {g[1]} à {g[0]:.0f} px")
            cx.close()
        print('erreurs',errs); br.close()
    print('TOTAL',len(PB)); [print(' -',x) for x in PB]
