import sys, asyncio, subprocess, socket, time
sys.path.insert(0,'/home/claude/vague6/J/outils')
from lib import CSS
from playwright.async_api import async_playwright
SET="""([lab,val])=>{const n=[...document.querySelectorAll('.simhost input[type=range], .simhost select, main select, main input[type=range]')];
 for(const e of n){const w=e.closest('label,.ctl,.field,div');const t=((w&&w.innerText)||'')+' '+((w&&w.parentElement&&w.parentElement.innerText)||'').slice(0,60);
  if((w&&w.innerText||'').toLowerCase().startsWith(lab.toLowerCase())||t.toLowerCase().startsWith(lab.toLowerCase())){
   if(e.tagName==='SELECT'){const o=[...e.options].find(o=>o.text.toLowerCase().includes(String(val).toLowerCase()));if(!o)return 'option? '+[...e.options].map(o=>o.text).join('|');e.value=o.value;e.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('input',{bubbles:true}));return 'ok '+o.text}
   e.value=val==='max'?e.max:val==='min'?e.min:val;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return 'ok '+e.value}}
 return 'introuvable: '+n.map(e=>((e.closest('label,.ctl,.field,div')||{}).innerText||'').slice(0,25).replace(/\\n/g,' ')).join(' ; ')}"""
async def main(repo, cases):
    s=socket.socket(); s.bind(('',0)); port=s.getsockname()[1]; s.close()
    srv=subprocess.Popen(['python3','-m','http.server',str(port)],cwd=repo,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.6)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch()
            for name,path,w,acts in cases:
                c=await b.new_context(viewport={'width':w,'height':1000},device_scale_factor=2 if w<900 else 1); q=await c.new_page(); errs=[]
                q.on('pageerror',lambda e:errs.append(str(e)[:120]))
                await q.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS))
                await q.goto(f'http://localhost:{port}/{path}',wait_until='load'); await q.wait_for_timeout(1200); out=[]
                for a in acts:
                    if a[0]=='w': await q.wait_for_timeout(a[1])
                    elif a[0]=='b':
                        try: await q.locator(f'button:has-text("{a[1]}")').first.click(timeout=4000); out.append('clic '+a[1])
                        except Exception as e: out.append('PAS DE BOUTON '+a[1])
                    else: out.append(await q.evaluate(SET,[a[1],a[2]]))
                cv=q.locator('.simhost canvas, canvas').first
                await cv.screenshot(path=f'/tmp/chef/{name}.png'); print(name,out,'erreurs',errs); await c.close()
            await b.close()
    finally: srv.terminate()
