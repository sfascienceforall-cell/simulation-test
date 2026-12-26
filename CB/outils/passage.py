"""Points « au passage » + souris sur canevas réduit (360 px)."""
import re
from lib import *
exec([l for l in open('operations.py') if l.startswith('SET=')][0])
ro=lambda pg:pg.evaluate(STATE)['ro']
with sync_playwright() as p:
    br=p.chromium.launch()
    # 3. Clapeyron : liste = graphe = lecture sous 101,3 kPa
    cx,pg=open_page(br,'uc-c04-clausius-clapeyron',390); O=pg.evaluate("[...document.querySelectorAll('.simhost select option')].map(o=>[o.value,o.innerText])")
    for v,t in O:
        pg.evaluate(SET,[[0,v],[2,60],[3,101.3]]); run(pg,300); s=pg.evaluate(STATE); L=re.search(r'bout à ([\d,]+)',t)[1]; R=re.match(r'[\d,]+',s['ro'][1].split(' = ')[1])[0]; G=[x['t'] for x in s['texts'] if re.search(r'[\d,]+ °C$',x['t']) and x['y0']>330]; print('liste',v,L,'lecture',R,'graphe',G,'OK' if L==R and any(L+' °C' in g for g in G) else 'ÉCART')
    # souris à 360 px : tirer la ligne rouge et la température au bon endroit
    cx.close(); cx,pg=open_page(br,'uc-c04-clausius-clapeyron',360); pg.evaluate(SET,[[0,'h2o'],[1,0],[2,60],[3,101.3]]); run(pg,400); s=pg.evaluate(STATE); T={x['t']:x for x in s['texts'] if x['y0']>330}; pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box(); xc=lambda k:(T[k]['x0']+T[k]['x1'])/2; y100=(T['100']['y0']+T['100']['y1'])/2 if T['100']['y0']<540 else None
    y=[x for x in s['texts'] if x['t']=='200' and x['y0']>330][0]; y2=(y['y0']+y['y1'])/2
    pg.mouse.move(b['x']+xc('80'),b['y']+y2-20); pg.mouse.down(); pg.mouse.move(b['x']+xc('80')+1,b['y']+y2-20); pg.mouse.move(b['x']+xc('80'),b['y']+y2-20); pg.mouse.up(); run(pg,200); print('souris à 360 px, tirée sur 80 °C :',ro(pg)[0], pg.evaluate("[...document.querySelectorAll('.simhost input[type=range]')].map(e=>e.value)")); cx.close()
    cx,pg=open_page(br,'uc-c04-types-solides',360); run(pg,600); s=pg.evaluate(STATE); q=[x for x in s['texts'] if x['t']=='frapper'][0]; pg.locator('.simhost canvas').first.scroll_into_view_if_needed(); b=pg.locator('.simhost canvas').first.bounding_box(); pg.mouse.click(b['x']+q['x0']+5,b['y']+q['y0']+10); run(pg,300); print('clic sur la case « frapper » à 360 px :',[x['t'] for x in pg.evaluate(STATE)['texts'] if x['y0']>48 and x['y0']<80]); cx.close()
    # 4. alvéoles
    cx,pg=open_page(br,'uc-c04-tension-superficielle',390); pg.evaluate(SET,[[0,1],[3,25],[4,60],[5,300]]); run(pg,400); s=pg.evaluate(STATE); print('γ=25, 60 et 300 µm :',[x['t'] for x in s['texts'] if x['y0']<82],s['ro']); cx.close()
    # 5. case Tendance
    cx,pg=open_page(br,'uc-c04-forces-ebullition',390); pg.evaluate("document.querySelector('.simhost input[type=checkbox]').click()"); a=pg.evaluate("document.querySelector('.simhost input[type=checkbox]').checked"); run(pg,300); pg.evaluate("[...document.querySelectorAll('.simhost .btns button')].find(b=>b.innerText.includes('Relancer')).click()"); print('Tendance :',a,'→ relance →',pg.evaluate("document.querySelector('.simhost input[type=checkbox]').checked")); cx.close(); br.close()
