"""ligne.py [ids] [largeurs] : ancien outil comparé à la version EN LIGNE (origin/main), onglet par onglet, bouton par bouton : styles calculés de chaque élément (couleur, fond, casse, espacement, police, marges, bordure, taille) et textes."""
import subprocess, sys, json, re
from lib import *
R='/home/claude/sim-v7-OB'
PROP=['color','backgroundColor','textTransform','letterSpacing','fontSize','fontWeight','fontFamily','paddingTop','paddingLeft','paddingRight','marginTop','marginBottom','marginLeft','borderTopWidth','borderTopColor','borderTopLeftRadius','display','textAlign','opacity','fill','stroke','boxShadow','accentColor','gap','alignSelf','justifyContent','whiteSpace']
ATT=int(sys.argv[4]) if len(sys.argv)>4 else 60
LIT="""(PR)=>{const S=[...document.querySelectorAll('main .sfa-sim')].pop();const o=[];S.querySelectorAll('*').forEach(e=>{if(e.closest('.sh-tools,.sh-head,.sfa-simhead,.sp-bar'))return;const c=getComputedStyle(e),b=e.getBoundingClientRect();if(!b.width&&!b.height)return;const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data.trim()).join(' ').trim();o.push({k:e.tagName.toLowerCase()+(e.getAttribute('class')?'.'+e.getAttribute('class').split(/\\s+/).join('.'):''),t:t.slice(0,90),s:PR.map(p=>c[p]),w:Math.round(b.width),h:Math.round(b.height)})});return o}"""
BT="""()=>{const S=[...document.querySelectorAll('main .sfa-sim')].pop();return [...S.querySelectorAll('button')].filter(b=>!b.closest('.sh-tools,.sh-head,.sfa-simhead,.sp-bar')).map(b=>b.innerText.trim().replace(/\\s+/g,' '))}"""
TAB="""i=>{const S=[...document.querySelectorAll('main .sfa-sim')].pop();const b=[...S.querySelectorAll('button')].filter(b=>!b.closest('.sh-tools,.sh-head,.sfa-simhead,.sp-bar'))[i];return !!(b&&b.closest('.tabs'))}"""
CK="""i=>{const S=[...document.querySelectorAll('main .sfa-sim')].pop();const b=[...S.querySelectorAll('button')].filter(b=>!b.closest('.sh-tools,.sh-head,.sfa-simhead,.sp-bar'))[i];if(b)b.click();window.scrollTo(0,0)}"""
def ouvre(br,sid,w,old):
    cx=br.new_context(viewport={'width':w,'height':1000}); pg=cx.new_page(); pg.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
    if old:
        h=subprocess.run(['git','show',f'origin/main:chimie/{sid}/index.html'],cwd=R,capture_output=True,text=True).stdout; pg.route(f'**/chimie/{sid}/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body=h))
    pg.goto(BASE+sid+'/'); pg.wait_for_timeout(900); pg.add_style_tag(content='*{transition:none!important;animation:none!important}'); return cx,pg
if __name__=='__main__':
    ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else IDS
    with sync_playwright() as p:
        br=p.chromium.launch()
        for w in [int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '1280').split(',')]:
            for sid in ids:
                (c1,a),(c2,b)=ouvre(br,sid,w,True),ouvre(br,sid,w,False); D={}; n=0; TX={}; B=a.evaluate(BT); nb=len(B)
                chemins=[[]]+[[i] for i in range(nb)]
                # onglets : chaque onglet puis chacun de ses boutons
                for t in range(nb):
                    a.evaluate(CK,t); B2=a.evaluate(BT)
                    if re.search(r'tour|Lecture|Recommencer',B[t]): chemins=[c for c in chemins if c!=[t]]; continue
                    if a.evaluate(TAB,t) and 'x1' not in sys.argv: chemins+=[[t,j] for j in range(len(B2)) if j!=t]
                    a.evaluate(CK,0)
                c1.close(); c1,a=ouvre(br,sid,w,True)
                for ch in chemins:
                    for pg in (a,b):
                        pg.evaluate(CK,0)
                        for i in ch: pg.evaluate(CK,i)
                        pg.wait_for_timeout(ATT)
                    x,y=a.evaluate(LIT,PROP),b.evaluate(LIT,PROP); n+=1
                    if len(x)!=len(y) and '-v' in sys.argv: print([e['k']+':'+e['t'][:30] for e in x][:140],'\n',[e['k']+':'+e['t'][:30] for e in y][:140])
                    if len(x)!=len(y): D.setdefault(('nombre d’éléments',f'{len(x)} → {len(y)}'),[0,ch])[0]+=1; continue
                    for e,f in zip(x,y):
                        if e['t']!=f['t']: TX.setdefault((e['t'],f['t']),ch)
                        for q,u,v in zip(PROP,e['s'],f['s']):
                            if u!=v: D.setdefault((e['k'],q,u[:60],v[:60]),[0,ch])[0]+=1
                        if (abs(e['w']-f['w'])>1 or abs(e['h']-f['h'])>1) and e['t']==f['t'] and e['k'].split('.')[0] in ('button','span','b','input','svg','label'): D.setdefault((e['k'],'taille',f"{e['w']}×{e['h']}",f"{f['w']}×{f['h']}"),[0,ch])[0]+=1
                print('==',w,sid,n,'états,',len(D),'écarts de style,',len(TX),'textes changés',flush=True)
                for k,v in sorted(D.items(),key=lambda z:-z[1][0])[:30]: print('   ',v[0],'×',' | '.join(k),'| ex. clics',v[1])
                for k,v in TX.items(): print('    texte :',k[0],'→',k[1])
                c1.close(); c2.close()
        br.close()
