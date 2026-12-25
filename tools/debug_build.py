"""Make a test-only copy of the game in tools/dbg/ with hooks for browser tests.

  python3 build.py && python3 tools/debug_build.py [path/to/save.json]

The copy exposes window.__d (game state and functions), window.__us (draw 3D frames)
and window.__ev (run code inside the game). NEVER publish it: tools/dbg/ is git-ignored,
and tools/checks.py fails any shipped build that contains these hooks.
A save file passed in is copied to tools/dbg/save.json for tools/sweep.py. Saves hold a
player's data, so keep them out of the repo.
"""
import os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'dbg')

with open(os.path.join(ROOT, 'dist', 'index.html'), encoding='utf-8') as f:
    s = f.read()
i = s.rindex('})()')
inj = """;window.__us=(fs)=>{for(let k=0;k<12;k++){updateScene(fs,.05);}octx.drawImage(R3.renderer.domElement,0,0,W3,H3);drawOverlay(octx,fs);};window.__ev=c=>eval(c);window.__d={get G(){return G},get UI(){return UI},get RV(){return RV},get R3(){return R3},render,newGame,endWeek,openRace,load:loadGame,packGame,premTables,jTable,lookSheet,closeSheet,prepRace,stewards,instantRace,stewHtml,assistHtml,hById,
finishNow(){if(rafId){cancelAnimationFrame(rafId);rafId=0;}const R=RV.R;while(!R.done){stepRace(R,STEP);const H=R.horses;RV.frames.push({rt:R.rt,d:Float32Array.from(H,h=>h.d),L:Float32Array.from(H,h=>h.L)});}finishLive(false);if(rafId){cancelAnimationFrame(rafId);rafId=0;}},
stop(){if(rafId){cancelAnimationFrame(rafId);rafId=0;}},
shot(pt,frames,phase){if(rafId){cancelAnimationFrame(rafId);rafId=0;}frames=frames||1;if(phase)RV.phase=phase;
  for(let k=0;k<frames;k++){const t=pt-(frames-1-k)*.05;RV.pt=t;const ph=RV.phase;let fs;
    if(ph==='photo')fs={...frameAt(RV.tw||1e9),phase:'photo',frozen:true,ft:1,moving:false};else if(ph==='protest')fs={...frameAt(RV.tw??1e9),phase:'protest',pt:t,moving:false,still:true};else if(ph==='yard')fs={...liveFS(),phase:'yard',pt:t,moving:false};else fs={...frameAt(t),phase:'live',moving:true};
    if(k===0)RV.snap=true;if(R3.scr)R3.scr.t=9;updateScene(fs,.05);octx.drawImage(R3.renderer.domElement,0,0,W3,H3);drawOverlay(octx,fs);}
  if(rafId){cancelAnimationFrame(rafId);rafId=0;}return RV.phase;}};"""
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(s[:i] + inj + s[i:])
shutil.copy(os.path.join(ROOT, 'dist', 'three.min.js'), os.path.join(OUT, 'three.min.js'))
if len(sys.argv) > 1:
    shutil.copy(sys.argv[1], os.path.join(OUT, 'save.json'))
print('debug copy in', os.path.relpath(OUT, ROOT))
