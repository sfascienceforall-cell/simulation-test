"""Captures d'un lot de simulations (cours à moteur) pour les commentateurs.
Usage : python3 capture_lot.py <dossier du dépôt> <dossier du cours, ex. secondaire/chimie/3e> <dossier de sortie> <id> [<id> ...]
Pour chaque id : canevas à 538 px (format reel, DPR 2) à 1,5 s, 5 s et 12 s après l'ouverture, page entière à 1280 et 420 px,
erreurs JS pendant 15 s ; puis une planche <id>.png et une planche générale planche-lot.png."""
import sys, os, asyncio, subprocess, socket, time, base64
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageFont
REPO, COURS, OUT, IDS = sys.argv[1], sys.argv[2].strip('/'), sys.argv[3], sys.argv[4:]
os.makedirs(OUT, exist_ok=True)
s = socket.socket(); s.bind(('', 0)); PORT = s.getsockname()[1]; s.close()
srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
TS = [1.5, 5.0, 12.0]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
report = []
sys.path.insert(0,'/home/claude/vague6/J/outils')
from lib import CSS
async def police(pg):
    await pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS))
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch()
        for sid in IDS:
            url = f'http://localhost:{PORT}/{COURS}/{sid}/'
            errs = []
            c = await br.new_context(viewport={'width': 538, 'height': 900}, device_scale_factor=2)
            pg = await c.new_page(); await police(pg); pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
            await pg.goto(url, wait_until='load')
            await pg.evaluate("""(ts) => { window.__s = {}; const c = document.querySelector('.simhost canvas') || document.querySelector('canvas');
              ts.forEach(t => setTimeout(() => { try { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); let bg = getComputedStyle(c).backgroundColor; if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = '#ffffff'; x.fillStyle = bg; x.fillRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); window.__s[t] = o.toDataURL('image/png'); } catch(e) {} }, Math.max(0, t*1000 - performance.now()))); }""", TS)
            await pg.wait_for_timeout(int(max(TS) * 1000) + 3000)
            shots = await pg.evaluate("() => window.__s")
            for t in TS:
                b = next((v for k, v in shots.items() if abs(float(k) - t) < 1e-6), None)
                if b: open(os.path.join(OUT, f'{sid}-538-{t:04.1f}s.png'), 'wb').write(base64.b64decode(b.split(',', 1)[1]))
            await c.close()
            for vw, nm in ((1280, 'pc'), (420, 'mobile')):
                c = await br.new_context(viewport={'width': vw, 'height': 1000}, device_scale_factor=1)
                q = await c.new_page(); await police(q); q.on('pageerror', lambda e: errs.append(str(e)[:160]))
                await q.goto(url, wait_until='load'); await q.wait_for_timeout(4000)
                el = await q.query_selector('.simhost') or await q.query_selector('main')
                if el: await el.scroll_into_view_if_needed()
                await q.screenshot(path=os.path.join(OUT, f'{sid}-{nm}.png'))
                await c.close()
            report.append((sid, sorted(set(errs))))
        await br.close()
asyncio.run(main())
srv.terminate()
rows = []
for sid in IDS:
    ims = [Image.open(os.path.join(OUT, f'{sid}-538-{t:04.1f}s.png')).convert('RGB') for t in TS if os.path.exists(os.path.join(OUT, f'{sid}-538-{t:04.1f}s.png'))]
    mob = os.path.join(OUT, f'{sid}-mobile.png')
    if os.path.exists(mob): ims.append(Image.open(mob).convert('RGB'))
    h = 360; ims = [i.resize((int(i.width * h / i.height), h)) for i in ims]
    W = sum(i.width for i in ims) + 10 * len(ims) + 10
    row = Image.new('RGB', (W, h + 34), 'white'); d = ImageDraw.Draw(row); d.text((6, 6), sid + '  (538 px à 1,5 / 5 / 12 s, puis page à 420 px)', font=F, fill='black')
    x = 6
    for i in ims: row.paste(i, (x, 30)); x += i.width + 10
    row.save(os.path.join(OUT, f'{sid}.png')); rows.append(row)
if rows:
    W = max(r.width for r in rows); H = sum(r.height for r in rows)
    S = Image.new('RGB', (W, H), 'white'); y = 0
    for r in rows: S.paste(r, (0, y)); y += r.height
    S.save(os.path.join(OUT, 'planche-lot.png'))
for sid, e in report: print(sid, 'erreurs JS :', len(e), e[:2])
