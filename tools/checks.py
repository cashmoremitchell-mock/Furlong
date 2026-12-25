"""Quick checks to run after every build: the script parses, and no action or function
name appears twice (in one concatenated script a duplicate silently replaces the first).

  python3 build.py && python3 tools/checks.py
"""
import os, re, subprocess, sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pages = [p for p in (os.path.join(ROOT, 'dist', 'index.html'), os.path.join(ROOT, 'site', 'index.html')) if os.path.exists(p)]
if not pages:
    sys.exit('build first: python3 build.py (and/or --web)')
ok = True

# 1. each built page's game script parses, with no duplicate top-level names
js = r"""
const s=require('fs').readFileSync(process.argv[1],'utf8').match(/<script>\n(\(\(\)=>\{\n"use strict";[\s\S]*?\n\}\)\(\);)\n<\/script>/)[1];
new Function(s);
const names={};for(const line of s.split('\n')){const m=/^(?:async )?function ([A-Za-z_$][\w$]*)|^(?:const|let) ([A-Za-z_$][\w$]*)\s*=/.exec(line);if(m){const n=m[1]||m[2];names[n]=(names[n]||0)+1;}}
const d=Object.entries(names).filter(([k,v])=>v>1).map(([k])=>k);
if(d.length){console.log('duplicate top-level names: '+d.join(' '));process.exit(2);}
"""
for page in pages:
    rel = os.path.relpath(page, ROOT)
    r = subprocess.run(['node', '-e', js, page], capture_output=True, text=True)
    if r.returncode:
        ok = False
        print(rel + ':', r.stdout.strip() or r.stderr.strip()[-800:])
    else:
        print(rel + ': script parses, no duplicate top-level names')
    with open(page, encoding='utf-8') as f:
        if 'window.__ev' in f.read():
            ok = False
            print(rel + ': debug hooks found: never ship this build')

# 2. no action key is defined twice in events.js
with open(os.path.join(ROOT, 'src', 'events.js'), encoding='utf-8') as f:
    ev = f.read()
keys = re.findall(r'^\s{2}([A-Za-z0-9_]+):\s*(?:\(|d=>|async|\w+=>)', ev, re.M)
dup = [k for k, v in Counter(keys).items() if v > 1]
if dup:
    ok = False
    print('duplicate action keys:', ' '.join(dup))
else:
    print('no duplicate action keys')

sys.exit(0 if ok else 1)
