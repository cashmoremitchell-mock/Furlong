"""Open every tab, every More page and the main sheets on a save, and report any error.
Catches the classic slip of a function going missing when code is moved around.

  pip install playwright
  python3 build.py && python3 tools/debug_build.py path/to/save.json && python3 tools/sweep.py

Set CHROME to a Chrome or Chromium binary if Playwright's own browser isn't installed.
"""
import asyncio, os, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DBG = ROOT / 'tools' / 'dbg'


async def main():
    save = (DBG / 'save.json').read_text(encoding='utf-8')
    async with async_playwright() as p:
        kw = {'args': ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']}
        if os.environ.get('CHROME'):
            kw['executable_path'] = os.environ['CHROME']
        b = await p.chromium.launch(**kw)
        pg = await b.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
        errs = []
        pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
        await pg.route('**/*fonts*', lambda r: r.abort())
        await pg.goto((DBG / 'index.html').as_uri())
        await pg.wait_for_timeout(500)
        await pg.evaluate("(s)=>{const d=window.__d;d.load(JSON.parse(s));d.UI.opts.intro=false;window.__ev('G.tut=99');}", save)
        await pg.wait_for_timeout(1200)
        print(await pg.evaluate("""()=>{const d=window.__d,out=[];d.closeSheet&&d.closeSheet();
          for(const t of ['home','stable','races','sales']){try{d.UI.tab=t;d.UI.view=null;d.render();out.push(t+':ok')}catch(e){out.push(t+':ERR '+e.message)}}
          for(const m of window.__ev("MENU.flatMap(g=>g[1].map(x=>x[0]))")){try{d.UI.tab='more';d.UI.more=m;d.render();out.push(m+':ok')}catch(e){out.push(m+':ERR '+e.message)}}
          return out.join(' ')}"""))
        print(await pg.evaluate("""()=>{const out=[];const ev=c=>{try{window.__ev(c);out.push('ok')}catch(e){out.push('ERR '+e.message)}};
          ev("UI.tab='stable';UI.view='horse';UI.hid=myHorses()[0].id;render()");
          ev("const r=G.card.find(x=>G.noms.some(n=>n.rid===x.id));if(r){UI.rid=r.id;UI.tab='races';UI.view='form';render()}");
          ev("closeSheet();silkSheet()");ev("closeSheet();baseMoveSheet()");ev("closeSheet();whatsNewSheet()");ev("closeSheet();weekly16()");
          return 'sheets: '+out.join(' ')}"""))
        print('page errors:', errs[:6] or 'none')
        await b.close()

asyncio.run(main())
