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
- Group and Listed races use their registered names from Racing Australia's list (data in `src/career19.js`), never the sponsored names. A registered name that is a company's (Mercedes-Benz, Safilo) gets a neutral name.
- Mitchell's calls on that list (December 2026): the King Charles III Stakes, the Coolmore Stud Stakes, the Sir Rupert Clarke Stakes, the Might and Power Stakes, the Coolmore Classic, the Vinery Stud Stakes, the Ranvet Stakes and the Champions Stakes, Champions Sprint and Champions Mile keep those names; the restricted sale races keep their Magic Millions and Inglis names (names only, no logos); the races Moonee Valley ran in 2024/25, the Cox Plate among them, stay at Moonee Valley.
- Sales (Mitchell's call, December 2026): the ready-to-run sale is the Inglis Ready2Race Sale (name only, no logos) and the New Zealand yearling sale is the Karaka Yearling Sale; the other Australian yearling sales keep their place names. January 2027: the Goffs Orby Sale and the Goffs London Sale keep the Goffs name (names only, no logos).
- Campaigns (Mitchell's call, December 2026): lead-ups stay where the horse is, then move once to the big race's state and stay there; never SA, WA or Tasmania unless the big race (or the horse) is there; other east-coast states only as a last resort.
- Don't reproduce distinctive trophy designs exactly.
- Jockeys and rival trainers use real names (lists in `src/career17.js`, from the 2025/26 premierships), and Godolphin, Coolmore and Yulong are real breeding operations in their own colours: Mitchell's call, December 2026. Real owners, also his call (December 2026), in their own colours with no logos (data in `src/career21.js`): MyRacehorse, Bob Peters, the Ingham family, Tony Ottobre (every one of his horses has "Jenni" in its name), Ozzie Kheir, the Messara family, Australian Bloodstock, Gerry Harvey, Star Thoroughbred Syndications, R and C Leigh Racing, Te Akau Racing (only after a win in New Zealand), Danny Shum (only after a win in Hong Kong) and His Majesty The King (only after a Royal Ascot win). Those three are the only breeding operations (the fictional ones were removed, December 2026). Slot holders, other owners, staff and everyone else stay fictional. No photos of real people.
- The game has its own name and colours (racing green, cream, silks orange), separate from Mock Sports.

## Never
- Never ship the debug copy (`window.__d`, `__us`, `__ev`). It lives only in the git-ignored `tools/dbg/`.
- Never commit a save file: this repo is public and saves hold his game data.
- Never push straight over his work without building and testing first.
