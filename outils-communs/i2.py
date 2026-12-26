import asyncio, subprocess, time, sys
sys.path.insert(0,'/home/claude/vague6/J/outils')
from lib import CSS
from playwright.async_api import async_playwright
async def m():
    srv=subprocess.Popen(['python3','-m','http.server','8765'],cwd='/home/claude/sim-v6-I',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.6)
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for n,f in (('i-cal-err','CA(OH)2'),('i-cal-5','KAl(SO4)2.12H2O')):
            c=await b.new_context(viewport={'width':420,'height':1000},device_scale_factor=2); q=await c.new_page()
            await q.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS))
            await q.goto('http://localhost:8765/secondaire/chimie/4e/c4-c03-calculateur/'); await q.wait_for_timeout(1000)
            i=q.locator('main input[type=text], .simhost input[type=text], input[type=text]').last; await i.fill(f); await i.press('Enter'); await q.wait_for_timeout(2500)
            await q.locator('canvas').first.screenshot(path=f'/tmp/chef/{n}.png'); print(n,await i.input_value())
        await b.close()
    srv.terminate()
asyncio.run(m())
