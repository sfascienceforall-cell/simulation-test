import asyncio,subprocess,socket,time,sys
sys.path.insert(0,'/home/claude/vague6/J/outils')
from lib import CSS
from playwright.async_api import async_playwright
async def m():
    s=socket.socket(); s.bind(('',0)); port=s.getsockname()[1]; s.close()
    srv=subprocess.Popen(['python3','-m','http.server',str(port)],cwd='/home/claude/sim-v7-PA',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.6)
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={'width':1280,'height':1100},device_scale_factor=2); q=await c.new_page()
        await q.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS))
        await q.goto(f'http://localhost:{port}/universite/physique/venturi-aspiration/'); await q.wait_for_timeout(11000)
        d=await q.evaluate("()=>document.querySelector('.simhost canvas, canvas').toDataURL('image/png')"); import base64
        open('/tmp/chef/veC.png','wb').write(base64.b64decode(d.split(',')[1])); await b.close()
    srv.terminate()
asyncio.run(m())
from PIL import Image
i=Image.open('/tmp/chef/veC.png').convert('RGBA'); print(i.size)
bg=Image.new('RGBA',i.size,(236,240,247,255)); bg.alpha_composite(i); i=bg.convert('RGB')
w=int(i.width*397/i.height); i=i.resize((w,397),Image.LANCZOS)
o=Image.new('RGB',(640,397),(236,240,247)); o.paste(i,((640-w)//2,0)) if w<=640 else o.paste(i.crop(((w-640)//2,0,(w+640)//2,397)),(0,0))
o.save('/home/claude/sim-v7-PA/universite/physique/thumbs/venturi-aspiration.jpg',quality=88); o.save('/tmp/chef/veThumb.png')
