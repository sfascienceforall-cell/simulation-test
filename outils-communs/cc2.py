import asyncio,sys,re
sys.path.insert(0,'/home/claude/vague6/J/outils'); from lib import CSS
from playwright.async_api import async_playwright
import subprocess,time
import json,sys as _s
PTS=json.loads(_s.argv[1]) if len(_s.argv)>1 else []
async def m():
    srv=subprocess.Popen(['python3','-m','http.server','8799'],cwd='/home/claude/sim-v7-CC',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.6)
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={'width':538,'height':1100},device_scale_factor=2); q=await c.new_page()
        await q.route('https://**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS) if 'googleapis' in r.request.url else r.abort())
        U='http://localhost:8799/universite/chimie/'
        for opt in ('ch4',):
            await q.goto(U+'uc-c05-energies-liaison/'); await q.wait_for_timeout(1200)
            sel=q.locator('select').first; os=await sel.evaluate("e=>[...e.options].map(o=>o.value+'|'+o.text)")
            if opt=='hcl': print(os)
            val=[o.split('|')[0] for o in os if (opt in o.lower() or (opt=='hcl' and 'Cl' in o))]
            await sel.select_option(val[0]); await q.wait_for_timeout(500)
            cv=q.locator('.simhost canvas').first; await cv.scroll_into_view_if_needed(); bx=await cv.bounding_box()
            async def clk(x,y,t): await q.mouse.click(bx['x']+x,bx['y']+y); await q.wait_for_timeout(t)
            lect=lambda:q.evaluate("()=>document.querySelector('.simhost').innerText.split('\\n').filter(l=>/kJ/.test(l)).slice(0,6).join(' ; ')")
            await clk(236,150,700)
            if opt=='hcl':
                await clk(113,242,1700); print('H-H',await lect()); await clk(347,241,1900); print('Cl-Cl',await lect())
            else:
                await cv.screenshot(path='/tmp/chef/ch4-0.png')
                pts=PTS
                for x,y in pts:
                    await clk(x,y,1700); L=await q.evaluate("()=>[...document.querySelectorAll('.simhost .ro b,.simhost .readout b,.simhost .val')].map(e=>e.innerText).join(' ; ')"); print((x,y),L[:120], (await lect())[:60])
            await cv.screenshot(path=f'/tmp/chef/el-{opt}.png')
        await b.close()
    srv.terminate()
asyncio.run(m())
