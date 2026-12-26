"""Chaque commande : arrête la démo ? bornes, toutes les options, tous les boutons ; textes, NaN, erreurs."""
import sys, time, re
from lib import *
w=int(sys.argv[1]) if len(sys.argv)>1 else 420; ids=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else IDS
VAL="""()=>[...document.querySelectorAll('.simhost .ctl')].map(c=>{const i=c.querySelector('input,select'); if(i) return i.type==='checkbox'?i.checked:i.value; const b=c.querySelector('.seg .on'); return b?b.innerText:''})"""
LIST="""()=>{const r=[]; document.querySelectorAll('.simhost .ctl').forEach((c,i)=>{const e=c.querySelector('input,select'), lab=(c.querySelector('label')||{}).innerText||''; const vis=c.offsetParent!==null;
 if(e&&e.type==='range') r.push({k:'range',i,lab,min:+e.min,max:+e.max,step:+e.step,vis}); else if(e&&e.tagName==='SELECT') r.push({k:'select',i,lab,opts:[...e.options].map(o=>o.value),vis}); else if(e) r.push({k:'check',i,lab,vis}); else r.push({k:'seg',i,lab,opts:[...c.querySelectorAll('.seg button')].map(b=>b.innerText),vis}); }); return r}"""
SETR="""([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('input'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}"""
SETS="""([i,v])=>{const e=document.querySelectorAll('.simhost .ctl')[i].querySelector('select'); e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}"""
SEG="""([i,j])=>{document.querySelectorAll('.simhost .ctl')[i].querySelectorAll('.seg button')[j].click()}"""
CHK="""i=>{document.querySelectorAll('.simhost .ctl')[i].querySelector('input').click()}"""
BTN="""t=>{[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes(t)).click()}"""
TS=[200,900,2200,5000,16000]
def scan(pg, lab, pb):
    prev=0
    for t in TS:
        run(pg,t-prev,100); prev=t; s=pg.evaluate(STATE)
        for x in [y for y in analyse(s) if not re.search(r'« (Br|O|H|B|Os|Hg|[1-3RS]) » / « (Br|O|H|B|Os|Hg|[1-3RS]) »',y)]:
            k=re.sub(r' à x=.*','',re.sub(r'\(\d+×\d+\)','',re.sub(r'x -?\d+--?\d+ y -?\d+--?\d+','',x)))
            pb.setdefault(k,[]).append((lab,t,x))
    return s
if __name__=='__main__':
  with sync_playwright() as p:
    br=p.chromium.launch()
    for sid in ids:
        errs=[]; pb={}; t0=time.time(); cx,pg=open_page(br,sid,w,errs=errs); L=pg.evaluate(LIST)
        print(f"== {sid} {w}px :", [(c['k'],c['lab'].split('\n')[0]) for c in L], pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)"),flush=True)
        for c in L:
            vals = [c['min'],c['max']] if c['k']=='range' else c['opts'] if c['k']=='select' else list(range(len(c['opts']))) if c['k']=='seg' else [0]
            # arrêt de la démo
            pg.evaluate(BTN,'Relancer'); run(pg,700,100)
            def act(v):
                if c['k']=='range': pg.evaluate(SETR,[c['i'],v])
                elif c['k']=='select': pg.evaluate(SETS,[c['i'],v])
                elif c['k']=='seg': pg.evaluate(SEG,[c['i'],v])
                else: pg.evaluate(CHK,c['i'])
            if c['vis']:
                act(vals[-1] if c['k']!='seg' else vals[0]); v0=pg.evaluate(VAL); chg=False
                for _ in range(8):
                    run(pg,4500,150); chg = chg or pg.evaluate(VAL)!=v0
                print('   ', 'DÉMO NON ARRÊTÉE' if chg else 'démo arrêtée', '←', c['lab'].split('\n')[0], v0 if chg else '',flush=True)
            for v in vals:
                act(v); s=scan(pg,f"{c['lab'].split(chr(10))[0]}={v}",pb)
                print('      ',c['lab'].split('\n')[0],'=',v,'→',' | '.join(s['ro'])[:260].replace('\n',' '),flush=True)
            if c['k']=='check': act(0)
        for b in pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].map(b=>b.innerText)"):
            pg.evaluate(BTN,b); scan(pg,'bouton '+b,pb)
        s=pg.evaluate(STATE)
        print('   erreurs',errs[:5],'NaN',s['nan'][:3],'bad',s['bad'][:3],f'({time.time()-t0:.0f}s)')
        for k,v in sorted(pb.items(), key=lambda kv:-len(kv[1]))[:30]: print('    ',len(v),'× |',v[0][0],'t=',v[0][1],'|',v[0][2][:200],flush=True)
        cx.close()
    br.close()
