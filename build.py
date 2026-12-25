"""Build Furlong into one HTML page.

  python3 build.py         -> dist/  (the Claude artifact version)
  python3 build.py --web   -> site/  (the GitHub Pages version: adds the app manifest,
                                      icons and an offline cache so it can be added to
                                      a phone's home screen and played offline)
"""
import hashlib, json, os, shutil, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
WEB = '--web' in sys.argv
OUT = os.path.join(ROOT, 'site' if WEB else 'dist')

# Script order matters: it is one concatenated script, so a later function with the
# same name replaces an earlier one. Add new modules at the end of their group.
ORDER = ['config', 'engine',
         'career', 'career2', 'career3', 'career4', 'career5', 'career6', 'career7', 'career8',
         'career9', 'career10', 'career11', 'career12', 'career13', 'career14', 'career15', 'career16', 'career17',
         'view3d', 'view3d2', 'view3d3', 'view3d4', 'view3d5', 'view3d6', 'view3d7', 'view3d8', 'view3d9',
         'ui', 'ui2', 'ui3', 'ui4', 'ui5', 'ui6', 'ui7', 'ui8', 'ui9', 'ui10', 'ui11', 'ui12',
         'ui13', 'ui14', 'ui15', 'ui16', 'ui17',
         'race', 'sound', 'events']


def read(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return f.read()


def main():
    shell = read('shell.html')
    css = read('extra.css')
    js = '\n'.join(read(f + '.js') for f in ORDER)
    tail = ''
    if WEB:
        head = ('<meta name="description" content="Furlong: a horse racing trainer career game. Buy horses, '
                'train them, travel them interstate and overseas, and watch or ride every race.">\n'
                '<meta name="theme-color" content="#0b241d">\n'
                '<meta name="apple-mobile-web-app-capable" content="yes">\n'
                '<meta name="mobile-web-app-capable" content="yes">\n'
                '<meta name="apple-mobile-web-app-status-bar-style" content="black">\n'
                '<meta name="apple-mobile-web-app-title" content="Furlong">\n'
                '<link rel="manifest" href="manifest.webmanifest">\n'
                '<link rel="icon" href="icons/icon-192.png" type="image/png">\n'
                '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n')
        shell = shell.replace('<title>Furlong</title>', '<title>Furlong</title>\n' + head, 1)
        # the offline cache, and a request that the browser keeps this site's saves even when space runs low
        tail = ("<script>if('serviceWorker' in navigator)addEventListener('load',()=>"
                "navigator.serviceWorker.register('sw.js').catch(()=>{}));"
                "try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{});}catch(e){}</script>\n")
    out = (shell + '\n<style>\n' + css + '</style>\n<script>\n(()=>{\n"use strict";\n' + js +
           '\n})();\n</script>\n' + tail + '</body>\n</html>\n')

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(out)
    three = os.path.join(ROOT, 'vendor', 'three.min.js')
    shutil.copy(three, os.path.join(OUT, 'three.min.js'))

    if WEB:
        web = os.path.join(ROOT, 'web')
        shutil.copytree(os.path.join(web, 'icons'), os.path.join(OUT, 'icons'), dirs_exist_ok=True)
        shutil.copy(os.path.join(web, 'manifest.webmanifest'), os.path.join(OUT, 'manifest.webmanifest'))
        # the cache name changes with every build, so players get each update the next time they open it
        h = hashlib.sha256(out.encode('utf-8'))
        with open(three, 'rb') as f:
            h.update(f.read())
        with open(os.path.join(web, 'sw.js'), encoding='utf-8') as f:
            sw = f.read().replace('__VERSION__', h.hexdigest()[:12])
        with open(os.path.join(OUT, 'sw.js'), 'w', encoding='utf-8') as f:
            f.write(sw)
    print(f'{os.path.relpath(OUT, ROOT)}/index.html: {len(out):,} bytes')


if __name__ == '__main__':
    main()
