# Working on Furlong

Mitchell's horse racing trainer game. He plays it on his phone and asks for changes in Claude chats. This repo is the source of truth.

## Where it runs
- **Website:** https://cashmoremitchell-mock.github.io/Furlong/ (deployed by GitHub Actions on every push to `main`).
- **Claude artifact:** "Furlong", slug `2dcba1e2-d756-4726-9c72-273822cba29f`. His own career saves live in that artifact's database, so keep it in step. After a change, publish `dist/index.html` as `index.html` only (the artifact also holds `three.min.js`; leave it). Get `base_version` from get_artifact first. Tell him you "updated the artifact", never "published".

## Build, check, test
```
python3 build.py && python3 build.py --web && python3 tools/checks.py
node test/career.js && node test/cups.js && node test/cards.js
```
- It is ONE concatenated script (order in `build.py`). Function declarations are hoisted, and a later function or action key with the same name silently replaces the first. `tools/checks.py` catches duplicates; run it every time.
- New features go in new modules at the end of their group (`career17.js`, `ui17.js`...), added to `ORDER` in `build.py` and to the file lists at the top of the tests.
- Career code (`career*.js`) must not call UI functions such as `myHorses` or `hById`; use `G.horses.filter(h=>h.trainer==='me')`.
- After replacing a block of code, check nothing next to it was deleted. Run the screen sweep on a save: `python3 tools/debug_build.py save.json && python3 tools/sweep.py` (needs Playwright; set CHROME to a Chrome binary).
- Look at changed screens on a 390px-wide phone viewport before shipping.

## Rules he has set
- Brand-neutral: no sponsor names or logos (betting, sales or car companies and the like) and no club crests or logos. Use "FURLONG" or track names instead.
- Don't reproduce distinctive trophy designs exactly.
- All slot holders, owners, breeders and other people are fictional. No photos of real people.
- The game has its own name and colours (racing green, cream, silks orange), separate from Mock Sports.

## Never
- Never ship the debug copy (`window.__d`, `__us`, `__ev`). It lives only in the git-ignored `tools/dbg/`.
- Never commit a save file: this repo is public and saves hold his game data.
- Never push straight over his work without building and testing first.
