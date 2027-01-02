# Furlong

A horse racing trainer career game. Set up a stable in any Australian state, buy horses at the sales, train them, travel them interstate and overseas, and watch every race in 3D or ride it yourself.

**Play:** https://cashmoremitchell-mock.github.io/Furlong/

On a phone, open it in Safari or Chrome and choose **Add to Home Screen**. It then opens full screen like an app and works offline. Your stable saves on the device you play on. To move it to another device, use **Settings → Copy backup code**, then **Load from backup code** on the other one.

## How it's built

Plain HTML, CSS and JavaScript with no framework. The `src/` files are joined into one page by `build.py`. The 3D race view uses [three.js](https://threejs.org) (MIT licence, in `vendor/`).

```
python3 build.py          # dist/  the version that runs inside Claude
python3 build.py --web    # site/  this website, with home-screen install and offline play
python3 tools/checks.py   # the script parses, with no duplicate names
node test/career.js       # play a stable through a season (also test/cups.js, test/cards.js)
```

Every push to `main` builds, checks and tests the game, then publishes `site/` to GitHub Pages (see `.github/workflows/pages.yml`).

| Folder | What's in it |
|---|---|
| `src/config.js` | Tracks, race programme, prize money, classes and costs |
| `src/career19.js` | The Group and Listed programme from Racing Australia's 2026/27 list: registered race names, dates, conditions and weights, with Moonee Valley's races at the Valley |
| `src/career20.js` | Real track sizes and layouts for 28 more tracks, and Canberra, Albury, Wagga Wagga, Grafton and Oakbank as full tracks |
| `src/ui29.js` | Buying from other trainers for owners who have enquired: who's buying on offers, a shortlist per enquiry |
| `src/ui30.js` | Stable change alert after the week and a red Home banner when owners take a horse away |
| `src/ui31.js` | The European tour planner and tour trip cards on Travel |
| `src/ui32.js` | Results kept in the save for the week, rebuilt after a reload, and a safe results page |
| `src/ui33.js` | Country flags beside overseas wins in the honours (trophy list, every win, trophy page, season highlights) |
| `src/ui34.js` | The share card: grade, placing ribbon, margin, time and prize tiles, and the special trophy rendered in 3D when the race has one |
| `src/ui28.js` | Sales on Home: a card while a sale is on, the next four weeks' sales, a dot on the Sales tab |
| `src/ui27.js` | Help and What's new for the Karaka and Ready2Race sales |
| `src/ui26.js` | Stable boxes card on the Facilities page, full-stable messages |
| `src/ui25.js` | What's new notes for the world programme and owners' offers |
| `src/ui24.js` | The Travel page: string at a glance, trips under way, horses by location, overseas races by country with flags, stables |
| `src/ui23.js` | The review after skipping ahead: weeks, results, money in and out by kind |
| `src/career38.js` | Removes horses bought more than once by the buying glitch and refunds the extra payments |
| `src/career39.js` | Realistic rival records: stars race in campaigns with spells and a season cap, field horses get age-fitting starts, and over-long records in old saves are scaled back |
| `src/career40.js` | Stars abroad race in proper campaigns (six runs a year, two trips, trips that suit); bought stars leave the stars list; local names for horses trained abroad |
| `src/career41.js` | Real circumference and straight for the last 26 Australian tracks (Mudgee, Dubbo, Tamworth, Goulburn, Bathurst, Taree, Muswellbrook, Echuca, Stawell, Rockhampton, Townsville, Mackay, Cairns, Gatton, Gawler, Port Lincoln, Mount Gambier, Strathalbyn, Naracoorte, Penola, Devonport; estimates for Bordertown, Longford, King Island, Geraldton, Albany) |
| `src/career42.js` | Open courses: Epsom laid out line by line as the horseshoe it is (start on its own at the 1m4f, the kink at the 1m2f, Tattenham Corner, the hook of the pull-up), closed by an unseen link the 3D view doesn't draw (TGAP) |
| `src/career43.js` | The Goffs Orby Sale (Irish-bred yearlings in euros, flown to Australia) and the Goffs London Sale (horses in training in pounds on the eve of Royal Ascot; a lot's Royal Ascot entry passes to you and it runs that week before flying home) |
| Tours (career34/35, ui31) | A trip can add races on any continent: two to eight weeks apart in the same part of the world, three to twelve to fly on to another (a long-haul flight); five races at most |
| `src/career37.js` | A tonne more horse names: bigger lists, compounds, place names, no repeats for race-field horses, bigger lists abroad |
| `src/career36.js` | Legacy honours abroad and the world top 100 list |
| `src/career35.js` | The rest of the world's top 100 Group 1s, new US, Japanese and German courses, Germany as a region, tours in Europe, America and Asia |
| `src/career34.js` | European tours: line up more races in Europe (2 to 8 weeks apart, up to 5) before flying home |
| `src/career33.js` | Agreed slot deals go into the horse's plan and are entered in race week; offers only for horses allowed in the race |
| `src/career32.js` | A well-known owner counts as trained for only once one of their horses joins your yard; older saves rebuilt from real runs and past horses |
| `src/career31.js` | Owners warn before leaving (two weeks' notice), majority-owned horses stay, minority shares are paid out, idle time counts from when a horse joins |
| `src/career30.js` | One-off re-plan of campaigns that hop between states (the planner keeps lead-ups where the horse is, then the target's state) |
| `src/career29.js` | The Karaka yearling sale (yearlings flown from New Zealand, Karaka Millions 2YO and 3YO for its graduates) and the Inglis Ready2Race breeze-up sale |
| `src/career28.js` | About 80 more races abroad, Saudi Arabia, new courses, trips booked across the turn of the season, owners' offers paced by reputation, stable boxes (club allowance by base and reputation, built and paid for) |
| `src/career27.js` | Money setting (Generous/Standard/Tight), career milestones, horse storylines, big-day previews, the assistant's offers and season goals, trimming saves |
| `src/ui22.js` | Plan it on the Group 1 checklist, assistant settings, milestone badges, the Money setting, packed account saves |
| `src/career26.js` | Race names changed back by Mitchell (Coolmore Stud Stakes, Sir Rupert Clarke Stakes, Might and Power Stakes, Coolmore Classic, Vinery Stud Stakes), renamed in saves once |
| `src/career25.js` | Big-stable overheads and fee deals, season goals, trainer rivalries, retirement send-offs, broodmares for sale, skipping ahead |
| `src/ui21.js` | Group 1 checklist, season goals card, head to head, send-off card, broodmare market, skip ahead, share cards, help for the newer systems |
| `src/career24.js` | Estates for rich careers, four more Ellerslie Group 1s, big owners' horses in rival stables, legacy goals, Owner of the Year, the owners' record, falling out, the big breeders at the barn |
| `src/ui20.js` | Estate page, legacy honours, the owners' record, news tabs, the week in brief |
| `src/career23.js` | Well-known owners' goals (through owner wishes) and bonuses, MyRacehorse members on race days, famous bidders at the sales, support races for small feature meetings |
| `src/ui19.js` | The well-known owners page, owners in race calls, the yard and the presentation, backup files |
| `src/career22.js` | Only the real breeding operations (Godolphin, Coolmore, Yulong); moves old saves off the fictional ones |
| `src/career21.js` | Well-known owners who offer you horses in their own colours: MyRacehorse, Bob Peters, the Ingham family, Tony Ottobre, Ozzie Kheir, the Messara family, Australian Bloodstock, Gerry Harvey, Star Thoroughbred Syndications, R and C Leigh Racing, Te Akau Racing after a win in New Zealand, Danny Shum after a win in Hong Kong, and the King after a Royal Ascot win |
| `src/engine.js` | The race model: ratings, speed maps, sectionals, results |
| `src/career*.js` | The career: horses, training, entries, owners, breeding, travel, levels |
| `src/view3d*.js` | The 3D race view, tracks, presentations and trophies (view3d10-11, 13-14, 16: Victoria Derby, Japan Cup, Irish and Epsom Derby, Saudi Cup, Dubai World Cup trophies; view3d12: The Curragh; view3d15: King Abdulaziz; view3d17: Laurel Park; view3d18: Belmont Park; view3d19: New Zealand Derby trophy; view3d20: Preakness and Belmont Stakes trophies; view3d21: Monmouth Park and Saratoga; view3d22: Goodwood and Sandown Park; view3d23: Newmarket; view3d24: Ohi; view3d25: Nakayama; view3d26: the scenery kit, where a course is a short spec of stands, post, rail boards and setting; view3d27: York, Epsom, Haydock, Doncaster, Newbury, Deauville, Chantilly, Saint-Cloud, Baden-Baden, Kyoto, Hanshin, Trentham, Riccarton Park, Gulfstream Park, Del Mar and Keeneland; view3d28: Australian landmarks (rivers, silos, headframes, jumps, vineyards, crops, wind turbines, light towers, a stadium, a telecom tower, granite domes, red earth) and the NSW, ACT and Queensland courses; view3d29: the Victorian, South Australian, West Australian and Tasmanian courses; view3d30: posts and stands from Mitchell's photos (Nakayama, Kyoto, Del Mar, Leopardstown, King Abdulaziz, Trentham, Riccarton Park, Gulfstream Park, Keeneland, Baden-Baden, Chantilly, Saint-Cloud, York, Doncaster, Epsom, Newbury, Kembla Grange, Canberra, Newcastle, Scone, Belmont Park, Bunbury, Kalgoorlie, Northam, Albany, Geraldton) and the state styles of finish for the country tracks; view3d31: the Hong Kong Sprint and Hong Kong Cup trophies) |
| `src/ui*.js` | Screens and sheets |
| `src/race.js` | Race day: watching, riding and results |
| `src/events.js` | Button actions and start-up |
| `web/` | App manifest, icons and offline cache for the website |
| `tools/` | Checks, a test-only debug copy and a screen sweep |

Jockeys and rival trainers carry real names, and Godolphin, Coolmore and Yulong appear as breeding operations; their form and results in the game are simulated. Owners, slot holders and the other breeders are fictional.
