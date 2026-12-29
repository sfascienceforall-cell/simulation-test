"""Outils du vérificateur : page instrumentée (textes du canevas, NaN, erreurs)."""
import base64, os
from playwright.sync_api import sync_playwright
PORT = 8787
BASE = f'http://localhost:{PORT}/universite/biologie/'
OUT = '/home/claude/vague7/BA/outils'
IDS = ['ub-c01-condensation','ub-c02-surface-volume','ub-c05-couplage-atp','ub-c07-maturation-arn','ub-c07-pcr-gel']
HOOK = r"""
(() => {
  const P = CanvasRenderingContext2D.prototype; const V = window.__V = {last:[], cur:[], nan:[], bad:[], frames:0};
  const clr = P.clearRect;
  P.clearRect = function(x,y,w,h){ if (this.canvas.isConnected && x===0 && y===0 && w>200){ if (V.cur.length){ V.last = V.cur; V.frames++; } V.cur = []; } return clr.apply(this, arguments); };
  const ft = P.fillText;
  P.fillText = function(t,x,y){ try { if (this.canvas.isConnected){
      const m = this.getTransform(), cw = this.canvas.clientWidth||1, k = this.canvas.width / (this.canvas.offsetWidth||cw);
      const mt = this.measureText(t), fs = parseFloat(/([\d.]+)px/.exec(this.font)[1]); let x0 = x; const al = this.textAlign;
      if (al==='center') x0 = x - mt.width/2; else if (al==='right'||al==='end') x0 = x - mt.width;
      const asc = mt.actualBoundingBoxAscent, des = mt.actualBoundingBoxDescent;
      const pts = [[x0,y-asc],[x0+mt.width,y-asc],[x0,y+des],[x0+mt.width,y+des]].map(p=>[(m.a*p[0]+m.c*p[1]+m.e)/k,(m.b*p[0]+m.d*p[1]+m.f)/k]);
      const xs = pts.map(p=>p[0]), ys = pts.map(p=>p[1]);
      const sc = Math.hypot(m.a,m.b)/k;
      V.cur.push({t:String(t), x0:Math.min(...xs), x1:Math.max(...xs), y0:Math.min(...ys), y1:Math.max(...ys), fs:fs*sc, ym:(m.b*x0+m.d*y+m.f)/k, a:this.globalAlpha, rot:Math.abs(m.b)>1e-6});
      if (/NaN|undefined|Infinity|\bnull\b|\[object/.test(t)) V.bad.push(String(t)); } } catch(e){} return ft.apply(this, arguments); };
  ['moveTo','lineTo','arc','fillRect','ellipse','quadraticCurveTo','bezierCurveTo','translate','createRadialGradient','createLinearGradient','arcTo'].forEach(n => { const f = P[n]; P[n] = function(){ for (let i=0;i<arguments.length;i++){ const v = arguments[i]; if (typeof v==='number' && !isFinite(v)){ if (V.nan.length<20) V.nan.push(n+'('+Array.prototype.slice.call(arguments).join(',')+')'); break; } } return f.apply(this, arguments); }; });
})();
"""
FD='/tmp/mulish/package/files/'
RNG={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'}
def css():
    o=''
    for sub,r in RNG.items():
        for w in (400,500,600,700,800):
            f=f'{FD}mulish-{sub}-{w}-normal.woff2'
            if os.path.exists(f): o+="@font-face{font-family:'Mulish';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%(w,base64.b64encode(open(f,'rb').read()).decode(),r)
    return o
CSS=css()
STEP = r"""
(() => { let vt = 1000, q = [], id = 0; const S = window.__S = {};
  performance.now = () => vt;
  window.requestAnimationFrame = f => { q.push([++id, f]); return id; };
  window.cancelAnimationFrame = i => { q = q.filter(e => e[0] !== i); };
  S.step = (ms) => { vt += ms; const r = q; q = []; r.forEach(e => e[1](vt)); };
  S.run = (total, dt) => { dt = dt || 50; for (let t = 0; t < total; t += dt) S.step(dt); };
})();
"""
STATE = r"""() => { const V = window.__V, cv = document.querySelector('.simhost canvas') || document.querySelector('canvas'); const h = cv.offsetHeight, w = cv.offsetWidth;
  const T = V.cur.length > 3 ? V.cur : V.last;
  const ro = [...document.querySelectorAll('.read .ro')].map(r => r.querySelector('small').innerText + ' = ' + r.querySelector('b').innerText);
  const nt = [...document.querySelectorAll('.note')].map(n => n.innerText).join(' || ');
  return {w, h, texts:T, ro, nt, bad:V.bad.slice(), nan:V.nan.slice(), frames:V.frames, scrollW:document.documentElement.scrollWidth, innerW:innerWidth}; }"""
def analyse(s, minfs=10.99):
    """textes trop petits, hors du canevas, qui se chevauchent"""
    pb = []
    T = [t for t in s['texts'] if t['t'].strip() and t['a'] > 0.25]
    for t in T:
        if t['fs'] < minfs and not (len(t['t']) <= 3): pb.append(f"petit {t['fs']:.1f}px « {t['t']} »")
        if t['x0'] < -0.5 or t['x1'] > s['w'] + 0.5 or t['y0'] < -0.5 or t['y1'] > s['h'] + 0.5: pb.append(f"hors cadre « {t['t']} » x {t['x0']:.0f}-{t['x1']:.0f} y {t['y0']:.0f}-{t['y1']:.0f}")
    for t in T:
        if t['x0'] < 12 or t['x1'] > s['w'] - 11: pb.append(f"touche le bord de la carte « {t['t']} » x {t['x0']:.0f}-{t['x1']:.0f} sur {s['w']}")
    for i in range(len(T)):
        for j in range(i + 1, len(T)):
            a, b = T[i], T[j]
            ox = min(a['x1'], b['x1']) - max(a['x0'], b['x0']); oy = min(a['y1'], b['y1']) - max(a['y0'], b['y0'])
            if ox > 1.5 and oy > 2: pb.append(f"chevauche « {a['t']} » / « {b['t']} » ({ox:.0f}×{oy:.0f}) à x={max(a['x0'],b['x0']):.0f}, y={max(a['y0'],b['y0']):.0f}")
    return pb
def shot(pg, path, scale_el='.simhost canvas'):
    pg.locator(scale_el).first.screenshot(path=path)
def open_page(br, sid, w, h=1000, studio=False, dsf=1, clock=False, step=True, errs=None, hook=True, mulish=True, wait=True):
    cx = br.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dsf)
    pg = cx.new_page()
    if errs is not None:
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        pg.on('console', lambda m: errs.append('console ' + m.type + ': ' + m.text[:200]) if m.type in ('error', 'warning', 'log') and 'willReadFrequently' not in m.text else None)
    if mulish:
        pg.route('https://fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=CSS))
    pg.route('https://fonts.gstatic.com/**', lambda r: r.abort())
    if os.environ.get('ANCIEN'): [pg.route(f'**/universite/biologie/sims-{n}.js',(lambda f:(lambda r:r.fulfill(status=200,content_type='text/javascript',body=open(f,encoding='utf-8').read())))(f"{os.environ['ANCIEN']}/sims-{n}.js")) for n in ('01','02','05','07')]   # témoin : anciennes sources
    if hook: pg.add_init_script(HOOK)
    if clock: pg.clock.install()
    elif step: pg.add_init_script(STEP)
    pg.goto(BASE + sid + '/' + ('?studio' if studio else ''), wait_until='load')
    if step and wait:
        pg.wait_for_selector('.simhost canvas'); pg.evaluate('document.fonts.ready.then(()=>1)'); pg.wait_for_timeout(500 if studio else 250)
        pg.evaluate('__S.run(300)'); pg.add_style_tag(content='.nv-bottom{display:none!important}')
    return cx, pg
def run(pg, ms, dt=50): pg.evaluate('([a,b])=>__S.run(a,b)', [ms, dt])
